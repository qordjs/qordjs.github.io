import type { Period } from '@/content/types';

export function PeriodText({ period }: { period: Period }) {
  return (
    <span className="text-sm text-neutral-600">
      {period.start} – {period.end ?? '현재'}
    </span>
  );
}
