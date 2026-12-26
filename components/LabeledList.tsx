import type { LabeledText } from '@/content/types';
import { RichText } from './RichText';

export const BULLET =
  'relative pl-4 before:absolute before:top-[0.75em] before:left-0.5 before:size-1 before:rounded-full before:bg-[#9aa1ad]';

export function Labeled({ label, text }: LabeledText) {
  return (
    <>
      {label && <strong className="font-semibold text-ink">{label}: </strong>}
      <RichText text={text} />
    </>
  );
}

export function LabeledList({ items }: { items: LabeledText[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.text} className={BULLET}>
          <Labeled {...item} />
        </li>
      ))}
    </ul>
  );
}
