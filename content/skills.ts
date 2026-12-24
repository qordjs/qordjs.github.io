import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    label: '실무',
    items: [
      'Java',
      'Spring Boot / Framework',
      '전자정부 배치(Spring Batch)',
      'Quartz',
      'MyBatis',
      'Oracle',
      'Db2',
      'Nexacro',
      'Vue 3',
    ],
  },
  {
    label: '프로젝트',
    items: ['React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'MariaDB', 'MySQL', 'AWS RDS'],
  },
  { label: '업무 환경', items: ['Tomcat', 'Jenkins(사용)', 'Git', 'GitHub', 'Gitea'] },
  {
    label: 'AI 개발',
    items: [
      'Claude Code',
      'Antigravity',
      'Codex',
      'Orca(멀티 에이전트)',
      'MCP(Context7·Chrome DevTools·JetBrains)',
      'Claude Code Stop hook 자동 검증 루프',
    ],
  },
  { label: '학습 중', items: ['NestJS', 'Docker', 'AWS'] },
];
