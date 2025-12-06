import type { ExtractIqviaInsightsOutput } from "@/ai/flows/extract-iqvia-insights";
import type { SummarizeUploadedPdfOutput } from "@/ai/flows/summarize-uploaded-pdf";
import type { GenerateReportOutput } from "@/ai/flows/generate-report-from-molecule-data";

export type AnalysisStep = 
  | 'idle'
  | 'summarizing'
  | 'insights'
  | 'patents'
  | 'reporting'
  | 'done'
  | 'error';

export type AnalysisStatus = {
  step: AnalysisStep;
  message: string;
};

export type PatentData = {
  patentId: string;
  title: string;
  filingDate: string;
  expiryDate: string;
  ftoFlag: 'Clear' | 'Risk' | 'Undetermined';
};

export type AnalysisResults = {
  pdfSummary?: SummarizeUploadedPdfOutput;
  iqviaInsights?: ExtractIqviaInsightsOutput;
  patentLandscape?: PatentData[];
  report?: GenerateReportOutput;
};

export type AnalysisState = {
  status: AnalysisStatus;
  results: AnalysisResults | null;
  error?: string | null;
  formKey: number;
};
