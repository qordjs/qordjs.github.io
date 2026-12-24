/** "YYYY.MM" 또는 "YYYY.MM.DD". end가 없으면 진행 중이다. */
export type Period = { start: string; end?: string };

export type Profile = {
  name: string;
  title: string;
  headline: string;
  intro: string;
  about: string[];
  email: string;
  github: string;
  credentials: { label: string; items: { name: string; detail?: string }[] }[];
};

export type WorkItem = { title: string; period?: Period; summary: string };

export type Career = { company: string; role: string; period: Period; items: WorkItem[] };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  period: Period;
  /** 팀 전체 결과가 아닌 개인 담당 범위만 적는다. */
  contributions: string[];
  stack: string[];
  links: {
    notion: string;
    site?: string;
    repo?: { url: string; label: string };
  };
};

export type SkillGroup = { label: string; items: string[] };
