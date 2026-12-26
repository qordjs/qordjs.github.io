import { career } from '@/content/experience';
import { Icon } from './Icon';
import { LabeledList } from './LabeledList';
import { PeriodText } from './PeriodText';
import { Section } from './Section';

export function Experience() {
  return (
    <Section id="experience" title="경력">
      <p className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="text-xl font-bold tracking-tight text-ink">{career.company}</span>
        {career.role}
        <PeriodText period={career.period} />
      </p>
      <div className="border-t border-line">
        {career.items.map(({ title, period, note, summary, details }, index) => (
          <details key={title} open={index === 0} className="group border-b border-line">
            <summary className="grid min-h-[70px] cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-5 py-3 hover:text-accent sm:grid-cols-[1fr_auto_auto]">
              <span className="text-[17px] font-bold tracking-tight">{title}</span>
              <span className="row-start-2 sm:row-start-auto">
                {period && <PeriodText period={period} />}
                {note && <span className="text-[15px] text-muted">{note}</span>}
              </span>
              <Icon
                name="plus"
                className="row-span-2 size-6 transition-transform group-open:rotate-45 sm:row-span-1"
              />
            </summary>
            <div className="max-w-3xl space-y-4 pr-8 pb-6 leading-[1.75]">
              <p>{summary}</p>
              {details && <LabeledList items={details} />}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
