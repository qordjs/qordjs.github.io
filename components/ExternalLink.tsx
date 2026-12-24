import type { ReactNode } from 'react';

type Props = { href: string; children: ReactNode };

export function ExternalLink({ href, children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-accent underline underline-offset-4 hover:decoration-2"
    >
      {children}
      <span className="sr-only"> (새 창)</span>
    </a>
  );
}
