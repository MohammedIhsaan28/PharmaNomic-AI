'use client';

import { BarChart3, Download, FileText, Library, FileQuestion, GanttChartSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { AnalysisResults, AnalysisStep } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

type Props = {
  results: AnalysisResults | null;
  status: AnalysisStep;
};

const LoadingState = () => (
  <div className="space-y-4">
    <Skeleton className="h-8 w-1/3" />
    <Skeleton className="h-20 w-full" />
    <Skeleton className="h-20 w-full" />
  </div>
);

const EmptyState = () => (
    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center">
        <FileQuestion className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">No Results Yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
            Your analysis results will appear here once the process is complete.
        </p>
    </div>
);


export function AnalysisResultsDisplay({ results, status }: Props) {
    const isLoading = ['summarizing', 'insights', 'patents', 'reporting'].includes(status);
    const isFinished = status === 'done' || status === 'error';
    const showEmptyState = !isLoading && !results;

    if (showEmptyState) {
        return <EmptyState />;
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Results</CardTitle>
        <CardDescription>
          Detailed insights from the analysis agents.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="iqvia" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
            <TabsTrigger value="iqvia" disabled={isLoading || !results?.iqviaInsights}><BarChart3 className="mr-2"/>IQVIA Insights</TabsTrigger>
            <TabsTrigger value="patent" disabled={isLoading || !results?.patentLandscape}><Library className="mr-2"/>Patent Landscape</TabsTrigger>
            <TabsTrigger value="summary" disabled={isLoading || !results?.pdfSummary}><FileText className="mr-2"/>Doc Summary</TabsTrigger>
            <TabsTrigger value="report" disabled={isLoading || !results?.report}><Download className="mr-2"/>Report</TabsTrigger>
          </TabsList>
          
          <TabsContent value="iqvia" className="mt-4">
            {isLoading && !results?.iqviaInsights ? <LoadingState/> : results?.iqviaInsights ? (
              <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                      <CardHeader><CardTitle>Market Size</CardTitle></CardHeader>
                      <CardContent><p className="text-2xl font-bold">{results.iqviaInsights.marketSize}</p></CardContent>
                  </Card>
                  <Card>
                      <CardHeader><CardTitle>CAGR</CardTitle></CardHeader>
                      <CardContent><p className="text-2xl font-bold">{results.iqviaInsights.cagr}</p></CardContent>
                  </Card>
                  <Card className="md:col-span-3">
                      <CardHeader><CardTitle>Therapy Dynamics</CardTitle></CardHeader>
                      <CardContent><p>{results.iqviaInsights.therapyDynamics}</p></CardContent>
                  </Card>
              </div>
            ) : isFinished && <p className="text-muted-foreground">No IQVIA insights were generated for this analysis.</p>}
          </TabsContent>

          <TabsContent value="patent" className="mt-4">
            {isLoading && !results?.patentLandscape ? <LoadingState/> : results?.patentLandscape ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patent ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>FTO Flag</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.patentLandscape.map((patent) => (
                    <TableRow key={patent.patentId}>
                      <TableCell>{patent.patentId}</TableCell>
                      <TableCell className="max-w-xs truncate">{patent.title}</TableCell>
                      <TableCell>{patent.expiryDate}</TableCell>
                      <TableCell>
                        <Badge variant={patent.ftoFlag === 'Clear' ? 'default' : patent.ftoFlag === 'Risk' ? 'destructive' : 'secondary'}>
                          {patent.ftoFlag}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : isFinished && <p className="text-muted-foreground">No patent landscape data was generated for this analysis.</p>}
          </TabsContent>

          <TabsContent value="summary" className="mt-4">
            {isLoading && !results?.pdfSummary ? <LoadingState/> : results?.pdfSummary ? (
                <Card>
                    <CardHeader><CardTitle>Document Summary</CardTitle></CardHeader>
                    <CardContent className="prose prose-sm max-w-none dark:prose-invert"><p>{results.pdfSummary.summary}</p></CardContent>
                </Card>
            ) : isFinished && <p className="text-muted-foreground">No document summary was generated for this analysis.</p>}
          </TabsContent>

          <TabsContent value="report" className="mt-4">
            {isLoading && !results?.report ? <LoadingState/> : results?.report ? (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center">
                  <GanttChartSquare className="mx-auto h-12 w-12 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">Your Report is Ready</h3>
                  <p className="mt-2 mb-6 text-sm text-muted-foreground">
                      The generated PDF summary report is available for download.
                  </p>
                  <Button asChild>
                      <a href={results.report.reportDataUri} download="PharmaNomic-AI-Report.pdf">
                          <Download className="mr-2"/>
                          Download PDF Report
                      </a>
                  </Button>
              </div>
            ) : isFinished && <p className="text-muted-foreground">No report was generated for this analysis.</p>}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
