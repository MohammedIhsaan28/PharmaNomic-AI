'use client';

import { CheckCircle2, Circle, FileText, GanttChartSquare, Loader2, Library, BarChart3, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalysisStatus, AnalysisStep } from '@/lib/types';
import { cn } from '@/lib/utils';

type Step = {
  key: AnalysisStep;
  name: string;
  icon: React.ElementType;
};

const steps: Step[] = [
  { key: 'summarizing', name: 'Summarize Document', icon: FileText },
  { key: 'insights', name: 'IQVIA Insights', icon: BarChart3 },
  { key: 'patents', name: 'Patent Landscape', icon: Library },
  { key: 'reporting', name: 'Generate Report', icon: GanttChartSquare },
];

const getStepStatus = (currentStep: AnalysisStep, stepKey: AnalysisStep) => {
  const stepOrder: AnalysisStep[] = ['idle', 'summarizing', 'insights', 'patents', 'reporting', 'done'];
  const currentIndex = stepOrder.indexOf(currentStep);
  const stepIndex = stepOrder.indexOf(stepKey);

  if (currentStep === 'error' && currentIndex > stepIndex) return 'complete';
  if (currentStep === 'error' && currentIndex === stepIndex) return 'error';
  
  if (currentIndex > stepIndex) return 'complete';
  if (currentIndex === stepIndex) return 'in-progress';
  return 'pending';
};

export function AnalysisStatusTracker({ status }: { status: AnalysisStatus }) {
  if (status.step === 'idle') {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step) => {
            const stepStatus = getStepStatus(status.step, step.key);
            const Icon = step.icon;
            
            return (
              <div key={step.key} className="flex items-center gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                  {stepStatus === 'in-progress' && <Loader2 className="animate-spin text-primary" />}
                  {stepStatus === 'complete' && <CheckCircle2 className="text-green-600" />}
                  {stepStatus === 'pending' && <Icon className="text-muted-foreground" />}
                  {stepStatus === 'error' && <AlertCircle className="text-destructive" />}
                </div>
                <p className={cn(
                    "font-medium",
                    stepStatus === 'pending' && 'text-muted-foreground',
                    stepStatus === 'error' && 'text-destructive',
                )}>{step.name}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
