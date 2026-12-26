import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';
import { ProjectDetail } from '@/components/ProjectDetail';
import { SiteFooter } from '@/components/SiteFooter';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

const html = renderToStaticMarkup(<Home />);

describe('메인 페이지', () => {
  it('이름과 소개를 보여준다', () => {
    expect(html).toMatch(new RegExp(`<h1[^>]*>${profile.name}`));
    expect(html).toContain(profile.headline);
    expect(html).toContain(profile.intro);
  });

  it('주요 섹션을 순서대로 렌더링한다', () => {
    const headings = [...html.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map((match) => match[1]);
    expect(headings).toEqual(['경력', '외부 프로젝트', '기술', '학력·교육·자격']);
  });

  it('모든 프로젝트를 사이트 안의 상세 페이지로 연결한다', () => {
    projects.forEach(({ name, slug }) => {
      expect(html).toContain(name);
      expect(html).toMatch(new RegExp(`href="/projects/${slug}/?"`));
    });
  });
});

describe('프로젝트 상세 페이지', () => {
  it.each(projects)('$name의 모든 섹션을 보여준다', (project) => {
    const detail = renderToStaticMarkup(<ProjectDetail project={project} />);
    expect(detail).toMatch(new RegExp(`<h1[^>]*>${project.name}`));
    project.sections.forEach(({ title }) => expect(detail).toContain(`>${title}</h2>`));
  });
});

describe('전체 페이지', () => {
  const pages = [
    html,
    renderToStaticMarkup(<SiteFooter />),
    ...projects.map((project) => renderToStaticMarkup(<ProjectDetail project={project} />)),
  ].join('');

  it('외부 링크에 rel="noopener noreferrer"가 있다', () => {
    const external = pages.match(/<a [^>]*href="https?:[^>]*>/g) ?? [];
    expect(external.length).toBeGreaterThan(projects.length);
    external.forEach((tag) => expect(tag).toContain('rel="noopener noreferrer"'));
  });

  it('노션으로 연결하지 않는다', () => {
    expect(pages).not.toMatch(/notion\.(site|so|com)/);
  });

  it('휴대전화 번호를 노출하지 않는다', () => {
    expect(pages).not.toMatch(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/);
  });
});
