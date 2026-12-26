/** "YYYY.MM" 또는 "YYYY.MM.DD". end가 없으면 진행 중이다. */
export type Period = { start: string; end?: string };

export type Profile = {
  name: string;
  title: string;
  headline: string;
  intro: string;
  values: string;
  photo: { src: string; width: number; height: number };
  email: string;
  github: string;
  /** 전화번호·생년월일·거주지·고객사 실명을 뺀 공개용 PDF만 연결한다. */
  documents: { label: string; href: string; fileName: string }[];
};

export type WorkItem = {
  title: string;
  /** 기간이 정해지지 않은 업무는 period 대신 note로 수행 형태를 적는다. */
  period?: Period;
  note?: string;
  summary: string;
  details?: LabeledText[];
};

export type Career = { company: string; role: string; period: Period; items: WorkItem[] };

export type Education = {
  training: { name: string; period: Period; items: string[] };
  school: { name: string; detail: string; period: Period };
  certificates: { name: string; date?: string }[];
  awards: { name: string; detail: string; date: string }[];
  interests: string[];
};

export type SkillGroup = { label: string; items: { name: string; detail: string }[] };

export type ProjectImage = { src: string; width: number; height: number; alt: string };

export type Link = { label: string; href: string };

/** text의 `백틱` 구간은 코드로 표시한다. */
export type LabeledText = { label?: string; text: string };

export type Challenge = {
  title: string;
  points: LabeledText[];
  steps?: string[];
  links?: Link[];
};

export type Block =
  | { type: 'text'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'note'; text: string }
  | { type: 'list'; items: LabeledText[] }
  | { type: 'challenges'; items: Challenge[] }
  | { type: 'flow'; steps: { title: string; text: string }[] }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'figure'; images: ProjectImage[]; caption?: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  period: Period;
  /** 메인 카드에 쓰는 한두 문장. 팀 전체 결과가 아닌 개인 담당 범위만 적는다. */
  card: string;
  stack: string[];
  thumbnail: ProjectImage;
  summary: string;
  meta: { label: string; value: string; href?: string }[];
  sections: { title: string; blocks: Block[] }[];
};
