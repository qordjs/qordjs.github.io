import type { Profile } from './types';

export const profile: Profile = {
  name: '백언',
  title: 'Backend-focused Full-stack Developer',
  headline: '데이터 정합성과 유지보수성을 중심으로, 백엔드부터 화면까지 구현합니다.',
  intro: [
    'Java/Spring 기반 3년 차 백엔드 중심 풀스택 개발자입니다. 물류(WMS·TMS·OMS)와 ERP 시스템에서 화면부터 API, SQL, 배치까지 개발해 왔습니다.',
    '현재는 차세대 ERP 구축에서 1,100여 개 테이블, 5억 건 이상의 데이터를 옮기는 이행 배치를 개발하고 있습니다.',
    'Claude Code 등 AI 코딩 에이전트를 적극적으로 활용하고, Orca를 사용하여 멀티 에이전트 오케스트레이션을 구성합니다. 설계를 먼저 확인하고 작은 단위로 구현하며, 결과는 직접 검증합니다.',
  ].join('\n\n'),
  values: '기능을 만들 때는 사용자가 겪는 불편과 사용 경험을 함께 생각합니다.',
  email: 'qordjs200@naver.com',
  github: 'https://github.com/qordjs',
  documents: [
    { label: '이력서 PDF', href: '/files/baekeon-resume.pdf', fileName: '백언_이력서.pdf' },
    { label: '경력기술서 PDF', href: '/files/baekeon-career.pdf', fileName: '백언_경력기술서.pdf' },
  ],
};
