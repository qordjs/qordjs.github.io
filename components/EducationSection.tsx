import type { ReactNode } from 'react';
import { education } from '@/content/education';
import { PeriodText } from './PeriodText';
import { Section } from './Section';

const DATE = 'text-[15px] whitespace-nowrap text-muted tabular-nums';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-bold tracking-tight text-ink">{title}</h3>
      {children}
    </div>
  );
}

type RowProps = { name: string; detail?: string; children?: ReactNode };

function Row({ name, detail, children }: RowProps) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-line py-3">
      <span>
        {name}
        {detail && <span className="text-muted"> · {detail}</span>}
      </span>
      {children}
    </li>
  );
}

export function EducationSection() {
  const { school, training, certificates, awards, interests } = education;

  return (
    <Section id="education" title="학력·교육·자격">
      <div className="space-y-10">
        <Group title="학력">
          <ul className="border-t border-line">
            <Row name={school.name} detail={school.detail}>
              <PeriodText period={school.period} />
            </Row>
          </ul>
        </Group>
        <Group title="교육">
          <div className="rounded-2xl bg-soft p-6 sm:px-8 sm:py-7">
            <h4 className="font-bold tracking-tight text-ink">{training.name}</h4>
            <PeriodText period={training.period} />
            <ul className="mt-3 space-y-1">
              {training.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Group>
        <div className="grid gap-10 md:grid-cols-2">
          <Group title="자격증">
            <ul className="border-t border-line">
              {certificates.map(({ name, date }) => (
                <Row key={name} name={name}>
                  {date && <span className={DATE}>{date}</span>}
                </Row>
              ))}
            </ul>
          </Group>
          <Group title="수상">
            <ul className="border-t border-line">
              {awards.map(({ name, detail, date }) => (
                <Row key={name} name={name} detail={detail}>
                  <span className={DATE}>{date}</span>
                </Row>
              ))}
            </ul>
          </Group>
        </div>
        <Group title="관심 분야">
          <ul className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <li key={interest} className="rounded-lg bg-soft px-3.5 py-2 text-[15px]">
                {interest}
              </li>
            ))}
          </ul>
        </Group>
      </div>
    </Section>
  );
}
