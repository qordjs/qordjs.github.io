import Image from 'next/image';
import { profile } from '@/content/profile';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

const BUTTON =
  'inline-flex h-12 items-center gap-2.5 rounded-lg border px-5 text-[15px] font-bold transition-colors';
const PRIMARY = 'border-accent bg-accent text-white hover:bg-[#1d3bb3]';
const SECONDARY = 'border-line text-ink hover:border-[#c9ced8]';

export function Hero() {
  return (
    <section
      aria-labelledby="name"
      className="grid gap-8 border-b border-line py-12 md:grid-cols-[1fr_1.15fr] md:gap-10 md:py-[72px]"
    >
      <div className="flex items-start justify-between gap-6 md:flex-col md:justify-start">
        <div>
          <h1
            id="name"
            className="text-6xl leading-none font-extrabold tracking-tighter text-ink md:text-[88px]"
          >
            {profile.name}
          </h1>
          <p className="mt-5 text-xl leading-snug font-semibold tracking-tight md:text-[27px]">
            {profile.title}
          </p>
        </div>
        <Image
          {...profile.photo}
          alt={`${profile.name} 프로필 사진`}
          priority
          className="w-24 rounded-xl md:w-32"
        />
      </div>
      <div className="md:pt-2">
        <p className="text-2xl leading-snug font-bold tracking-tight text-ink">
          {profile.headline}
        </p>
        <p className="mt-5 text-[17px] leading-[1.75]">{profile.intro}</p>
        <p className="mt-3 text-[17px] leading-[1.75]">{profile.values}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {profile.documents.map(({ label, href, fileName }, index) => (
            <a
              key={href}
              href={href}
              download={fileName}
              className={`${BUTTON} ${index === 0 ? PRIMARY : SECONDARY}`}
            >
              <Icon name="download" />
              {label}
            </a>
          ))}
          <ExternalLink href={profile.github} className={`${BUTTON} ${SECONDARY}`}>
            <Icon name="code" />
            GitHub
          </ExternalLink>
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="mt-5 inline-flex items-center gap-2 py-1 text-[15px] hover:text-accent"
        >
          <Icon name="mail" className="size-[18px]" />
          {profile.email}
        </a>
      </div>
    </section>
  );
}
