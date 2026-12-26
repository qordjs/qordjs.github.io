import Link from 'next/link';
import type { Project } from '@/content/types';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { PeriodText } from './PeriodText';
import { ProjectBlock } from './ProjectBlock';

type Props = { project: Project; previous?: Project; next?: Project };

const NAV_LINK = 'inline-flex items-center gap-2 py-1 hover:text-accent';

export function ProjectDetail({ project, previous, next }: Props) {
  return (
    <article className="mx-auto max-w-[750px] pt-8 sm:pt-12">
      <Link href="/#projects" className={`${NAV_LINK} text-[15px] font-medium text-muted`}>
        <Icon name="arrowLeft" className="size-[18px]" />
        프로젝트 목록
      </Link>

      <header className="mt-8">
        <PeriodText period={project.period} />
        <h1 className="mt-1 text-[34px] leading-tight font-extrabold tracking-tight text-ink sm:text-[46px]">
          {project.name}
        </h1>
        <p className="mt-3 font-semibold text-accent">{project.tagline}</p>
        <p className="mt-3 text-lg leading-[1.75]">{project.summary}</p>
        <dl className="mt-8 border-t border-line">
          {project.meta.map(({ label, value, href }) => (
            <div
              key={label}
              className="grid gap-x-4 border-b border-line py-3.5 sm:grid-cols-[7rem_1fr]"
            >
              <dt className="font-semibold text-muted">{label}</dt>
              <dd>{href ? <ExternalLink href={href}>{value}</ExternalLink> : value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {project.sections.map(({ title, blocks }) => (
        <section key={title} className="mt-14">
          <h2 className="mb-4 text-[26px] leading-tight font-extrabold tracking-tight text-ink">
            {title}
          </h2>
          <div className="space-y-5 leading-[1.8]">
            {blocks.map((block, index) => (
              <ProjectBlock key={index} block={block} />
            ))}
          </div>
        </section>
      ))}

      <nav
        aria-label="다른 프로젝트"
        className="mt-16 flex justify-between border-t border-line pt-6 font-semibold"
      >
        {previous && (
          <Link href={`/projects/${previous.slug}/`} className={NAV_LINK}>
            <Icon name="arrowLeft" />
            {previous.name}
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}/`} className={`${NAV_LINK} ml-auto`}>
            {next.name}
            <Icon name="arrowRight" />
          </Link>
        )}
      </nav>
    </article>
  );
}
