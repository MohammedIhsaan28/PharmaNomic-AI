'use server';

import {z} from 'zod';

export const MoleculeAnalysisInputSchema = z.object({
  moleculeName: z.string().describe('The name of the molecule to analyze.'),
  country: z
    .string()
    .describe('The primary country for market analysis (e.g., India).'),
  internalDoc: z
    .string()
    .optional()
    .describe(
      "An optional internal PDF document (as a data URI) to be summarized and included in the analysis. Format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type MoleculeAnalysisInput = z.infer<typeof MoleculeAnalysisInputSchema>;

export const IqviaInsightsSchema = z.object({
  marketSize: z.string().describe('e.g., USD 250–300M'),
  cagr: z.string().describe('e.g., 5–7%'),
  marketChannels: z
    .string()
    .describe('e.g., OTC retail ~65%, Prescription institutional ~35%'),
  formulationMix: z
    .string()
    .describe(
      'e.g., Tablets/capsules 55%, Suspensions 20%, Topical 10%, Others 15%'
    ),
  topCompetitors: z
    .array(z.string())
    .describe('e.g., ["Paracetamol", "Diclofenac"]'),
  keyBrands: z
    .array(z.string())
    .describe('e.g., ["Mfr A (brand X)", "Mfr B (brand Y)"]'),
  therapyDynamics: z.array(z.string()),
  implications: z.string(),
});

export const PatentSchema = z.object({
  patentFamily: z.string(),
  subject: z.string(),
  jurisdiction: z.string(),
  status: z.string(),
  expiry: z.string(),
});

export const PatentLandscapeSchema = z.object({
  apiStatus: z.string(),
  currentFilings: z.array(PatentSchema),
  ftoFlags: z.object({
    apiFto: z.string(),
    formulationFto: z.string(),
  }),
  recommendation: z.string(),
});

export const ClinicalTrialSchema = z.object({
  trialId: z.string(),
  indication: z.string(),
  phase: z.string(),
  status: z.string(),
  sponsor: z.string(),
  keyOutcome: z.string(),
});

export const ClinicalTrialsSnapshotSchema = z.object({
  trials: z.array(ClinicalTrialSchema),
  interpretation: z.string(),
});

export const EximSourcingSchema = z.object({
  apiTradeSnapshot: z.object({
    imports: z.string(),
    exports: z.string(),
  }),
  implication: z.string(),
});

export const InternalDocSummarySchema = z.object({
  summaryPoints: z.array(z.string()),
  keyTakeaways: z.string(),
});

export const WebIntelligenceSchema = z.object({
  summaryPoints: z.array(z.string()),
  usefulLinks: z.array(z.object({text: z.string(), url: z.string().url()})),
});

export const OpportunitySchema = z.object({
  opportunity: z.string(),
  rationale: z.string(),
  feasibility: z.string(),
  ipRisk: z.string(),
  commercialUpside: z.string(),
  priority: z.number(),
});

export const ProductStorySchema = z.object({
  productConcept: z.string(),
  problem: z.string(),
  solution: z.string(),
  evidence: z.string(),
  regulatoryPath: z.string(),
  commercialRationale: z.string(),
});

export const NextStepSchema = z.object({
  step: z.string(),
  timeline: z.string(),
  description: z.string(),
});

export const PptVisualSchema = z.object({
  slide: z.number(),
  title: z.string(),
  content: z.string(),
});

export const MoleculeAnalysisSchema = z.object({
  executiveSummary: z.string(),
  iqviaInsights: IqviaInsightsSchema,
  patentLandscape: PatentLandscapeSchema,
  clinicalTrialsSnapshot: ClinicalTrialsSnapshotSchema,
  eximSourcing: EximSourcingSchema,
  internalDocSummary: InternalDocSummarySchema.optional(),
  webIntelligence: WebIntelligenceSchema,
  opportunityMapping: z.array(OpportunitySchema),
  opportunityScore: z.string(),
  suggestedProductStory: ProductStorySchema,
  recommendedNextSteps: z.array(NextStepSchema),
  suggestedPptVisuals: z.array(PptVisualSchema),
  finalSummary: z.string(),
});
export type AnalysisResults = z.infer<typeof MoleculeAnalysisSchema>;

export type AnalysisStep =
  | 'idle'
  | 'summarizing'
  | 'insights'
  | 'reporting'
  | 'done'
  | 'error';

export type AnalysisStatus = {
  step: AnalysisStep;
  message: string;
};

export type AnalysisState = {
  status: AnalysisStatus;
  results: AnalysisResults | null;
  error?: string | null;
  formKey: number;
};
