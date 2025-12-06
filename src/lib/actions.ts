'use server';

import { z } from 'zod';
import type { AnalysisState, PatentData } from '@/lib/types';
import { summarizeUploadedPdf } from '@/ai/flows/summarize-uploaded-pdf';
import { extractIqviaInsights } from '@/ai/flows/extract-iqvia-insights';
import { generateReportFromMoleculeData } from '@/ai/flows/generate-report-from-molecule-data';
import { revalidatePath } from 'next/cache';

const FormSchema = z.object({
  moleculeName: z.string().optional(),
  country: z.string().optional(),
  pdfFile: z.instanceof(File).optional(),
}).refine(data => data.moleculeName || data.pdfFile, {
  message: 'Please provide either a molecule name or a PDF file.',
  path: ['moleculeName'],
}).refine(data => (data.moleculeName ? data.country : true), {
    message: 'Please select a country when providing a molecule name.',
    path: ['country'],
});

async function fileToDataUri(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
}

const mockPatentData: PatentData[] = [
    { patentId: 'US-10238591-B2', title: 'Pharmaceutical compositions comprising crystalline form of a drug', filingDate: '2018-03-27', expiryDate: '2038-03-27', ftoFlag: 'Clear' },
    { patentId: 'US-9968617-B2', title: 'Methods of treating cancer with a combination of inhibitors', filingDate: '2017-05-16', expiryDate: '2037-05-16', ftoFlag: 'Risk' },
    { patentId: 'US-10874672-B2', title: 'Solid forms of a Bruton\'s tyrosine kinase (BTK) inhibitor', filingDate: '2020-12-29', expiryDate: '2040-12-29', ftoFlag: 'Undetermined' },
];

export async function runAnalysis(
  prevState: AnalysisState,
  formData: FormData
): Promise<AnalysisState> {
  const validatedFields = FormSchema.safeParse({
    moleculeName: formData.get('moleculeName'),
    country: formData.get('country'),
    pdfFile: formData.get('pdfFile'),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      status: { step: 'error', message: 'Invalid input.' },
      error: validatedFields.error.flatten().fieldErrors.moleculeName?.[0] || validatedFields.error.flatten().fieldErrors.country?.[0] || 'An unknown validation error occurred.',
    };
  }

  const { moleculeName, country, pdfFile } = validatedFields.data;
  let results: AnalysisState['results'] = {};
  
  try {
    if (pdfFile && pdfFile.size > 0) {
      const pdfDataUri = await fileToDataUri(pdfFile);
      const summaryResult = await summarizeUploadedPdf({ pdfDataUri });
      results.pdfSummary = summaryResult;
    }

    if (moleculeName && country) {
      const iqviaResult = await extractIqviaInsights({ moleculeName, country });
      results.iqviaInsights = iqviaResult;
      
      // Mocked Patent Landscape
      results.patentLandscape = mockPatentData;
    }
    
    if (results.iqviaInsights || results.pdfSummary) {
      const reportResult = await generateReportFromMoleculeData({
        moleculeName: moleculeName || 'Uploaded Document',
        iqviaInsights: JSON.stringify(results.iqviaInsights || 'N/A'),
        patentLandscape: JSON.stringify(results.patentLandscape || 'N/A'),
      });
      results.report = reportResult;
    }
    
    revalidatePath('/');
    return {
        status: { step: 'done', message: 'Analysis complete.' },
        results,
        error: null,
        formKey: (prevState.formKey ?? 0) + 1,
    };
  } catch (e: any) {
    return {
        ...prevState,
        status: { step: 'error', message: 'Analysis failed.' },
        error: e.message || 'An unexpected error occurred during analysis.',
    };
  }
}
