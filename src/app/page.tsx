import { Header } from '@/components/app/header';
import { AnalysisClient } from '@/components/app/analysis-client';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <AnalysisClient />
      </main>
    </div>
  );
}
