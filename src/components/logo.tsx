import { HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <HeartPulse className="size-7 text-primary" />
      <span className="text-xl font-bold tracking-wider text-foreground font-headline">
        FeminaWell
      </span>
    </div>
  );
}
