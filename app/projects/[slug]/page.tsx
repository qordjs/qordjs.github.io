import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetail } from '@/components/ProjectDetail';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const title = `${project.name} | ${profile.name}`;
  const url = `/projects/${slug}/`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'ko_KR',
      url,
      title,
      description: project.summary,
      images: '/opengraph-image.png',
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  return (
    <ProjectDetail
      project={projects[index]}
      previous={projects[index - 1]}
      next={projects[index + 1]}
    />
  );
}
