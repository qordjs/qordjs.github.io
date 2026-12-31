import type { Profile } from './types';

export const profile: Profile = {
  name: '백언',
  title: 'Backend-focused Full-stack Developer',
  headline: '데이터 정합성과 유지보수성을 중심으로, 백엔드부터 화면까지 구현합니다.',
  intro:
    'Java/Spring 기반 3년 차 백엔드 중심 풀스택 개발자입니다. 1,100여 개 테이블, 5억 건 이상을 대상으로 한 데이터 이행 배치와 주문·출고·배송을 다루는 물류 시스템을 개발했습니다. 외부 프로젝트에서는 AI 코딩 도구도 활용하고 있습니다.',
  values: '기능을 만들 때는 사용자가 겪는 불편과 사용 경험을 함께 생각합니다.',
  email: 'qordjs200@naver.com',
  github: 'https://github.com/qordjs',
  documents: [
    { label: '이력서 PDF', href: '/files/baekeon-resume.pdf', fileName: '백언_이력서.pdf' },
    { label: '경력기술서 PDF', href: '/files/baekeon-career.pdf', fileName: '백언_경력기술서.pdf' },
  ],
};
