'use client';

import { useContext, useEffect, useMemo } from 'react';
import { AppContext } from '@/lib/context/app-context';
import { FileUploadCard } from '@/components/file-upload-card';
import { Button } from '@/components/ui/button';
import { AlertCircle, File, FileText, Info, Loader2 } from 'lucide-react';
import { ProcessingModal } from '@/components/processing-modal';
import { ResultsView } from '@/components/results-view';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent } from '@/components/ui/card';

const MAX_RESUMES = 50;

export default function AnalyzePage() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('AnalyzePage must be used within an AppProvider');
  }

  const {
    jobDescription,
    resumes,
    analysisState,
    setJobDescriptionFile,
    addResumeFiles,
    removeResumeFile,
    runFullAnalysis,
  } = context;

  const handleJDSelect = (files: File[]) => {
    if (files.length > 0) {
      setJobDescriptionFile(files[0]);
    }
  };

  const handleResumesSelect = (files: File[]) => {
    addResumeFiles(files);
  };

  const canStartAnalysis = useMemo(() => {
    return jobDescription && resumes.length > 0 && resumes.length <= MAX_RESUMES;
  }, [jobDescription, resumes]);
  
  // Warn user before leaving page if analysis is in progress or complete
  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (analysisState === 'processing' || analysisState === 'completed') {
        event.preventDefault();
        event.returnValue = 'You have an analysis in progress. Are you sure you want to leave? Your results will be lost.';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [analysisState]);

  if (analysisState === 'completed') {
    return <ResultsView />;
  }

  return (
    <div className="container mx-auto max-w-5xl py-8 px-4 md:px-6">
      <ProcessingModal />

      <div className="space-y-6">
        <div className="text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Start New Analysis
          </h1>
          <p className="mt-2 text-muted-foreground">
            Upload a job description and resumes to begin the matching process.
          </p>
        </div>

        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>
            All data is processed in your browser and will be lost if you refresh the page.
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FileUploadCard
            title="Job Description"
            description="Upload one PDF file."
            icon={<FileText className="h-8 w-8 text-muted-foreground" />}
            onFilesSelect={handleJDSelect}
            accept={{ 'application/pdf': ['.pdf'] }}
            maxFiles={1}
          />
          <FileUploadCard
            title="Resumes"
            description={`Upload up to ${MAX_RESUMES} PDF files.`}
            icon={<File className="h-8 w-8 text-muted-foreground" />}
            onFilesSelect={handleResumesSelect}
            accept={{ 'application/pdf': ['.pdf'] }}
            maxFiles={MAX_RESUMES}
            multiple
          />
        </div>

        {(jobDescription || resumes.length > 0) && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Uploaded Files</h3>
              {jobDescription && (
                <div className="flex items-center justify-between rounded-md border p-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <span className="font-medium">{jobDescription.name}</span>
                  </div>
                   <span className="text-sm text-muted-foreground">Job Description</span>
                </div>
              )}
              {resumes.length > 0 && (
                <div className="space-y-2">
                  {resumes.map((resume, index) => (
                    <div key={index} className="flex items-center justify-between rounded-md border p-3">
                       <div className="flex items-center gap-3">
                        <File className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">{resume.file.name}</span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removeResumeFile(resume.id)}>Remove</Button>
                    </div>
                  ))}
                </div>
              )}
              {resumes.length > MAX_RESUMES && (
                 <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Too many resumes!</AlertTitle>
                    <AlertDescription>
                      You can upload a maximum of {MAX_RESUMES} resumes. Please remove {resumes.length - MAX_RESUMES} file(s).
                    </AlertDescription>
                  </Alert>
              )}
            </CardContent>
          </Card>
        )}

        <div className="flex justify-center pt-4">
          <Button
            size="lg"
            disabled={!canStartAnalysis || analysisState === 'processing'}
            onClick={() => runFullAnalysis()}
          >
            {analysisState === 'processing' ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              `Start Analysis (${resumes.length} Resumes)`
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
