import { describe, expect, it } from 'vitest';
import { career } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { skillGroups } from '@/content/skills';
import type { Period } from '@/content/types';

const DATE = /^\d{4}\.(0[1-9]|1[0-2])(\.(0[1-9]|[12]\d|3[01]))?$/;

function expectValidPeriod({ start, end }: Period) {
  expect(start).toMatch(DATE);
  if (end !== undefined) {
    expect(end).toMatch(DATE);
    expect(end >= start).toBe(true);
  }
}

describe('콘텐츠 데이터', () => {
  it('기간 형식이 올바르고 종료가 시작보다 빠르지 않다', () => {
    const periods = [
      career.period,
      ...career.items.flatMap(({ period }) => period ?? []),
      ...projects.map(({ period }) => period),
    ];
    periods.forEach(expectValidPeriod);
  });

  it('프로젝트 slug는 URL에 쓸 수 있고 중복되지 않는다', () => {
    const slugs = projects.map(({ slug }) => slug);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('프로젝트는 최신순이다', () => {
    const starts = projects.map(({ period }) => period.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it('외부 링크는 https 주소다', () => {
    const urls = [
      profile.github,
      ...projects.flatMap(({ links }) => [links.notion, links.site, links.repo?.url]),
    ].filter((url) => url !== undefined);
    urls.forEach((url) => expect(new URL(url).protocol).toBe('https:'));
  });

  it('목록이 비어 있지 않다', () => {
    projects.forEach(({ contributions, stack }) => {
      expect(contributions.length).toBeGreaterThan(0);
      expect(stack.length).toBeGreaterThan(0);
    });
    skillGroups.forEach(({ items }) => expect(items.length).toBeGreaterThan(0));
  });
});
