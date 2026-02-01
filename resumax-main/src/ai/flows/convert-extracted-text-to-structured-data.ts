'use server';
/**
 * @fileOverview Converts extracted text into structured JSON data for job descriptions and resumes.
 *
 * This file defines functions to extract structured data from text using the Gemini API,
 * creating structured JSON data for job descriptions and resumes.
 *
 * @exports {
 *   extractJobDescriptionData - Function to extract structured data from job description text.
 *   extractResumeData - Function to extract structured data from resume text.
 *   JobDescriptionData - TypeScript interface for job description data.
 *   ResumeData - TypeScript interface for resume data.
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  JobDescriptionDataSchema,
  ResumeDataSchema,
} from '@/lib/schemas/ai-schemas';
import type { JobDescriptionData, ResumeData } from '@/lib/types/ai-types';


const jobDescriptionPrompt = ai.definePrompt({
  name: 'jobDescriptionPrompt',
  input: {schema: z.object({text: z.string()})},
  output: {schema: JobDescriptionDataSchema},
  prompt: `You are an expert HR assistant who is extracting data from job descriptions.

  Here is the job description text: {{{text}}}

  Please extract the following information and return it as a JSON object:
  - requiredSkills: A list of skills that are essential for the job.
  - requiredExperience: A summary of the experience required for the job.
  - requiredTools: A list of tools that the candidate should be proficient in.
  - educationKeywords: Keywords or phrases related to the required education level.
  - responsibilities: A list of the main responsibilities of the job.
  - domainKeywords: Keywords related to the industry or domain of the job.
  - certifications: A list of certifications that are required or preferred.

  Ensure the JSON is valid and all fields are populated based on the information in the text.
  If a field cannot be extracted, return an empty array for array types, or an empty string for string types.
  Make sure to wrap the JSON object inside a markdown code block.
  Example output:
  \`\`\`json
  {
    "requiredSkills": ["skill1", "skill2"],
    "requiredExperience": "5+ years",
    "requiredTools": ["tool1", "tool2"],
    "educationKeywords": ["BSc", "MSc"],
    "responsibilities": ["responsibility1", "responsibility2"],
    "domainKeywords": ["domain1", "domain2"],
    "certifications": ["certification1", "certification2"]
  }
  \`\`\`
  `,
});

const resumePrompt = ai.definePrompt({
  name: 'resumePrompt',
  input: {schema: z.object({text: z.string()})},
  output: {schema: ResumeDataSchema},
  prompt: `You are an expert HR assistant who is extracting data from resumes.

  Here is the resume text: {{{text}}}

  Please extract the following information and return it as a JSON object:
  - candidateName: The full name of the candidate.
  - skills: A list of skills that the candidate possesses.
  - experience: A summary of the candidate's total experience.
  - experienceMentions: Details of the candidate's experiences.
  - education: The candidate's education details.
  - projects: A list of projects that the candidate has worked on.
  - certifications: A list of certifications that the candidate holds.
  - roleKeywords: Keywords related to the roles the candidate has held.

  Ensure the JSON is valid and all fields are populated based on the information in the text.
  If a field cannot be extracted, return an empty array for array types, or an empty string for string types.
  Make sure to wrap the JSON object inside a markdown code block.

  Example output:
  \`\`\`json
  {
    "candidateName": "John Doe",
    "skills": ["skill1", "skill2"],
    "experience": "10 years",
    "experienceMentions": ["experience1", "experience2"],
    "education": "PhD",
    "projects": ["project1", "project2"],
    "certifications": ["certification1", "certification2"],
    "roleKeywords": ["role1", "role2"]
  }
  \`\`\`
  `,
});

export const extractJobDescriptionDataFlow = ai.defineFlow(
  {
    name: 'extractJobDescriptionDataFlow',
    inputSchema: z.object({text: z.string()}),
    outputSchema: JobDescriptionDataSchema,
  },
  async input => {
    const {output} = await jobDescriptionPrompt(input);
    return output!;
  }
);

export const extractResumeDataFlow = ai.defineFlow(
  {
    name: 'extractResumeDataFlow',
    inputSchema: z.object({text: z.string()}),
    outputSchema: ResumeDataSchema,
  },
  async input => {
    const {output} = await resumePrompt(input);
    return output!;
  }
);

/**
 * Extracts structured data from job description text.
 * @param text - The job description text.
 * @returns A promise that resolves to a JobDescriptionData object.
 */
export async function extractJobDescriptionData(text: string): Promise<JobDescriptionData> {
  return extractJobDescriptionDataFlow({text});
}

/**
 * Extracts structured data from resume text.
 * @param text - The resume text.
 * @returns A promise that resolves to a ResumeData object.
 */
export async function extractResumeData(text: string): Promise<ResumeData> {
  return extractResumeDataFlow({text});
}
