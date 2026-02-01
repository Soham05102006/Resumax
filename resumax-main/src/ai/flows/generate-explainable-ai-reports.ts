'use server';
/**
 * @fileOverview Generates explainable AI reports for resume matching.
 *
 * This file defines a Genkit flow to create human-readable explanations of why each candidate received their score.
 * It highlights strengths and gaps based on job description and resume data.
 *
 * @exports generateExplanationReport - The main function to generate the explainable AI report.
 * @exports ExplanationReportInput - The input type for the generateExplanationReport function.
 * @exports ExplanationReportOutput - The return type for the generateExplanationReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  ExplanationReportInputSchema,
  ExplanationReportOutputSchema,
} from '@/lib/schemas/ai-schemas';
import type {
  ExplanationReportInput,
  ExplanationReportOutput,
} from '@/lib/types/ai-types';


const generateExplanationReportPrompt = ai.definePrompt({
  name: 'generateExplanationReportPrompt',
  input: { schema: ExplanationReportInputSchema },
  output: { schema: ExplanationReportOutputSchema },
  prompt: `You are an AI expert in resume analysis and candidate evaluation. Your task is to generate a comprehensive and human-readable report explaining why a candidate received a particular match score for a given job description.

  Candidate Name: {{{resumeData.candidateName}}}
  Match Score: {{{score}}}
  
  Job Description Data:
  Required Skills: {{#each jdData.requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Required Experience: {{{jdData.requiredExperience}}}
  
  Resume Data:
  Skills: {{#each resumeData.skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Experience: {{{resumeData.experience}}}
  
  Gap Analysis:
  Matched Skills: {{#each gapAnalysis.matchedSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Missing Skills: {{#each gapAnalysis.missingSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Partially Matched Skills: {{#each gapAnalysis.partiallyMatchedSkills}}{{{this.skill}}} (Evidence: {{{this.evidence}}}){{#unless @last}}, {{/unless}}{{/each}}
  Matched Experience: {{gapAnalysis.matchedExperience}}
  Matched Education: {{gapAnalysis.matchedEducation}}
  Missing Certifications: {{#each gapAnalysis.missingCertifications}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Based on the provided data, generate the following:

  1.  A concise summary of the candidate overall fit.
  2.  A list of the candidate's key strengths, with evidence from the resume. Include the category and confidence level for each strength.
  3.  A list of gaps or areas for improvement, explaining the reason and severity for each gap. Include the category of each gap.
  4.  Actionable recommendations for the candidate.

  Ensure the report is clear, professional, and suitable for HR managers. Focus on providing insights into the candidate's qualifications and areas where they could improve to better match the job requirements. Output the result as a JSON object.
`,
});

const generateExplanationReportFlow = ai.defineFlow({
  name: 'generateExplanationReportFlow',
  inputSchema: ExplanationReportInputSchema,
  outputSchema: ExplanationReportOutputSchema,
}, async (input) => {
  const { output } = await generateExplanationReportPrompt(input);
  return output!;
});


export async function generateExplanationReport(input: ExplanationReportInput): Promise<ExplanationReportOutput> {
  return generateExplanationReportFlow(input);
}
