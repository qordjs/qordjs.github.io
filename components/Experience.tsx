import { career } from '@/content/experience';
import { PeriodText } from './PeriodText';
import { Section } from './Section';

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <h3 className="text-lg font-semibold text-neutral-900">
        {career.company} · {career.role}
      </h3>
      <PeriodText period={career.period} />
      <ul className="mt-6 space-y-6 border-l-2 border-neutral-200 pl-5">
        {career.items.map(({ title, period, summary }) => (
          <li key={title}>
            <h4 className="font-semibold text-neutral-900">{title}</h4>
            {period && <PeriodText period={period} />}
            <p className="mt-1">{summary}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
