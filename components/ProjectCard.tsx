import type { Project } from '@/content/types';
import { ExternalLink } from './ExternalLink';
import { PeriodText } from './PeriodText';
import { TagList } from './TagList';

export function ProjectCard({ project }: { project: Project }) {
  const { name, tagline, period, contributions, stack, links } = project;

  return (
    <article className="flex h-full flex-col rounded-lg border border-neutral-200 p-5">
      <h3 className="text-lg font-semibold text-neutral-900">{name}</h3>
      <p>{tagline}</p>
      <PeriodText period={period} />
      <ul className="mt-4 mb-5 list-disc space-y-2 pl-5 marker:text-neutral-400">
        {contributions.map((contribution) => (
          <li key={contribution}>{contribution}</li>
        ))}
      </ul>
      <div className="mt-auto">
        <TagList items={stack} label={`${name} 사용 기술`} />
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          <ExternalLink href={links.notion}>
            <span className="sr-only">{name} </span>상세 보기
          </ExternalLink>
          {links.site && (
            <ExternalLink href={links.site}>
              <span className="sr-only">{name} </span>서비스
            </ExternalLink>
          )}
          {links.repo && (
            <ExternalLink href={links.repo.url}>
              <span className="sr-only">{name} </span>
              {links.repo.label}
            </ExternalLink>
          )}
        </p>
      </div>
    </article>
  );
}
