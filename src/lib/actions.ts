'use server';

import {z} from 'zod';
import type {AnalysisState} from '@/lib/types';
import {
  extractMoleculeInsights,
  MoleculeAnalysisInputSchema,
} from '@/ai/flows/extract-molecule-insights';
import {revalidatePath} from 'next/cache';

const FormSchema = z
  .object({
    moleculeName: z.string().optional(),
    country: z.string().optional(),
    pdfFile: z.instanceof(File).optional(),
  })
  .refine(data => data.moleculeName || data.pdfFile, {
    message: 'Please provide either a molecule name or a PDF file.',
    path: ['moleculeName'],
  })
  .refine(data => (data.moleculeName ? data.country : true), {
    message: 'Please select a country when providing a molecule name.',
    path: ['country'],
  });

async function fileToDataUri(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
}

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
    const firstError =
      validatedFields.error.flatten().fieldErrors.moleculeName?.[0] ||
      validatedFields.error.flatten().fieldErrors.country?.[0] ||
      'An unknown validation error occurred.';

    return {
      ...prevState,
      status: {step: 'error', message: 'Invalid input.'},
      error: firstError,
    };
  }

  const {moleculeName, country, pdfFile} = validatedFields.data;
  const analysisInput: z.infer<typeof MoleculeAnalysisInputSchema> = {
    moleculeName: moleculeName || 'Unnamed Analysis',
    country: country || 'Global',
  };

  try {
    if (pdfFile && pdfFile.size > 0) {
      analysisInput.internalDoc = await fileToDataUri(pdfFile);
    }

    if (!moleculeName && pdfFile) {
        analysisInput.moleculeName = pdfFile.name.replace(/\.pdf$/i, '');
    }

    const results = await extractMoleculeInsights(analysisInput);

    revalidatePath('/');
    return {
      status: {step: 'done', message: 'Analysis complete.'},
      results,
      error: null,
      formKey: (prevState.formKey ?? 0) + 1,
    };
  } catch (e: any) {
    return {
      ...prevState,
      status: {step: 'error', message: 'Analysis failed.'},
      error: e.message || 'An unexpected error occurred during analysis.',
    };
  }
}
