'use server';
/**
 * @fileOverview A master agent that orchestrates a comprehensive molecule analysis.
 *
 * - extractMoleculeInsights - The main function that generates the full report.
 */

import {ai} from '@/ai/genkit';
import {
  MoleculeAnalysisInputSchema,
  type MoleculeAnalysisInput,
  MoleculeAnalysisSchema,
} from '@/lib/types';
import {z} from 'zod';

export async function extractMoleculeInsights(
  input: MoleculeAnalysisInput
): Promise<z.infer<typeof MoleculeAnalysisSchema>> {
  return extractMoleculeInsightsFlow(input);
}

const analysisPrompt = ai.definePrompt({
  name: 'extractMoleculeInsightsPrompt',
  input: {schema: MoleculeAnalysisInputSchema},
  output: {schema: MoleculeAnalysisSchema},
  prompt: `
You are a world-class pharmaceutical strategy consultant. Your task is to generate a comprehensive analysis report for the molecule '{{{moleculeName}}}' in '{{{country}}}'.

Your report must be structured exactly according to the provided JSON schema and include all the specified sections. Generate realistic, simulated data for all fields based on the example of Ibuprofen provided.

Here is a breakdown of the required sections:

1.  **Executive Summary:** A concise, high-level overview covering the market, competition, IP landscape, clinical trials, and key repurposing opportunities. Conclude with a strategic recommendation.

2.  **IQVIA Insights (Simulated):**
    *   **Market Size:** Estimated annual retail + institutional market size in USD.
    *   **CAGR:** Estimated 3-5 year Compound Annual Growth Rate.
    *   **Market Channels:** Breakdown between OTC retail and prescription institutional.
    *   **Formulation Mix:** Percentage breakdown of tablets, suspensions, topical, etc.
    *   **Top Competitors:** List of primary competing molecules.
    *   **Key Brands/Manufacturers:** Examples of major brands or manufacturers.
    *   **Therapy Dynamics:** Key trends, seasonal peaks, shifts in format preference.
    *   **Implications for Repurposing:** How the market dynamics create opportunities for new products.

3.  **Patent Landscape (Simulated):**
    *   **API Status:** Status of the active pharmaceutical ingredient patent.
    *   **Current Filings:** A table of recent, relevant patents for new formulations or delivery systems.
    *   **FTO Flags:** Freedom-to-Operate assessment for both API and potential formulations.
    *   **Recommendation:** Strategic advice on navigating the IP landscape.

4.  **Clinical Trials Snapshot (Simulated):**
    *   **Trials:** A table of active or recent clinical trials, focusing on formulation innovation and new indications.
    *   **Interpretation:** What the clinical trial activity implies for product differentiation and repurposing.

5.  **EXIM / Sourcing Signals (Simulated):**
    *   **API Trade Snapshot:** Notes on import/export trends for the API in the target country.
    *   **Implication:** What this means for manufacturing, sourcing, and export potential.

6.  **Internal Doc Summary (Simulated):**
    *   {{#if internalDoc}}
        Summarize the key points and takeaways from the provided internal document based on the user's uploaded file.
        Internal Document: {{media url=internalDoc}}
        {{else}}
        This section should be omitted if no internal document is provided.
        {{/if}}

7.  **Web Intelligence (Simulated):**
    *   **Summary Points:** Mock web search findings from recent publications, guidelines, or news.
    *   **Useful Links:** A list of plausible, but fake, URLs for the summarized content.

8.  **Opportunity Mapping & Prioritization:**
    *   **Opportunity Mapping:** A scored table of repurposing opportunities, evaluating rationale, feasibility, IP risk, and commercial upside.
    *   **Opportunity Score:** A concluding sentence identifying the top candidates.

9.  **Suggested Product Story:** A narrative for one of the top opportunities, detailing the problem, solution, evidence, regulatory path, and commercial rationale.

10. **Recommended Next Steps:** A practical, timeline-based roadmap for developing a prioritized opportunity.

11. **Suggested PPT Visuals:** Ideas for charts and tables for a 5-slide presentation.

12. **Final Summary for Judges:** A very short, impactful 2-line summary of the entire analysis.

Generate a complete, high-quality report based on these instructions.
`,
});

const extractMoleculeInsightsFlow = ai.defineFlow(
  {
    name: 'extractMoleculeInsightsFlow',
    inputSchema: MoleculeAnalysisInputSchema,
    outputSchema: MoleculeAnalysisSchema,
  },
  async input => {
    const {output} = await analysisPrompt(input);
    if (!output) {
      throw new Error('The AI model did not return a valid analysis.');
    }
    return output;
  }
);
