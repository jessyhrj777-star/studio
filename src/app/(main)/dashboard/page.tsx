import { FoodChart } from '@/components/dashboard/food-chart';
import { InsightsGenerator } from '@/components/dashboard/insights-generator';
import { MoodChart } from '@/components/dashboard/mood-chart';
import { SleepChart } from '@/components/dashboard/sleep-chart';
import { WorkChart } from '@/components/dashboard/work-chart';
import { PageHeader } from '@/components/page-header';

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title="Welcome, Jane!"
        description="Here's a summary of your wellness journey."
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        <MoodChart />
        <SleepChart />
        <WorkChart />
        <FoodChart />
      </div>
      <div className="mt-6">
        <InsightsGenerator />
      </div>
    </div>
  );
}
