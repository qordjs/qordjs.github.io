import { skillGroups } from '@/content/skills';
import { Section } from './Section';
import { TagList } from './TagList';

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-5">
        {skillGroups.map(({ label, items }) => (
          <div key={label} className="grid gap-2 sm:grid-cols-[5rem_1fr] sm:gap-6">
            <h3 className="font-semibold text-neutral-900">{label}</h3>
            <TagList items={items} label={`${label} 기술`} />
          </div>
        ))}
      </div>
    </Section>
  );
}
