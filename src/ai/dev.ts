import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-uploaded-pdf.ts';
import '@/ai/flows/extract-iqvia-insights.ts';
import '@/ai/flows/generate-report-from-molecule-data.ts';