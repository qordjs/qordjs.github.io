import Image from 'next/image';
import type { Block, Challenge } from '@/content/types';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { BULLET, Labeled, LabeledList } from './LabeledList';
import { RichText } from './RichText';

function ChallengeItem({ item, order }: { item: Challenge; order: number }) {
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-y-3">
      <span className="pt-0.5 font-bold text-accent tabular-nums">
        {String(order).padStart(2, '0')}
      </span>
      <h3 className="text-[19px] leading-normal font-bold tracking-tight text-ink">{item.title}</h3>
      <div className="col-span-2 space-y-3 sm:col-span-1 sm:col-start-2">
        {item.points.map((point) => (
          <p key={point.text}>
            <Labeled {...point} />
          </p>
        ))}
        {item.steps && (
          <ul className="space-y-1.5">
            {item.steps.map((step) => (
              <li key={step} className={BULLET}>
                <RichText text={step} />
              </li>
            ))}
          </ul>
        )}
        {item.links && (
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
            <span className="text-muted">코드</span>
            {item.links.map(({ label, href }) => (
              <ExternalLink key={href} href={href}>
                {label}
              </ExternalLink>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export function ProjectBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case 'heading':
      return <h3 className="pt-5 text-[19px] font-bold tracking-tight text-ink">{block.text}</h3>;
    case 'note':
      return <p className="border-l-[3px] border-accent py-1 pl-4 text-[15px]">{block.text}</p>;
    case 'list':
      return <LabeledList items={block.items} />;
    case 'challenges':
      return (
        <ol className="space-y-10">
          {block.items.map((item, index) => (
            <ChallengeItem key={item.title} item={item} order={index + 1} />
          ))}
        </ol>
      );
    case 'flow':
      return (
        <ol className="flex flex-col gap-3 rounded-2xl bg-soft p-5 sm:flex-row sm:gap-2">
          {block.steps.map(({ title, text }, index) => (
            <li key={title} className="flex flex-1 flex-col gap-3 text-center sm:flex-row sm:gap-2">
              {index > 0 && (
                <Icon
                  name="arrowRight"
                  className="size-5 rotate-90 self-center text-accent/60 sm:rotate-0"
                />
              )}
              <span className="flex-1">
                <span className="block font-bold text-accent">{title}</span>
                <span className="mt-1 block text-sm leading-normal">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      );
    case 'stats':
      return (
        <dl className="grid gap-3 sm:grid-cols-3">
          {block.items.map(({ value, label }) => (
            <div key={value} className="flex flex-col-reverse justify-end rounded-2xl bg-soft p-5">
              <dt className="mt-1 text-sm leading-normal">{label}</dt>
              <dd className="text-xl leading-snug font-extrabold tracking-tight text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      );
    case 'figure':
      return (
        <figure>
          <div
            className={`rounded-2xl bg-soft p-4 sm:p-6 ${
              block.images.length > 1
                ? `grid grid-cols-2 gap-4 ${block.images.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`
                : 'flex justify-center'
            }`}
          >
            {block.images.map((image) => (
              <Image
                key={image.src}
                {...image}
                alt={image.alt}
                className={`rounded-lg border border-line ${
                  block.images.length > 1 ? 'w-full' : 'h-auto max-h-[520px] w-auto max-w-full'
                }`}
              />
            ))}
          </div>
          {block.caption && (
            <figcaption className="mt-2.5 text-center text-sm text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
  }
}
