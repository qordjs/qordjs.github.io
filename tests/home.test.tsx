import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';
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
    expect(headings).toEqual(['About', 'Experience', 'Projects', 'Skills', 'Contact']);
  });

  it('모든 프로젝트를 노션 상세 페이지로 연결한다', () => {
    projects.forEach(({ name, links }) => {
      expect(html).toContain(name);
      expect(html).toContain(`href="${links.notion}"`);
    });
  });

  it('외부 링크에 rel="noopener noreferrer"가 있다', () => {
    const external = html.match(/<a [^>]*href="https?:[^>]*>/g) ?? [];
    expect(external.length).toBeGreaterThan(projects.length);
    external.forEach((tag) => expect(tag).toContain('rel="noopener noreferrer"'));
  });

  it('휴대전화 번호를 노출하지 않는다', () => {
    expect(html).not.toMatch(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/);
  });
});
