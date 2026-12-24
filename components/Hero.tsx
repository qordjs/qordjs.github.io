import { profile } from '@/content/profile';
import { EmailLink } from './EmailLink';
import { ExternalLink } from './ExternalLink';

export function Hero() {
  return (
    <header className="pt-20 sm:pt-28">
      <h1 className="text-lg font-semibold text-neutral-900">
        {profile.name}
        <span className="block font-normal text-neutral-600 sm:ml-3 sm:inline">
          {profile.title}
        </span>
      </h1>
      <p className="mt-4 text-3xl leading-snug font-bold text-neutral-900 sm:text-4xl sm:leading-snug">
        {profile.headline}
      </p>
      <p className="mt-6 text-lg leading-relaxed">{profile.intro}</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <EmailLink />
      </p>
    </header>
  );
}
