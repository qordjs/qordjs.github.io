import type { Education } from './types';

export const education: Education = {
  school: {
    name: '성결대학교 미디어소프트웨어학과',
    detail: '학사 졸업',
    period: { start: '2018.03', end: '2024.08' },
  },
  training: {
    name: '글로벌 IT 인재개발원 · 풀스택 프레임워크(자바, 스프링) 기반 데이터 융합 SW개발자 과정',
    period: { start: '2023.07.19', end: '2024.01.16' },
    items: [
      'Java·Spring·SQL 기반 웹 애플리케이션 개발 교육 (960시간)',
      '팀 프로젝트를 통한 설계·구현 및 Git 협업',
    ],
  },
  certificates: [
    { name: '정보처리기사', date: '2026.09.11' },
    { name: 'SQLD', date: '2024.12.13' },
    { name: '운전면허 1종 보통' },
  ],
  awards: [
    { name: '예수교대한성결교회 캐릭터 공모전', detail: '장려상', date: '2023.04' },
    { name: '성결대학교 어플리케이션 기획 경진대회', detail: '우수상', date: '2022.11' },
  ],
  interests: [
    '백엔드 중심의 풀스택 웹 개발',
    '사용자 경험 기반 서비스',
    'AI 기술을 활용한 서비스 기획 및 구현',
  ],
};
