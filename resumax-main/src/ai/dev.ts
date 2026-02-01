import { config } from 'dotenv';
config();

import '@/ai/flows/extract-text-from-pdfs.ts';
import '@/ai/flows/generate-explainable-ai-reports.ts';
import '@/ai/flows/calculate-resume-match-scores.ts';
import '@/ai/flows/perform-gap-analysis.ts';
import '@/ai/flows/convert-extracted-text-to-structured-data.ts';