import { profile } from '@/content/profile';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <dl className="mt-8 grid gap-x-6 gap-y-1 sm:grid-cols-[5rem_1fr] sm:gap-y-4">
        {profile.credentials.map(({ label, items }) => (
          <div key={label} className="mb-4 sm:contents">
            <dt className="font-semibold text-neutral-900">{label}</dt>
            {/* 항목이 여러 개여도 한 열에 쌓이도록 dd 하나에 담는다 */}
            <dd>
              {items.map(({ name, detail }) => (
                <p key={name}>
                  {name}
                  {detail && <span className="block text-sm text-neutral-600">{detail}</span>}
                </p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
