'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Resume } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  ArrowUpDown,
  FileDown,
  ChevronRight,
  Trophy,
} from 'lucide-react';
import type { FC } from 'react';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useState, useMemo } from 'react';

interface RankingsTableProps {
  resumes: Resume[];
  onViewDetails: (resumeId: string) => void;
  onExportAll: () => void;
}

type SortKey = 'rank' | 'candidateName' | 'matchScore';
type SortDirection = 'asc' | 'desc';

const getScoreColor = (score: number) => {
  if (score > 70) return 'bg-green-500 hover:bg-green-600';
  if (score > 50) return 'bg-yellow-500 hover:bg-yellow-600';
  return 'bg-red-500 hover:bg-red-600';
};

export const RankingsTable: FC<RankingsTableProps> = ({
  resumes,
  onViewDetails,
  onExportAll,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [sortKey, setSortKey] = useState<SortKey>('rank');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedAndFilteredResumes = useMemo(() => {
    let filtered = resumes
      .filter((resume) =>
        resume.candidateName.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((resume) => {
        if (scoreFilter === 'all') return true;
        const score = resume.scoreBreakdown.totalScore;
        if (scoreFilter === '>70') return score > 70;
        if (scoreFilter === '50-70') return score >= 50 && score <= 70;
        if (scoreFilter === '<50') return score < 50;
        return true;
      });

    return filtered.sort((a, b) => {
      let valA, valB;

      if (sortKey === 'matchScore') {
        valA = a.scoreBreakdown.totalScore;
        valB = b.scoreBreakdown.totalScore;
      } else {
        valA = a[sortKey];
        valB = b[sortKey];
      }
      
      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [resumes, searchTerm, scoreFilter, sortKey, sortDirection]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <Input
            placeholder="Search by candidate name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={scoreFilter} onValueChange={setScoreFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by score" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Scores</SelectItem>
              <SelectItem value=">70">Strong Match (&gt;70)</SelectItem>
              <SelectItem value="50-70">Average Match (50-70)</SelectItem>
              <SelectItem value="<50">Weak Match (&lt;50)</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={onExportAll} variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>
      </div>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px] cursor-pointer" onClick={() => handleSort('rank')}>
                <div className="flex items-center gap-1">Rank <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort('candidateName')}>
                <div className="flex items-center gap-1">Candidate <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
              <TableHead className="w-[150px] cursor-pointer" onClick={() => handleSort('matchScore')}>
                <div className="flex items-center gap-1">Score <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
              <TableHead className="text-center w-[250px]">Score Breakdown</TableHead>
              <TableHead className="text-right w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedAndFilteredResumes.map((resume) => (
              <TableRow key={resume.id} className="cursor-pointer" onClick={() => onViewDetails(resume.id)}>
                <TableCell className="font-medium text-center">
                  <div className="flex justify-center">
                    {resume.rank <= 3 ? (
                       <Trophy className={`h-6 w-6 ${
                        resume.rank === 1 ? 'text-yellow-400' :
                        resume.rank === 2 ? 'text-gray-400' :
                        'text-yellow-600'
                       }`} />
                    ) : (
                      <span>{resume.rank}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>{resume.candidateName}</TableCell>
                <TableCell>
                  <Badge className={`text-white text-sm ${getScoreColor(resume.scoreBreakdown.totalScore)}`}>
                    {Math.round(resume.scoreBreakdown.totalScore)}%
                  </Badge>
                </TableCell>
                <TableCell>
                    <div className="space-y-1">
                        <Progress value={resume.scoreBreakdown.totalScore} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>S: {Math.round(resume.scoreBreakdown.skillScore)}%</span>
                            <span>E: {Math.round(resume.scoreBreakdown.experienceScore)}%</span>
                            <span>Ed: {Math.round(resume.scoreBreakdown.educationScore)}%</span>
                        </div>
                    </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
             {sortedAndFilteredResumes.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No results found.
                    </TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
