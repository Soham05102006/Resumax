import {z} from 'genkit';
import {
    JobDescriptionDataSchema,
    ResumeDataSchema,
    ScoreBreakdownSchema,
    CalculateResumeMatchScoresInputSchema,
    CalculateResumeMatchScoresOutputSchema,
    PerformGapAnalysisInputSchema,
    PerformGapAnalysisOutputSchema,
    ExplanationReportSchema,
    ExplanationReportInputSchema,
} from '@/lib/schemas/ai-schemas';


export type JobDescriptionData = z.infer<typeof JobDescriptionDataSchema>;
export type ResumeData = z.infer<typeof ResumeDataSchema>;
export type ScoreBreakdown = z.infer<typeof ScoreBreakdownSchema>;
export type CalculateResumeMatchScoresInput = z.infer<typeof CalculateResumeMatchScoresInputSchema>;
export type CalculateResumeMatchScoresOutput = z.infer<typeof CalculateResumeMatchScoresOutputSchema>;
export type PerformGapAnalysisInput = z.infer<typeof PerformGapAnalysisInputSchema>;
export type PerformGapAnalysisOutput = z.infer<typeof PerformGapAnalysisOutputSchema>;
export type ExplanationReport = z.infer<typeof ExplanationReportSchema>;
export type ExplanationReportInput = z.infer<typeof ExplanationReportInputSchema>;
export type ExplanationReportOutput = z.infer<typeof ExplanationReportSchema>;
