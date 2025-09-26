import { SymptomForm } from '@/components/dashboard/symptom-form';
import { PageHeader } from '@/components/page-header';

export default function TrackerPage() {
  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="Symptom Tracker"
        description="Log your daily health metrics to uncover patterns and insights."
      />
      <div className="mt-8">
        <SymptomForm />
      </div>
    </div>
  );
}
