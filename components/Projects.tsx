import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { Icon } from './Icon';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="projects" title="외부 프로젝트">
      <p className="-mt-3 mb-7">모두 팀 프로젝트이며, 카드에는 개인 담당 범위를 정리했습니다.</p>
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map(({ slug, name, tagline, card, stack, thumbnail }) => (
          <li key={slug}>
            <Link
              href={`/projects/${slug}/`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line transition hover:shadow-[0_10px_30px_rgba(17,19,24,0.08)] motion-safe:hover:-translate-y-0.5"
            >
              <div className="h-52 overflow-hidden bg-soft px-8 pt-7 sm:h-64">
                <Image
                  {...thumbnail}
                  alt=""
                  className={`mx-auto rounded-t-lg shadow-[0_4px_18px_rgba(17,19,24,0.1)] ${
                    thumbnail.height > thumbnail.width ? 'w-52' : 'w-full'
                  }`}
                />
              </div>
              <div className="flex-1 border-t border-line p-6 sm:px-7">
                <h3 className="flex items-center justify-between gap-4 text-[23px] font-extrabold tracking-tight text-ink group-hover:text-accent">
                  {name}
                  <Icon name="arrowRight" className="size-6" />
                </h3>
                <p className="mt-1 text-[15px] font-medium text-muted">{tagline}</p>
                <p className="mt-3 leading-[1.75]">{card}</p>
                <p className="mt-3.5 text-sm text-muted">{stack.join(' · ')}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
