import { skillGroups } from '@/content/skills';
import { Section } from './Section';

export function Skills() {
  return (
    <Section id="skills" title="기술">
      <p className="-mt-3 mb-8">
        실무에서 사용한 기술과 현재 학습 중인 기술을 구분해 정리했습니다.
      </p>
      <div className="gap-x-10 md:columns-2">
        {skillGroups.map(({ label, items }) => (
          <div key={label} className="mb-10 break-inside-avoid">
            <h3 className="border-b border-line pb-3 text-lg font-bold tracking-tight text-accent">
              {label}
            </h3>
            <dl>
              {items.map(({ name, detail }) => (
                <div key={name} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{name}</dt>
                  <dd className="text-[15px]">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  );
}
