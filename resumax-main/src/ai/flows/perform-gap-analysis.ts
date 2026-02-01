'use server';

/**
 * @fileOverview A gap analysis AI agent.
 *
 * - performGapAnalysis - A function that handles the gap analysis process.
 * - PerformGapAnalysisInput - The input type for the performGapAnalysis function.
 * - PerformGapAnalysisOutput - The return type for the performGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  PerformGapAnalysisInputSchema,
  PerformGapAnalysisOutputSchema,
} from '@/lib/schemas/ai-schemas';
import type {
  PerformGapAnalysisInput,
  PerformGapAnalysisOutput,
} from '@/lib/types/ai-types';

export async function performGapAnalysis(
  input: PerformGapAnalysisInput
): Promise<PerformGapAnalysisOutput> {
  return performGapAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'performGapAnalysisPrompt',
  input: {schema: PerformGapAnalysisInputSchema},
  output: {schema: PerformGapAnalysisOutputSchema},
  prompt: `You are an expert HR assistant whose job is to analyze a resume and determine the gaps between it and the job description.

Here is the job description data:
- Required Skills: {{#each jdData.requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Required Experience: {{{jdData.requiredExperience}}}
- Required Tools: {{#each jdData.requiredTools}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Education Keywords: {{#each jdData.educationKeywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Responsibilities: {{#each jdData.responsibilities}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Domain Keywords: {{#each jdData.domainKeywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Certifications: {{#each jdData.certifications}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

And here is the resume data:
- Candidate Name: {{{resumeData.candidateName}}}
- Skills: {{#each resumeData.skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Experience: {{{resumeData.experience}}}
- Experience Mentions: {{#each resumeData.experienceMentions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Education: {{{resumeData.education}}}
- Projects: {{#each resumeData.projects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Certifications: {{#each resumeData.certifications}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Role Keywords: {{#each resumeData.roleKeywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Analyze the resume and determine the gaps between it and the job description.  Specifically:

*   Determine the skills that match the job description.
*   Determine the skills that are missing from the resume.
*   Determine the skills that are partially matched, and provide evidence from the resume of the skill, and a confidence level of the match (low, medium, or high).
*   Determine whether the experience matches the job description.
*   Determine whether the education matches the job description.
*   Determine the certifications that are missing from the resume.

Return the results in a JSON markdown block.`,
});

const performGapAnalysisFlow = ai.defineFlow(
  {
    name: 'performGapAnalysisFlow',
    inputSchema: PerformGapAnalysisInputSchema,
    outputSchema: PerformGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
