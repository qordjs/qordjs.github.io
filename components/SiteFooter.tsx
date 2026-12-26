import { profile } from '@/content/profile';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

const LINK = 'inline-flex items-center gap-2 py-1 hover:text-accent';

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 max-w-[1104px] px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line pt-8 pb-10 text-[15px]">
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <a href={`mailto:${profile.email}`} className={LINK}>
            <Icon name="mail" className="size-[18px]" />
            {profile.email}
          </a>
          <ExternalLink href={profile.github} className={LINK}>
            <Icon name="code" className="size-[18px]" />
            {profile.github.replace('https://', '')}
          </ExternalLink>
        </div>
        <a href="#main" className={LINK}>
          맨 위로
          <Icon name="arrowUp" className="size-4" />
        </a>
      </div>
    </footer>
  );
}
