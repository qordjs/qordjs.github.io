import type { Project } from './types';

const NOTION = 'https://fuschia-tote-e18.notion.site';

/** 최신순 */
export const projects: Project[] = [
  {
    slug: 'travelload',
    name: 'TravelLoad',
    tagline: '관광 경로 기반 추천 서비스',
    period: { start: '2026.08.28', end: '2026.09.28' },
    contributions: [
      '장소 자동완성 검색에 250ms 디바운스와 요청 순번을 적용해 오래된 응답을 무시하도록 처리했습니다.',
      '경유지 편집과 Kakao 지도 미리보기를 구현하고, React Context와 sessionStorage로 다단계 입력 상태를 관리했습니다.',
      'Orca로 화면(Antigravity)과 서버(Codex) 에이전트를 나눠 개발하고 교차 검토했습니다.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Spring Boot', 'MyBatis', 'MariaDB'],
    links: { notion: `${NOTION}/418e1441da57819cbbb3f7ba0958d4b7` },
  },
  {
    slug: 'picture-portal',
    name: 'Picture Portal',
    tagline: '통합 이미지 처리 플랫폼',
    period: { start: '2025.12', end: '2026.07' },
    contributions: [
      'Bucket4j로 IP별 호출을 제한하고, Caffeine 캐시에 최대 10,000개·접근 후 1분 만료 정책을 적용했습니다.',
      'Google Vision 호출이 실패하면 PaddleOCR로 전환하고, 좌표를 기준으로 줄을 정렬하도록 구현했습니다.',
      '한·영 전환과 공통 오류 처리를 구현했습니다.',
    ],
    stack: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'FastAPI', 'Python'],
    links: {
      notion: `${NOTION}/418e1441da5781198187f15234ecd3d5`,
      site: 'https://pictureportal.site',
    },
  },
  {
    slug: 'dhere',
    name: 'Dhere',
    tagline: '데스크 셋업 공유 커뮤니티',
    period: { start: '2023.12.17', end: '2024.01.12' },
    contributions: [
      '10개 이상의 테이블로 구성된 DB를 설계했습니다.',
      '회원 기능(CoolSMS 인증)과 게시글 CRUD를 구현했습니다.',
      '이미지 위 제품 마커를 백분율 좌표로 계산하고 JSON으로 직렬화해 저장했습니다.',
    ],
    stack: ['Java', 'Spring Boot', 'JSP', 'MyBatis', 'MySQL', 'jQuery', 'AWS RDS'],
    links: {
      notion: `${NOTION}/d889692d488e4697a2cd2ad18539fac2`,
      repo: { url: 'https://github.com/qordjs/Dhere-boot-fork', label: 'GitHub' },
    },
  },
  {
    slug: 'wishwash',
    name: 'WishWash',
    tagline: '세탁 라벨 인식 앱',
    period: { start: '2023.01', end: '2023.07' },
    contributions: [
      '세탁 기호를 인식하는 YOLOv8 모델을 학습했습니다.',
      'Android CameraX와 ONNX Runtime으로 온디바이스 추론을 연결하고 NMS 후처리를 구현했습니다.',
      'Naver 지도·검색 API로 주변 세탁소 검색을 구현했습니다.',
    ],
    stack: ['Java', 'Kotlin', 'Android', 'Python', 'YOLOv8', 'ONNX Runtime'],
    links: {
      notion: `${NOTION}/8b3cbeb1bea14f63996d0ac87259a0a4`,
      repo: { url: 'https://github.com/hankj1234/wishwash', label: 'GitHub (팀 저장소)' },
    },
  },
];
