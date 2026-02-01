'use client';

import { useContext } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { AppContext } from '@/lib/context/app-context';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Loader2 } from 'lucide-react';

export function ProcessingModal() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { analysisState, processingStatus } = context;

  const isOpen = analysisState === 'processing';

  const steps = [
    'Extracting text from Job Description',
    'Extracting structured data from Job Description',
    'Extracting text from Resumes',
    'Extracting structured data from Resumes',
    'Calculating match scores',
    'Performing gap analysis',
    'Generating explanations',
    'Finalizing results',
  ];

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-[425px]" hideCloseButton>
        <DialogHeader>
          <DialogTitle className="text-center font-headline text-2xl">
            Analyzing...
          </DialogTitle>
          <DialogDescription className="text-center">
            Please wait while our AI processes your documents. This may take a few moments.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <Progress value={processingStatus.overallProgress} />
          <div className="space-y-2 text-sm text-muted-foreground">
            {steps.map((step, index) => {
               const isActive = processingStatus.stepIndex === index;
               const isCompleted = processingStatus.stepIndex > index;

               return (
                <div key={step} className="flex items-center gap-2">
                    {isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : isActive ? (
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    ) : (
                        <div className="h-4 w-4" />
                    )}
                    <span className={isActive ? 'font-semibold text-foreground' : ''}>{step}</span>
                </div>
               );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
