'use client';

import type { FC } from 'react';
import type { Resume } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Gauge,
  GraduationCap,
  Lightbulb,
  ThumbsDown,
  ThumbsUp,
  XCircle,
} from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

interface CandidateDetailViewProps {
  resume: Resume;
  onBack: () => void;
}

const getScoreColor = (score: number) => {
  if (score > 70) return 'bg-green-500';
  if (score > 50) return 'bg-yellow-500';
  return 'bg-red-500';
};

export const CandidateDetailView: FC<CandidateDetailViewProps> = ({ resume, onBack }) => {
  if (!resume.explanationReport) {
    return (
      <div className="text-center py-10">
        <p>Explanation report is not available for this candidate.</p>
        <Button onClick={onBack} variant="outline" className="mt-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Rankings
        </Button>
      </div>
    );
  }

  const {
    candidateName,
    matchScore,
    rank,
    summary,
    strengths,
    gaps,
    recommendations,
  } = resume.explanationReport;

  const { scoreBreakdown } = resume;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button onClick={onBack} variant="outline" size="icon">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="font-headline text-2xl font-bold">{candidateName}</h1>
          <p className="text-muted-foreground">Rank: #{rank}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="font-semibold text-lg">Match Score</span>
          <Badge className={`text-lg px-3 py-1 text-white ${getScoreColor(matchScore)}`}>
            {Math.round(matchScore)}%
          </Badge>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>AI Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{summary}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" /> Skills
              </span>
              <span className="font-semibold">{Math.round(scoreBreakdown.skillScore)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-muted-foreground" /> Experience
              </span>
              <span className="font-semibold">{Math.round(scoreBreakdown.experienceScore)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-muted-foreground" /> Education
              </span>
              <span className="font-semibold">{Math.round(scoreBreakdown.educationScore)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center gap-2 space-y-0">
            <ThumbsUp className="h-6 w-6 text-green-500" />
            <CardTitle>Strengths</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {strengths.map((strength, index) => (
                <AccordionItem key={index} value={`strength-${index}`}>
                  <AccordionTrigger className="font-semibold">
                    {strength.requirement}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    <p className="text-sm text-muted-foreground italic">"{strength.evidence}"</p>
                    <div className="flex gap-4 text-xs">
                      <Badge variant="secondary">Category: {strength.category}</Badge>
                      <Badge variant="secondary">Confidence: {strength.confidence}</Badge>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center gap-2 space-y-0">
            <ThumbsDown className="h-6 w-6 text-red-500" />
            <CardTitle>Gaps</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {gaps.map((gap, index) => (
                <AccordionItem key={index} value={`gap-${index}`}>
                  <AccordionTrigger className="font-semibold">{gap.requirement}</AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    <p className="text-sm text-muted-foreground">{gap.reason}</p>
                    <div className="flex gap-4 text-xs">
                       <Badge variant="secondary">Category: {gap.category}</Badge>
                      <Badge variant="destructive">Severity: {gap.severity}</Badge>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center gap-2 space-y-0">
          <Lightbulb className="h-6 w-6 text-yellow-500" />
          <CardTitle>AI Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 list-disc pl-5">
            {recommendations.map((rec, index) => (
              <li key={index} className="text-muted-foreground">
                {rec}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};
