import type { ReactNode } from 'react';

type Props = { id: string; title: string; children: ReactNode };

export function Section({ id, title, children }: Props) {
  return (
    <section aria-labelledby={id} className="pt-16">
      <h2 id={id} className="mb-7 text-[28px] leading-tight font-extrabold tracking-tight text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}
