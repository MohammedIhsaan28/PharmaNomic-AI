'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { runAnalysis } from '@/lib/actions';
import type { AnalysisState } from '@/lib/types';
import { AnalysisForm } from './analysis-form';
import { AnalysisResultsDisplay } from './analysis-results-display';
import { AnalysisStatusTracker } from './analysis-status-tracker';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const initialState: AnalysisState = {
  status: { step: 'idle', message: 'Ready to start analysis.' },
  results: null,
  error: null,
  formKey: 0,
};

export function AnalysisClient() {
  const [state, formAction] = useFormState(runAnalysis, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status.step === 'error' && state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.error,
      });
    }
  }, [state.status, state.error, toast]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card className="sticky top-8">
            <CardHeader>
                <CardTitle>Start New Analysis</CardTitle>
                <CardDescription>Enter a molecule name or upload a document to begin.</CardDescription>
            </CardHeader>
            <CardContent>
                <AnalysisForm formAction={formAction} formKey={state.formKey} />
            </CardContent>
        </Card>
      </div>
      <div className="space-y-8 lg:col-span-2">
        <AnalysisStatusTracker status={state.status} />
        <AnalysisResultsDisplay results={state.results} status={state.status.step} />
      </div>
    </div>
  );
}
