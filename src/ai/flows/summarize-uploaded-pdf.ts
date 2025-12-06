'use server';

/**
 * @fileOverview A flow that summarizes uploaded PDF documents.
 *
 * - summarizeUploadedPdf - A function that takes a PDF data URI and returns a summary of its content.
 * - SummarizeUploadedPdfInput - The input type for the summarizeUploadedPdf function.
 * - SummarizeUploadedPdfOutput - The return type for the summarizeUploadedPdf function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUploadedPdfInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      'The PDF document as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'  
    ),
});
export type SummarizeUploadedPdfInput = z.infer<
  typeof SummarizeUploadedPdfInputSchema
>;

const SummarizeUploadedPdfOutputSchema = z.object({
  summary: z.string().describe('A summary of the PDF document.'),
});
export type SummarizeUploadedPdfOutput = z.infer<
  typeof SummarizeUploadedPdfOutputSchema
>;

export async function summarizeUploadedPdf(
  input: SummarizeUploadedPdfInput
): Promise<SummarizeUploadedPdfOutput> {
  return summarizeUploadedPdfFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeUploadedPdfPrompt',
  input: {schema: SummarizeUploadedPdfInputSchema},
  output: {schema: SummarizeUploadedPdfOutputSchema},
  prompt: `You are an expert summarizer of PDF documents.  Please provide a concise summary of the following PDF document.  

PDF Document: {{media url=pdfDataUri}}`,
});

const summarizeUploadedPdfFlow = ai.defineFlow(
  {
    name: 'summarizeUploadedPdfFlow',
    inputSchema: SummarizeUploadedPdfInputSchema,
    outputSchema: SummarizeUploadedPdfOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
