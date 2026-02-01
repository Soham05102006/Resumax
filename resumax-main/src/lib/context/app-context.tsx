'use client';

import { createContext, useState, type ReactNode } from 'react';
import type {
  JobDescription,
  Resume,
  AnalysisState,
  ProcessingStatus,
  ScoreBreakdown,
} from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { extractTextFromPdf } from '@/ai/flows/extract-text-from-pdfs';
import {
  extractJobDescriptionData,
  extractResumeData,
} from '@/ai/flows/convert-extracted-text-to-structured-data';
import { calculateResumeMatchScores } from '@/ai/flows/calculate-resume-match-scores';
import { performGapAnalysis } from '@/ai/flows/perform-gap-analysis';
import { generateExplanationReport } from '@/ai/flows/generate-explainable-ai-reports';

interface AppContextType {
  jobDescription: JobDescription | null;
  resumes: Resume[];
  analysisState: AnalysisState;
  processingStatus: ProcessingStatus;
  setJobDescriptionFile: (file: File) => void;
  addResumeFiles: (files: File[]) => void;
  removeResumeFile: (id: string) => void;
  runFullAnalysis: () => Promise<void>;
  resetAnalysis: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const initialProcessingStatus: ProcessingStatus = {
  stepIndex: 0,
  currentStep: '',
  overallProgress: 0,
  fileProgress: 0,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [jobDescription, setJobDescription] = useState<JobDescription | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [processingStatus, setProcessingStatus] = useState<ProcessingStatus>(
    initialProcessingStatus
  );
  const { toast } = useToast();

  const setJobDescriptionFile = (file: File) => {
    setJobDescription({
      file,
      extractedText: '',
      structuredData: null,
    });
  };

  const addResumeFiles = (files: File[]) => {
    const newResumes: Resume[] = files.map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      file,
      candidateName: file.name.replace(/\.pdf$/i, ''),
      extractedText: '',
      structuredData: null,
      scoreBreakdown: {
        skillScore: 0,
        experienceScore: 0,
        educationScore: 0,
        totalScore: 0,
      },
      gapAnalysis: null,
      explanationReport: null,
      rank: 0,
    }));
    setResumes((prev) => [...prev, ...newResumes]);
  };

  const removeResumeFile = (id: string) => {
    setResumes((prev) => prev.filter((r) => r.id !== id));
  };
  
  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const updateProcessingStatus = (
    stepIndex: number,
    currentStep: string,
    overallProgress: number,
    fileProgress: number = 0
  ) => {
    setProcessingStatus({ stepIndex, currentStep, overallProgress, fileProgress });
  };
  
  const runFullAnalysis = async () => {
    if (!jobDescription || resumes.length === 0) {
      toast({ title: 'Missing files', description: 'Please upload a job description and at least one resume.', variant: 'destructive' });
      return;
    }
    setAnalysisState('processing');
    
    try {
        // 1. Extract text from JD
        updateProcessingStatus(0, 'Extracting text from Job Description', 5);
        const jdDataUri = await fileToDataUri(jobDescription.file);
        const jdText = await extractTextFromPdf({ pdfDataUri: jdDataUri });
        const updatedJd = { ...jobDescription, extractedText: jdText.extractedText };
        setJobDescription(updatedJd);

        // 2. Extract structured data from JD
        updateProcessingStatus(1, 'Extracting structured data from Job Description', 10);
        const jdStructured = await extractJobDescriptionData(jdText.extractedText);
        const finalJd = { ...updatedJd, structuredData: jdStructured };
        setJobDescription(finalJd);

        // 3. Extract text from Resumes
        updateProcessingStatus(2, 'Extracting text from Resumes', 15);
        const resumesWithText: Resume[] = [];
        for (let i = 0; i < resumes.length; i++) {
            const resumeDataUri = await fileToDataUri(resumes[i].file);
            const resumeText = await extractTextFromPdf({ pdfDataUri: resumeDataUri });
            resumesWithText.push({ ...resumes[i], extractedText: resumeText.extractedText });
            updateProcessingStatus(2, 'Extracting text from Resumes', 15 + (15 * (i+1) / resumes.length), (i+1) / resumes.length * 100);
        }

        // 4. Extract structured data from Resumes
        updateProcessingStatus(3, 'Extracting structured data from Resumes', 30);
        const resumesWithStructuredData: Resume[] = [];
        for (let i = 0; i < resumesWithText.length; i++) {
            const resumeStructured = await extractResumeData(resumesWithText[i].extractedText);
            resumesWithStructuredData.push({ ...resumesWithText[i], structuredData: resumeStructured, candidateName: resumeStructured.candidateName || resumesWithText[i].candidateName });
            updateProcessingStatus(3, 'Extracting structured data from Resumes', 30 + (20 * (i+1) / resumes.length), (i+1) / resumes.length * 100);
        }

        // 5. Calculate scores
        updateProcessingStatus(4, 'Calculating match scores', 50);
        const scores = await calculateResumeMatchScores({
            jobDescription: finalJd.structuredData!,
            resumes: resumesWithStructuredData.map(r => r.structuredData!)
        });
        const resumesWithScores = resumesWithStructuredData.map(r => {
            const score = scores.find(s => s.candidateName === r.candidateName);
            return { ...r, scoreBreakdown: score ? score.scoreBreakdown : r.scoreBreakdown };
        });
        
        // 6. Gap analysis
        updateProcessingStatus(5, 'Performing gap analysis', 65);
        const resumesWithGaps: Resume[] = [];
        for (let i = 0; i < resumesWithScores.length; i++) {
            const gapAnalysis = await performGapAnalysis({
                jdData: finalJd.structuredData!,
                resumeData: resumesWithScores[i].structuredData!
            });
            resumesWithGaps.push({ ...resumesWithScores[i], gapAnalysis });
            updateProcessingStatus(5, 'Performing gap analysis', 65 + (15 * (i+1) / resumes.length), (i+1) / resumes.length * 100);
        }

        // 7. Generate explanation reports
        updateProcessingStatus(6, 'Generating explanations', 80);
        const resumesWithExplanations: Resume[] = [];
         for (let i = 0; i < resumesWithGaps.length; i++) {
            const report = await generateExplanationReport({
                jdData: finalJd.structuredData!,
                resumeData: resumesWithGaps[i].structuredData!,
                score: resumesWithGaps[i].scoreBreakdown.totalScore,
                gapAnalysis: resumesWithGaps[i].gapAnalysis!,
            });
            resumesWithExplanations.push({ ...resumesWithGaps[i], explanationReport: report });
            updateProcessingStatus(6, 'Generating explanations', 80 + (15 * (i+1) / resumes.length), (i+1) / resumes.length * 100);
        }
        
        // 8. Finalize (ranking)
        updateProcessingStatus(7, 'Finalizing results', 95);
        const sortedResumes = [...resumesWithExplanations].sort((a, b) => b.scoreBreakdown.totalScore - a.scoreBreakdown.totalScore);
        const rankedResumes = sortedResumes.map((r, index) => ({ ...r, rank: index + 1 }));
        setResumes(rankedResumes);

        updateProcessingStatus(7, 'Complete', 100);
        setAnalysisState('completed');

    } catch (error) {
        console.error('Analysis failed:', error);
        toast({ title: 'Analysis Failed', description: 'An error occurred during the analysis. Please check the console and try again.', variant: 'destructive' });
        setAnalysisState('error');
    }
  };


  const resetAnalysis = () => {
    setJobDescription(null);
    setResumes([]);
    setAnalysisState('idle');
    setProcessingStatus(initialProcessingStatus);
  };

  return (
    <AppContext.Provider
      value={{
        jobDescription,
        resumes,
        analysisState,
        processingStatus,
        setJobDescriptionFile,
        addResumeFiles,
        removeResumeFile,
        runFullAnalysis,
        resetAnalysis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
