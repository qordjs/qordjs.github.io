import { projects } from '@/content/projects';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <p className="mb-6">모두 팀 프로젝트이며, 카드에는 개인 담당 범위를 정리했습니다.</p>
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
