'use client';

import { CheckCircle2, Cpu, FileText, GanttChartSquare, Loader2, Library, BarChart3, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalysisStatus, AnalysisStep } from '@/lib/types';
import { cn } from '@/lib/utils';

const analysisSteps: { key: AnalysisStep; name: string; icon: React.ElementType }[] = [
    { key: 'summarizing', name: 'Summarizing Documents', icon: FileText },
    { key: 'insights', name: 'Gathering Market & Patent Insights', icon: BarChart3 },
    { key: 'reporting', name: 'Generating Full Report', icon: GanttChartSquare },
];


export function AnalysisStatusTracker({ status }: { status: AnalysisStatus }) {
  if (status.step === 'idle') {
    return null;
  }
  
  const stepOrder: AnalysisStep[] = ['idle', 'summarizing', 'insights', 'reporting', 'done', 'error'];
  const currentStepIndex = stepOrder.indexOf(status.step);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Analysis Progress</CardTitle>
         <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            {status.step === 'error' && <><AlertCircle className="text-destructive" /> <span className="text-destructive">Failed</span></>}
            {status.step !== 'done' && status.step !== 'error' && <><Loader2 className="animate-spin" /> <span>In Progress...</span></>}
            {status.step === 'done' && <><CheckCircle2 className="text-green-600" /> <span>Complete</span></>}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{status.message}</p>
      </CardContent>
    </Card>
  );
}
