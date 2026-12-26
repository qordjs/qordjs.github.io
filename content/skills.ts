import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    label: 'Backend & Data',
    items: [
      { name: 'Java · Spring Boot · Spring Framework', detail: '실무 시스템 개발·운영' },
      {
        name: '전자정부 배치(Spring Batch) · Quartz',
        detail: '대용량 데이터 이행 배치 개발·운영',
      },
      { name: 'MyBatis', detail: 'SQL 매핑 및 데이터 처리' },
      { name: 'Oracle · Db2', detail: '데이터 이행·검증, SQL 작성' },
      { name: 'Tibero', detail: '업무 환경에서 사용' },
      { name: 'MySQL · MariaDB', detail: '팀·개인 프로젝트에서 활용' },
      { name: 'Python · FastAPI', detail: '팀 프로젝트에서 AI 도구를 활용해 구현' },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'Nexacro', detail: '실무 화면 개발·유지보수' },
      { name: 'Vue 3 (Quasar)', detail: '업무 프로젝트 경험' },
      { name: 'React · Next.js · TypeScript', detail: '사이드 프로젝트 개발' },
    ],
  },
  {
    label: 'Development & AI Tools',
    items: [
      { name: 'Git · GitHub · Gitea · SVN', detail: '버전 관리 및 협업' },
      { name: 'IntelliJ IDEA · VS Code · DataGrip', detail: '개발·DB 도구' },
      {
        name: 'Claude Code · Antigravity · Codex',
        detail: '설계 확인 후 작은 단위로 구현·검증하는 방식으로 AI 코딩 에이전트 활용',
      },
      {
        name: '멀티 에이전트 개발 (Orca)',
        detail: '화면·서버 에이전트 분업과 교차 검토 구조를 TravelLoad 개발에 적용',
      },
      {
        name: '자동 검증 루프 (Claude Code Stop hook)',
        detail:
          '작업 종료 시 변경 영역의 테스트·빌드·린트를 자동 실행하고, 통과해야 작업이 완료되도록 구성',
      },
      { name: 'Tomcat · Jenkins', detail: '업무 환경에서 사용' },
    ],
  },
  {
    label: 'Infra & Learning',
    items: [
      { name: 'AWS RDS', detail: '팀 프로젝트 사용 경험' },
      { name: 'NestJS · TypeScript', detail: '실전 학습 진행 중' },
      { name: 'Docker · AWS', detail: '개발 환경·배포 관련 학습 중' },
    ],
  },
];
