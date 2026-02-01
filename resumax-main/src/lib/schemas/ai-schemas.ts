import {z} from 'genkit';

// From convert-extracted-text-to-structured-data.ts
export const JobDescriptionDataSchema = z.object({
  requiredSkills: z.array(z.string()).describe('List of required skills.'),
  requiredExperience: z.string().describe('Required experience.'),
  requiredTools: z.array(z.string()).describe('List of required tools.'),
  educationKeywords: z.array(z.string()).describe('Keywords related to required education.'),
  responsibilities: z.array(z.string()).describe('List of job responsibilities.'),
  domainKeywords: z.array(z.string()).describe('Keywords related to the job domain.'),
  certifications: z.array(z.string()).describe('List of required certifications.'),
});

export const ResumeDataSchema = z.object({
  candidateName: z.string().describe('Name of the candidate.'),
  skills: z.array(z.string()).describe('List of skills.'),
  experience: z.string().describe('Experience summary.'),
  experienceMentions: z.array(z.string()).describe('Details of experience.'),
  education: z.string().describe('Education details.'),
  projects: z.array(z.string()).describe('List of projects.'),
  certifications: z.array(z.string()).describe('List of certifications.'),
  roleKeywords: z.array(z.string()).describe('Keywords related to the desired role.'),
});

// From calculate-resume-match-scores.ts
export const ScoreBreakdownSchema = z.object({
  skillScore: z.number().describe('Score for skill match (0-100).'),
  experienceScore: z.number().describe('Score for experience match (0-100).'),
  educationScore: z.number().describe('Score for education match (0-100).'),
  totalScore: z.number().describe('Overall weighted score (0-100).'),
});

export const CalculateResumeMatchScoresInputSchema = z.object({
  jobDescription: JobDescriptionDataSchema.describe('Structured job description data.'),
  resumes: z.array(ResumeDataSchema).describe('List of structured resume data.'),
});

export const CalculateResumeMatchScoresOutputSchema = z.array(z.object({
  candidateName: z.string().describe('Name of the candidate.'),
  scoreBreakdown: ScoreBreakdownSchema.describe('Score breakdown for the resume.'),
}));

// From perform-gap-analysis.ts
export const PerformGapAnalysisInputSchema = z.object({
  jdData: JobDescriptionDataSchema.describe('Job Description Data'),
  resumeData: ResumeDataSchema.describe('Resume Data'),
});

export const PerformGapAnalysisOutputSchema = z.object({
  matchedSkills: z.array(z.string()).describe('Skills that match the job description'),
  missingSkills: z.array(z.string()).describe('Skills that are missing from the resume'),
  partiallyMatchedSkills: z
    .array(
      z.object({
        skill: z.string().describe('The skill that is partially matched'),
        evidence: z.string().describe('Evidence from the resume of the skill'),
        confidence: z.enum(['low', 'medium', 'high']).describe('Confidence level of the match'),
      })
    )
    .describe('Skills that are partially matched'),
  matchedExperience: z.boolean().describe('Whether the experience matches the job description'),
  matchedEducation: z.boolean().describe('Whether the education matches the job description'),
  missingCertifications: z
    .array(z.string())
    .describe('Certifications that are missing from the resume'),
});

// From generate-explainable-ai-reports.ts
export const ExplanationReportSchema = z.object({
  candidateName: z.string().describe('The name of the candidate.'),
  matchScore: z.number().describe('The overall match score (0-100).'),
  rank: z.number().describe('The candidate rank among all resumes.'),
  summary: z.string().describe('A concise AI-generated summary of the candidate.'),
  strengths: z.array(
    z.object({
      category: z.string().describe('The category of the strength (e.g., Skills, Experience).'),
      requirement: z.string().describe('The specific job requirement that is a strength.'),
      evidence: z.string().describe('Evidence from the resume supporting this strength.'),
      confidence: z
        .enum(['low', 'medium', 'high'])
        .describe('The confidence level of the match (low, medium, high).'),
    })
  ).describe('List of the candidate strengths.'),
  gaps: z.array(
    z.object({
      category: z.string().describe('The category of the gap (e.g., Skills, Experience).'),
      requirement: z.string().describe('The specific job requirement that is a gap.'),
      reason: z.string().describe('The AI-generated reason for the gap.'),
      severity: z
        .enum(['low', 'medium', 'high'])
        .describe('The severity of the gap (low, medium, high).'),
    })
  ).describe('List of the candidate gaps.'),
  recommendations: z.array(z.string()).describe('Actionable next steps or recommendations.'),
});

export const ExplanationReportInputSchema = z.object({
  jdData: JobDescriptionDataSchema.describe('Structured job description data.'),
  resumeData: ResumeDataSchema.describe('Structured resume data.'),
  score: z.number().describe('The overall match score (0-100).'),
  gapAnalysis: PerformGapAnalysisOutputSchema.describe('Gap analysis results.'),
});

export const ExplanationReportOutputSchema = ExplanationReportSchema;
