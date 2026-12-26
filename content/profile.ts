import type { Profile } from './types';

export const profile: Profile = {
  name: '백언',
  title: 'Backend-focused Full-stack Developer',
  headline: '백엔드에서 시작해, 서비스 전체를 설계합니다.',
  intro:
    'Java/Spring 기반 3년 차 백엔드 중심 풀스택 개발자입니다. 대용량 데이터 이행 배치와 물류·ERP 시스템 전환을 다뤄 왔으며, AI 코딩 에이전트를 활용한 설계·검증 중심의 개발 방식을 프로젝트에 적용하고 있습니다.',
  values:
    '실무에서는 데이터 정합성과 유지보수성을, 개인 프로젝트에서는 사용자가 겪는 문제와 사용 경험을 중요하게 생각합니다.',
  photo: { src: '/profile.webp', width: 480, height: 640 },
  email: 'qordjs200@naver.com',
  github: 'https://github.com/qordjs',
  documents: [
    { label: '이력서 PDF', href: '/files/baekeon-resume.pdf', fileName: '백언_이력서.pdf' },
    { label: '경력기술서 PDF', href: '/files/baekeon-career.pdf', fileName: '백언_경력기술서.pdf' },
  ],
};
