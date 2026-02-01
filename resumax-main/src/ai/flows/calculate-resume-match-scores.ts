'use server';
/**
 * @fileOverview This file defines a Genkit flow for calculating resume match scores based on job description and resume data.
 *
 * - calculateResumeMatchScores - A function that calculates the match scores for a list of resumes against a given job description.
 * - CalculateResumeMatchScoresInput - The input type for the calculateResumeMatchScores function.
 * - CalculateResumeMatchScoresOutput - The output type for the calculateResumeMatchScores function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  CalculateResumeMatchScoresInputSchema,
  CalculateResumeMatchScoresOutputSchema,
  JobDescriptionDataSchema,
  ResumeDataSchema,
  ScoreBreakdownSchema,
} from '@/lib/schemas/ai-schemas';
import type {
  CalculateResumeMatchScoresInput,
  CalculateResumeMatchScoresOutput,
} from '@/lib/types/ai-types';

const resumeScoringPrompt = ai.definePrompt({
  name: 'resumeScoringPrompt',
  input: {
    schema: z.object({
      jobDescription: JobDescriptionDataSchema,
      resume: ResumeDataSchema,
    }),
  },
  output: { schema: ScoreBreakdownSchema },
  prompt: `You are an expert HR analyst. Your task is to score a resume against a job description based on three criteria: skills, experience, and education.

Job Description:
- Required Skills: {{#each jobDescription.requiredSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Required Experience: {{{jobDescription.requiredExperience}}}
- Education Keywords: {{#each jobDescription.educationKeywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Resume:
- Candidate Name: {{{resume.candidateName}}}
- Skills: {{#each resume.skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Experience: {{{resume.experience}}}
- Education: {{{resume.education}}}

Instructions:
1.  **Skill Score**: Compare the resume's skills with the job's required skills. Consider synonyms and related technologies. Provide a score from 0 to 100 for \`skillScore\`.
2.  **Experience Score**: Evaluate the candidate's experience summary against the required experience. Consider years of experience and relevance of roles. Provide a score from 0 to 100 for \`experienceScore\`.
3.  **Education Score**: Assess the candidate's education against the job's education keywords. Provide a score from 0 to 100 for \`educationScore\`.
4.  **Total Score**: Calculate a weighted total score using the formula: \`(skillScore * 0.5) + (experienceScore * 0.3) + (educationScore * 0.2)\`. The result should be a single number for \`totalScore\`.

Return the four scores as a valid JSON object. Do not include any other text or explanation.`,
});


const calculateResumeMatchScoresFlow = ai.defineFlow(
  {
    name: 'calculateResumeMatchScoresFlow',
    inputSchema: CalculateResumeMatchScoresInputSchema,
    outputSchema: CalculateResumeMatchScoresOutputSchema,
  },
  async input => {
    const {jobDescription, resumes} = input;
    
    const scorePromises = resumes.map(async resume => {
      const { output: scoreBreakdown } = await resumeScoringPrompt({
        jobDescription,
        resume,
      });

      if (!scoreBreakdown) {
        // In case the AI fails, return a zero score to avoid crashing.
        return {
          candidateName: resume.candidateName,
          scoreBreakdown: {
            skillScore: 0,
            experienceScore: 0,
            educationScore: 0,
            totalScore: 0,
          },
        };
      }

      return {
        candidateName: resume.candidateName,
        scoreBreakdown,
      };
    });

    const results = await Promise.all(scorePromises);
    return results;
  }
);

export async function calculateResumeMatchScores(input: CalculateResumeMatchScoresInput): Promise<CalculateResumeMatchScoresOutput> {
  return calculateResumeMatchScoresFlow(input);
}
