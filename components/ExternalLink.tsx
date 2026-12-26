import type { ReactNode } from 'react';

type Props = { href: string; children: ReactNode; className?: string };

const DEFAULT_STYLE = 'font-medium text-accent underline-offset-4 hover:underline';

export function ExternalLink({ href, children, className = DEFAULT_STYLE }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (새 창)</span>
    </a>
  );
}
