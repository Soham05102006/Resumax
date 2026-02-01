import type {
  JobDescriptionData,
  ResumeData,
  ScoreBreakdown,
  PerformGapAnalysisOutput,
  ExplanationReport,
} from '@/lib/types/ai-types';

export type GapAnalysis = PerformGapAnalysisOutput;

export interface JobDescription {
  file: File;
  extractedText: string;
  structuredData: JobDescriptionData | null;
}

export interface Resume {
  id: string;
  file: File;
  candidateName: string;
  extractedText: string;
  structuredData: ResumeData | null;
  scoreBreakdown: ScoreBreakdown;
  gapAnalysis: GapAnalysis | null;
  explanationReport: ExplanationReport | null;
  rank: number;
}

export type AnalysisState = 'idle' | 'processing' | 'completed' | 'error';

export interface ProcessingStatus {
  stepIndex: number;
  currentStep: string;
  overallProgress: number; // 0-100
  fileProgress: number; // 0-100, for steps that process multiple files
}

// Re-export AI types for convenience in other parts of the app if they import from here.
export type {
  JobDescriptionData,
  ResumeData,
  ScoreBreakdown,
  ExplanationReport,
};
