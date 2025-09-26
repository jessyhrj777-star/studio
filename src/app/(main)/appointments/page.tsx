import { AppointmentScheduler } from '@/components/dashboard/appointment-scheduler';
import { PageHeader } from '@/components/page-header';

export default function AppointmentsPage() {
  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title="Appointment Scheduler"
        description="Manage your appointments with healthcare providers."
      />
      <div className="mt-8">
        <AppointmentScheduler />
      </div>
    </div>
  );
}
