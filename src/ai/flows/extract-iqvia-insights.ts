'use server';
/**
 * @fileOverview An IQVIA Insights extraction AI agent.
 *
 * - extractIqviaInsights - A function that handles the extraction of IQVIA insights.
 * - ExtractIqviaInsightsInput - The input type for the extractIqviaInsights function.
 * - ExtractIqviaInsightsOutput - The return type for the extractIqviaInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractIqviaInsightsInputSchema = z.object({
  moleculeName: z.string().describe('The name of the molecule to research.'),
  country: z.string().describe('The country for which to retrieve IQVIA insights.'),
});
export type ExtractIqviaInsightsInput = z.infer<typeof ExtractIqviaInsightsInputSchema>;

const ExtractIqviaInsightsOutputSchema = z.object({
  marketSize: z.string().describe('The market size for the molecule in the specified country.'),
  cagr: z.string().describe('The Compound Annual Growth Rate (CAGR) for the molecule in the specified country.'),
  therapyDynamics: z.string().describe('The therapy dynamics for the molecule in the specified country.'),
});
export type ExtractIqviaInsightsOutput = z.infer<typeof ExtractIqviaInsightsOutputSchema>;

export async function extractIqviaInsights(input: ExtractIqviaInsightsInput): Promise<ExtractIqviaInsightsOutput> {
  return extractIqviaInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractIqviaInsightsPrompt',
  input: {schema: ExtractIqviaInsightsInputSchema},
  output: {schema: ExtractIqviaInsightsOutputSchema},
  prompt: `You are an expert pharmaceutical market analyst.

You will use this information to retrieve market size, CAGR, and therapy dynamics for the specified molecule and country.

Retrieve insights for:
Molecule Name: {{{moleculeName}}}
Country: {{{country}}}

Output the market size, CAGR, and therapy dynamics in the specified JSON format.`,
});

const extractIqviaInsightsFlow = ai.defineFlow(
  {
    name: 'extractIqviaInsightsFlow',
    inputSchema: ExtractIqviaInsightsInputSchema,
    outputSchema: ExtractIqviaInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
