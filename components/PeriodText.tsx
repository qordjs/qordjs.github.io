import type { Period } from '@/content/types';

export function PeriodText({ period }: { period: Period }) {
  return (
    <span className="text-[15px] whitespace-nowrap text-muted tabular-nums">
      {period.start} – {period.end ?? '현재'}
    </span>
  );
}
