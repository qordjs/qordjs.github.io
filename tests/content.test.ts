import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { education } from '@/content/education';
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

const blocks = projects.flatMap(({ sections }) => sections.flatMap((section) => section.blocks));

describe('콘텐츠 데이터', () => {
  it('기간 형식이 올바르고 종료가 시작보다 빠르지 않다', () => {
    const periods = [
      career.period,
      education.school.period,
      education.training.period,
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

  it('대표 프로젝트가 먼저고 나머지는 최신순이다', () => {
    const [featured, ...rest] = projects;
    expect(featured.slug).toBe('picture-portal');
    const starts = rest.map(({ period }) => period.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it('외부 링크는 https 주소다', () => {
    const urls = [
      profile.github,
      ...projects.flatMap(({ meta }) => meta.flatMap(({ href }) => href ?? [])),
      ...blocks.flatMap((block) =>
        block.type === 'challenges'
          ? block.items.flatMap(({ links = [] }) => links.map(({ href }) => href))
          : [],
      ),
    ];
    urls.forEach((url) => expect(new URL(url).protocol).toBe('https:'));
  });

  it('목록이 비어 있지 않다', () => {
    projects.forEach(({ sections, stack }) => {
      expect(sections.length).toBeGreaterThan(0);
      expect(stack.length).toBeGreaterThan(0);
    });
    skillGroups.forEach(({ items }) => expect(items.length).toBeGreaterThan(0));
  });

  it('이미지 파일이 public에 있고 대체 텍스트가 있다', () => {
    const images = [
      ...projects.map(({ thumbnail }) => thumbnail),
      ...blocks.flatMap((block) => (block.type === 'figure' ? block.images : [])),
    ];
    images.forEach(({ src, alt }) => {
      expect(existsSync(`public${src}`), src).toBe(true);
      expect(alt).not.toBe('');
    });
  });

  it('내려받을 문서 파일이 public에 있다', () => {
    profile.documents.forEach(({ href }) => expect(existsSync(`public${href}`), href).toBe(true));
  });
});
