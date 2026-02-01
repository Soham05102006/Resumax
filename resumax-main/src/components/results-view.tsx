'use client';
import { useContext, useState } from 'react';
import { AppContext } from '@/lib/context/app-context';
import { Button } from './ui/button';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { RankingsTable } from './rankings-table';
import { CandidateDetailView } from './candidate-detail-view';

const CHART_COLORS = ['hsl(var(--chart-3))', 'hsl(var(--chart-2))', 'hsl(var(--chart-1))'];

export function ResultsView() {
  const context = useContext(AppContext);
  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);

  if (!context) throw new Error('Must be used within AppProvider');

  const { resumes, resetAnalysis } = context;

  const handleReset = () => {
    if (window.confirm('Are you sure you want to start a new analysis? All current results will be lost.')) {
      setSelectedResumeId(null);
      resetAnalysis();
    }
  };

  const handleExportAll = () => {
    const dataStr = JSON.stringify({
        analysisDate: new Date().toISOString(),
        results: resumes.map(r => ({
            ...r,
            file: undefined, // Don't export the file object
        }))
    }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `resumematch_ai_results_${new Date().toISOString()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }

  const topCandidates = resumes.slice(0, 3);
  const averageScore =
    resumes.reduce((acc, r) => acc + r.scoreBreakdown.totalScore, 0) / (resumes.length || 1);
  
  const scoreDistribution = [
    { name: '<50 (Weak)', count: resumes.filter(r => r.scoreBreakdown.totalScore < 50).length },
    { name: '50-70 (Avg)', count: resumes.filter(r => r.scoreBreakdown.totalScore >= 50 && r.scoreBreakdown.totalScore <= 70).length },
    { name: '>70 (Strong)', count: resumes.filter(r => r.scoreBreakdown.totalScore > 70).length },
  ];

  const selectedResume = resumes.find(r => r.id === selectedResumeId);

  if (selectedResume) {
    return (
        <div className="container mx-auto max-w-5xl py-8 px-4 md:px-6">
            <CandidateDetailView resume={selectedResume} onBack={() => setSelectedResumeId(null)} />
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-7xl py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">Analysis Results</h1>
            <p className="text-muted-foreground">Here is a summary of your analyzed resumes.</p>
        </div>
        <Button onClick={handleReset} variant="outline">
          Start New Analysis
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
            <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Resumes</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">{resumes.length}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">{Math.round(averageScore)}%</div>
            </CardContent>
        </Card>
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Top Candidates</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex justify-around">
                    {topCandidates.map(c => (
                        <div key={c.id} className="text-center">
                            <div className="font-bold text-lg">{c.candidateName}</div>
                            <div className="text-primary font-semibold">{Math.round(c.scoreBreakdown.totalScore)}%</div>
                        </div>
                    ))}
                     {topCandidates.length === 0 && <p className="text-muted-foreground">Not enough candidates to rank.</p>}
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6">
         <Card>
          <CardHeader>
            <CardTitle>Score Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={scoreDistribution} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis allowDecimals={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                  }}
                  cursor={{ fill: 'hsl(var(--secondary))' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                   {scoreDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <RankingsTable resumes={resumes} onViewDetails={setSelectedResumeId} onExportAll={handleExportAll} />
      </div>
    </div>
  );
}
