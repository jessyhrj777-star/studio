import { RecommendationsForm } from '@/components/dashboard/recommendations-form';
import { PageHeader } from '@/components/page-header';

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="AI Health Assistant"
        description="Get general health recommendations based on your symptoms."
      />
      <div className="mt-8">
        <RecommendationsForm />
      </div>
    </div>
  );
}
