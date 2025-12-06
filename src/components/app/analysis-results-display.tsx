'use client';

import {
  BarChart3,
  BookCopy,
  ChevronRight,
  ClipboardList,
  Cpu,
  FileText,
  FlaskConical,
  Library,
  Map,
  Presentation,
  Rocket,
  Search,
  Ship,
  Sparkles,
} from 'lucide-react';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Skeleton} from '@/components/ui/skeleton';
import type {AnalysisResults, AnalysisStep} from '@/lib/types';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '../ui/table';
import {Badge} from '../ui/badge';
import {cn} from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

type Props = {
  results: AnalysisResults | null;
  status: AnalysisStep;
};

const LoadingState = () => (
  <div className="p-6 space-y-4">
    <Skeleton className="h-8 w-1/3" />
    <Skeleton className="h-24 w-full" />
    <Skeleton className="h-24 w-full" />
  </div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center h-full">
    <Cpu className="mx-auto h-12 w-12 text-muted-foreground" />
    <h3 className="mt-4 text-lg font-semibold text-foreground">Awaiting Analysis</h3>
    <p className="mt-2 text-sm text-muted-foreground">
      Your comprehensive report will be generated here once the analysis begins.
    </p>
  </div>
);

const SectionCard = ({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <Card className={cn('overflow-hidden', className)}>
    <CardHeader className="flex flex-row items-center gap-4 bg-muted/50 p-4 border-b">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <CardTitle className="text-lg font-semibold">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-4 md:p-6 text-sm">{children}</CardContent>
  </Card>
);

const BulletList = ({items}: {items: string[]}) => (
  <ul className="space-y-2">
    {items.map((item, index) => (
      <li key={index} className="flex gap-3">
        <ChevronRight className="h-4 w-4 mt-1 text-primary shrink-0" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export function AnalysisResultsDisplay({results, status}: Props) {
  const isLoading = !results && status !== 'idle' && status !== 'error';
  const showEmptyState = !isLoading && !results;

  if (isLoading) {
    return (
      <Card>
        <LoadingState />
      </Card>
    );
  }

  if (showEmptyState) {
    return <EmptyState />;
  }
  
  if (!results) {
    return null;
  }

  return (
    <div className="space-y-6">
      <SectionCard icon={BookCopy} title="Executive Summary">
        <p className="text-base leading-relaxed">{results.executiveSummary}</p>
      </SectionCard>

      <Accordion type="multiple" defaultValue={['item-1']} className="w-full space-y-6">
        <AccordionItem value="item-1" className="border-none">
          <AccordionTrigger className="p-0 [&>svg]:hidden w-full">
            <div className="w-full">
              <SectionCard icon={BarChart3} title="IQVIA Insights">
                <p className="text-muted-foreground text-xs -mt-4">Market Intelligence (Simulated)</p>
              </SectionCard>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                    <CardHeader><CardTitle className="text-base">Market Size</CardTitle></CardHeader>
                    <CardContent><p className="text-2xl font-bold">{results.iqviaInsights.marketSize}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle className="text-base">CAGR (3-5yr est.)</CardTitle></CardHeader>
                    <CardContent><p className="text-2xl font-bold">{results.iqviaInsights.cagr}</p></CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle className="text-base">Market Channels</CardTitle></CardHeader>
                    <CardContent><p>{results.iqviaInsights.marketChannels}</p></CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle className="text-base">Formulation Mix</CardTitle></CardHeader>
                    <CardContent><p>{results.iqviaInsights.formulationMix}</p></CardContent>
                </Card>
                 <Card className="md:col-span-2">
                    <CardHeader><CardTitle className="text-base">Top Competitors</CardTitle></CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                        {results.iqviaInsights.topCompetitors.map(c => <Badge key={c} variant="secondary">{c}</Badge>)}
                    </CardContent>
                </Card>
                <Card className="md:col-span-2">
                    <CardHeader><CardTitle className="text-base">Key Brands / Manufacturers</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{results.iqviaInsights.keyBrands.join(', ')}</p>
                    </CardContent>
                </Card>
                 <Card className="md:col-span-2">
                    <CardHeader><CardTitle className="text-base">Therapy Dynamics</CardTitle></CardHeader>
                    <CardContent><BulletList items={results.iqviaInsights.therapyDynamics} /></CardContent>
                </Card>
                 <Card className="md:col-span-2 bg-primary/5">
                    <CardHeader><CardTitle className="text-base">Implications for Repurposing</CardTitle></CardHeader>
                    <CardContent><p className="font-medium">{results.iqviaInsights.implications}</p></CardContent>
                </Card>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2" className="border-none">
          <AccordionTrigger className="p-0 [&>svg]:hidden w-full">
             <div className="w-full">
              <SectionCard icon={Library} title="Patent Landscape">
                 <p className="text-muted-foreground text-xs -mt-4">Simulated Overview</p>
              </SectionCard>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-4 space-y-4">
             <p><span className="font-semibold">Active patent status on molecule:</span> {results.patentLandscape.apiStatus}</p>
            <Card>
              <CardHeader><CardTitle className="text-base">Current Filings (Sample)</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patent Family</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Jurisdiction</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Expiry</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.patentLandscape.currentFilings.map((p) => (
                      <TableRow key={p.patentFamily}>
                        <TableCell>{p.patentFamily}</TableCell>
                        <TableCell>{p.subject}</TableCell>
                        <TableCell>{p.jurisdiction}</TableCell>
                        <TableCell><Badge variant="outline">{p.status}</Badge></TableCell>
                        <TableCell>{p.expiry}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-4">
                <Card>
                    <CardHeader><CardTitle className="text-base">API FTO Flag</CardTitle></CardHeader>
                    <CardContent><p>{results.patentLandscape.ftoFlags.apiFto}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle className="text-base">Formulation FTO Flag</CardTitle></CardHeader>
                    <CardContent><p>{results.patentLandscape.ftoFlags.formulationFto}</p></CardContent>
                </Card>
            </div>
             <Card className="bg-primary/5">
                <CardHeader><CardTitle className="text-base">Recommendation</CardTitle></CardHeader>
                <CardContent><p className="font-medium">{results.patentLandscape.recommendation}</p></CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-3" className="border-none">
          <AccordionTrigger className="p-0 [&>svg]:hidden w-full">
             <div className="w-full">
                <SectionCard icon={FlaskConical} title="Clinical Trials Snapshot">
                    <p className="text-muted-foreground text-xs -mt-4">Simulated Data</p>
                </SectionCard>
             </div>
          </AccordionTrigger>
          <AccordionContent className="pt-4 space-y-4">
            <Card>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Trial ID</TableHead>
                            <TableHead>Indication</TableHead>
                            <TableHead>Phase</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Sponsor</TableHead>
                            <TableHead>Key Outcome</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {results.clinicalTrialsSnapshot.trials.map((t) => (
                            <TableRow key={t.trialId}>
                                <TableCell>{t.trialId}</TableCell>
                                <TableCell>{t.indication}</TableCell>
                                <TableCell><Badge>{t.phase}</Badge></TableCell>
                                <TableCell>{t.status}</TableCell>
                                <TableCell>{t.sponsor}</TableCell>
                                <TableCell>{t.keyOutcome}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>
             <Card className="bg-primary/5">
                <CardHeader><CardTitle className="text-base">Interpretation</CardTitle></CardHeader>
                <CardContent><p className="font-medium">{results.clinicalTrialsSnapshot.interpretation}</p></CardContent>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard icon={Ship} title="EXIM / Sourcing Signals">
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold mb-2">API Trade Snapshot ({results.eximSourcing.apiTradeSnapshot.imports.includes('India') ? 'India' : 'Global'})</h4>
                    <p><strong>Imports:</strong> {results.eximSourcing.apiTradeSnapshot.imports}</p>
                    <p><strong>Exports:</strong> {results.eximSourcing.apiTradeSnapshot.exports}</p>
                </div>
                <div className="p-4 rounded-md bg-muted/80">
                     <h4 className="font-semibold mb-1">Implication</h4>
                     <p>{results.eximSourcing.implication}</p>
                </div>
            </div>
        </SectionCard>
        
        {results.internalDocSummary && (
            <SectionCard icon={FileText} title="Internal Doc Summary">
                <div className="space-y-4">
                    <BulletList items={results.internalDocSummary.summaryPoints} />
                    <div className="p-4 rounded-md bg-muted/80">
                         <h4 className="font-semibold mb-1">Key Takeaways</h4>
                         <p>{results.internalDocSummary.keyTakeaways}</p>
                    </div>
                </div>
            </SectionCard>
        )}
        
        <SectionCard icon={Search} title="Web Intelligence">
             <div className="space-y-4">
                <BulletList items={results.webIntelligence.summaryPoints} />
                <div>
                    <h4 className="font-semibold mb-2">Useful Links</h4>
                    <div className="flex flex-col space-y-1">
                    {results.webIntelligence.usefulLinks.map(link => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-2 text-sm">
                            {link.text}
                        </a>
                    ))}
                    </div>
                </div>
            </div>
        </SectionCard>
      </div>

      <SectionCard icon={Map} title="Opportunity Mapping & Prioritization">
         <div className="space-y-4">
            <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Priority</TableHead>
                      <TableHead>Opportunity</TableHead>
                      <TableHead>Rationale</TableHead>
                      <TableHead>Feasibility</TableHead>
                      <TableHead>IP Risk</TableHead>
                      <TableHead>Commercial Upside</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.opportunityMapping.map((opp) => (
                      <TableRow key={opp.priority}>
                        <TableCell><Badge className="text-lg w-8 h-8 flex items-center justify-center">{opp.priority}</Badge></TableCell>
                        <TableCell className="font-medium">{opp.opportunity}</TableCell>
                        <TableCell>{opp.rationale}</TableCell>
                        <TableCell>{opp.feasibility}</TableCell>
                        <TableCell>{opp.ipRisk}</TableCell>
                        <TableCell>{opp.commercialUpside}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
            </div>
            <Card className="bg-primary/5">
                <CardHeader><CardTitle className="text-base">Opportunity Score</CardTitle></CardHeader>
                <CardContent><p className="font-medium">{results.opportunityScore}</p></CardContent>
            </Card>
        </div>
      </SectionCard>
      
      <SectionCard icon={Rocket} title="Suggested Product Story">
        <div className="prose prose-sm max-w-none dark:prose-invert">
            <h4 className="text-lg font-bold text-primary">{results.suggestedProductStory.productConcept}</h4>
            <p><strong>Problem:</strong> {results.suggestedProductStory.problem}</p>
            <p><strong>Solution:</strong> {results.suggestedProductStory.solution}</p>
            <p><strong>Evidence:</strong> {results.suggestedProductStory.evidence}</p>
            <p><strong>Regulatory Path:</strong> {results.suggestedProductStory.regulatoryPath}</p>
            <p><strong>Commercial Rationale:</strong> {results.suggestedProductStory.commercialRationale}</p>
        </div>
      </SectionCard>
      
       <SectionCard icon={ClipboardList} title="Recommended Next Steps">
         <div className="space-y-4">
            {results.recommendedNextSteps.map((step, index) => (
                <div key={index} className="flex gap-4 items-start">
                    <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">{index + 1}</div>
                        {index < results.recommendedNextSteps.length - 1 && <div className="w-px h-6 bg-border mt-2"></div>}
                    </div>
                    <div>
                        <p className="font-semibold">{step.step} <span className="text-muted-foreground font-normal">({step.timeline})</span></p>
                        <p className="text-muted-foreground">{step.description}</p>
                    </div>
                </div>
            ))}
        </div>
      </SectionCard>

      <SectionCard icon={Presentation} title="Suggested PPT Visuals">
        <BulletList items={results.suggestedPptVisuals.map(v => `Slide ${v.slide} (${v.title}): ${v.content}`)} />
      </SectionCard>
      
      <SectionCard icon={Sparkles} title="Final Summary for Judges">
        <p className="text-base font-semibold leading-relaxed">{results.finalSummary}</p>
      </SectionCard>

    </div>
  );
}
