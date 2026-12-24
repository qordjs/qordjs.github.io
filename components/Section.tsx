import type { ReactNode } from 'react';

type Props = { id: string; title: string; children: ReactNode };

export function Section({ id, title, children }: Props) {
  return (
    <section aria-labelledby={id} className="mt-16 border-t border-neutral-200 pt-10">
      <h2 id={id} className="mb-6 text-2xl font-bold text-neutral-900">
        {title}
      </h2>
      {children}
    </section>
  );
}
