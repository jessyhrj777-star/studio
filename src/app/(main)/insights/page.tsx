import { InsightsGenerator } from '@/components/dashboard/insights-generator';
import { PageHeader } from '@/components/page-header';

export default function InsightsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="Personalized Insights"
        description="Get AI-powered insights into your health patterns."
      />
      <div className="mt-8">
        <InsightsGenerator />
      </div>
    </div>
  );
}
