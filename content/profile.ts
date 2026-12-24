import type { Profile } from './types';

export const profile: Profile = {
  name: '백언',
  title: 'Backend-focused Full-stack Developer',
  headline: '백엔드에서 시작해, 서비스 전체를 설계합니다.',
  intro:
    'Java/Spring 기반 3년 차 백엔드 중심 풀스택 개발자입니다. 대용량 데이터 이행 배치와 물류·ERP 시스템 전환을 다뤄 왔으며, AI 코딩 에이전트를 활용한 설계·검증 중심의 개발 방식을 프로젝트에 적용하고 있습니다.',
  about: [
    'Java/Spring 기반의 웹 시스템을 개발하고 운영하고 있습니다. WMS 기능 개선, TMS 개발, ERP 데이터 이행(Db2 → Oracle) 등 기업용 시스템에서 경험을 쌓았습니다.',
    '실무에서는 데이터 정합성과 유지보수성을, 개인 프로젝트에서는 사용자가 겪는 문제와 사용 경험을 중요하게 생각합니다.',
  ],
  email: 'qordjs200@naver.com',
  github: 'https://github.com/qordjs',
  credentials: [
    {
      label: '학력',
      items: [{ name: '성결대학교 미디어소프트웨어학과 학사', detail: '2018.03 – 2024.08' }],
    },
    {
      label: '교육',
      items: [
        {
          name: '글로벌 IT 인재개발원 Java/Spring 풀스택 과정',
          detail: '2023.07 – 2024.01, 960시간',
        },
      ],
    },
    { label: '자격', items: [{ name: '정보처리기사' }, { name: 'SQLD' }] },
    {
      label: '수상',
      items: [{ name: '성결대학교 어플리케이션 기획 경진대회 우수상', detail: '2022.11' }],
    },
  ],
};
