import type { Project, ProjectImage } from './types';

const screen = (file: string, alt: string): ProjectImage => ({
  src: `/projects/travelload/${file}.webp`,
  width: 700,
  height: 1510,
  alt,
});

const placeScreen = screen('01', '출발지와 목적지를 입력하고 지도로 확인하는 장소 설정 화면');

export const travelload: Project = {
  slug: 'travelload',
  name: 'TravelLoad',
  tagline: '관광 경로 기반 추천 서비스',
  period: { start: '2026.08.28', end: '2026.09.28' },
  card: '장소 자동완성 검색과 경유지 편집, 지도 미리보기를 구현하고, 오래된 응답이 최신 검색 결과를 덮어쓰지 않도록 처리했습니다.',
  stack: ['Next.js', 'React', 'TypeScript', 'Spring Boot', 'MyBatis', 'MariaDB'],
  thumbnail: placeScreen,
  summary:
    '도로 경로를 이동거리 기준으로 나누고, 구간별 인기 관광지와 목적지 주변 장소를 추천해 여행 코스를 구성하는 서비스입니다. 한국관광 데이터랩 활용 경진대회 팀 프로젝트로 진행했습니다.',
  meta: [
    { label: '유형', value: '3인 팀 프로젝트 · 2026 한국관광 데이터랩 활용 경진대회' },
    {
      label: '개인 담당',
      value:
        '프런트엔드: 장소·경유지 입력 흐름, 장소 자동완성 검색, 지도 미리보기, 여행 조건 상태 관리, 최초 진입 화면 구성',
    },
    {
      label: '기술',
      value:
        'Next.js (Pages Router), React, TypeScript, CSS Modules, Spring Boot, MyBatis, MariaDB, Kakao Maps/Local/Mobility API, TourAPI',
    },
  ],
  sections: [
    {
      title: '프로젝트 개요',
      blocks: [
        {
          type: 'text',
          text: '사용자가 출발지·목적지·경유지와 이동 조건을 입력하면 도로 경로를 분석하고, 거리 기반 기준점 주변의 관광지와 목적지 테마 추천을 제공하는 5단계 여행 계획 플로우입니다. 이동 수단은 자동차 경로를 기준으로 구현했습니다.',
        },
      ],
    },
    {
      title: '내가 구현한 부분',
      blocks: [
        {
          type: 'list',
          items: [
            {
              label: '장소 설정 UI',
              text: '출발지·도착지 검색, 경유지 추가·삭제·순서 변경과 최대 5개 입력 제약 처리',
            },
            {
              label: '검색 응답 제어',
              text: 'Kakao 장소 검색에 250ms 디바운스를 적용하고 요청 순번을 통해 오래된 비동기 응답이 최신 검색 결과를 덮어쓰지 않게 처리',
            },
            {
              label: '지도 연동',
              text: 'Kakao Maps SDK 로딩, 검색 장소·좌표를 지도에서 미리보기로 표시',
            },
            {
              label: '상태 관리',
              text: 'React Context를 중심으로 다단계 입력 상태를 공유하고 `sessionStorage`로 화면 간 여행 조건 유지',
            },
            {
              label: '저장값 복원',
              text: '저장된 값 중 형식과 좌표가 올바른 장소만 복원하고, 읽을 수 없는 값은 지운 뒤 기본값으로 시작하도록 처리',
            },
            {
              label: '공통 레이아웃',
              text: '상단바, 단계 진행률, 하단 버튼을 묶은 여행 계획 공통 레이아웃 작성',
            },
            {
              label: '카카오맵 로딩 정리',
              text: '여러 화면에 중복된 SDK 주소를 하나로 모으고 스크립트 초기화 시점을 통일',
            },
            {
              label: '화면 진입 흐름',
              text: '초기 여행 계획 입력 화면으로 진입하도록 라우팅 연결',
            },
          ],
        },
        {
          type: 'note',
          text: '프런트엔드를 담당했습니다. Spring 추천 조회 API, 경로 기준점 생성, 코스 빌더는 팀 성과로 분리해 표시했습니다.',
        },
      ],
    },
    {
      title: '기술적 구현',
      blocks: [
        {
          type: 'challenges',
          items: [
            {
              title: '검색 디바운스 및 비동기 응답 경쟁 제어',
              points: [
                {
                  label: '상황',
                  text: '사용자가 장소명을 빠르게 수정하면 이전 키워드의 검색 응답이 나중에 도착해 최신 결과를 덮어쓸 수 있습니다.',
                },
                {
                  label: '구현',
                  text: '250ms 입력 디바운스와 요청 순번 비교를 결합했습니다. 검색 결과를 초기화할 때도 순번을 갱신하며, 최신 요청이 아닌 결과는 상태에 반영하지 않습니다.',
                },
                {
                  label: '기술적 의미',
                  text: '네트워크 응답 순서와 사용자 입력 순서가 다를 수 있다는 점을 고려한 UI 상태 일관성 처리입니다. 이후에는 AbortController로 이전 요청 자체를 취소해 불필요한 호출까지 줄이는 방향으로 개선할 수 있습니다.',
                },
              ],
            },
            {
              title: '다단계 여행 계획의 상태 유지',
              points: [
                {
                  label: '상황',
                  text: '장소·이동수단·범위·카테고리를 여러 단계에서 입력하고, 이전 단계로 돌아가더라도 설정이 보존되어야 합니다.',
                },
                {
                  label: '구현',
                  text: 'React Context·Hooks·`sessionStorage`로 입력값을 관리하고, 세션에서 복원하기 전 기본 상태가 저장되어 기존 값이 덮어써지는 상황을 방지했습니다. 이후 팀 작업에서 카테고리·범위 상태 검증이 확장되었습니다.',
                },
                {
                  label: '기술적 의미',
                  text: '화면 분리 시 상태 소유권과 초기화·복원 시점을 고려했습니다.',
                },
              ],
            },
            {
              title: '지도 검색과 사용자 입력 연결',
              points: [
                {
                  text: 'Kakao Maps SDK 로딩과 장소 검색 데이터를 연결해 선택한 위치의 좌표와 지도 표시를 일치시키고, 경유지 입력·순서 변경 흐름에서 선택값이 유지되도록 구성했습니다.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: '서비스 흐름 · 팀 전체 구현',
      blocks: [
        {
          type: 'flow',
          steps: [
            { title: '조건 입력', text: '출발지·목적지·경유지, 이동수단·탐색 범위·카테고리 지정' },
            {
              title: '경로 분석',
              text: 'Kakao Mobility 길찾기로 도로 경로 조회 및 거리 기준 추천 지점 생성',
            },
            {
              title: '관광지 탐색',
              text: 'DB 검색량 순위를 기반으로 지점 인근 관광지 탐색, 장소·좌표·거리 검증',
            },
            { title: '코스 구성', text: 'TourAPI 이미지·상세정보를 결합하고 사용자가 코스에 추가' },
            { title: '경로 확정', text: '최종 경로·예상 일정 확인 및 Kakao Map 연결' },
          ],
        },
        { type: 'heading', text: '팀 결과보고서 기준 성과' },
        {
          type: 'stats',
          items: [
            {
              value: '15,886행',
              label: '전국 17개 시·도, 카테고리 2종 데이터를 MariaDB에 적재',
            },
            {
              value: '113.1km',
              label: '대구역 → 부산역 테스트에서 40km·80km 자동 기준점 생성',
            },
            {
              value: '142km · 2시간 56분',
              label: '산출 경로. Kakao Map 길찾기 141.4km·2시간 52분과 비교 (단일 시나리오)',
            },
          ],
        },
        { type: 'note', text: '수치 출처: 2026.09.29 팀 결과보고서' },
      ],
    },
    {
      title: '주요 화면',
      blocks: [
        { type: 'heading', text: '조건 입력' },
        {
          type: 'figure',
          images: [
            placeScreen,
            screen('02', '자가용을 선택한 이동수단 화면'),
            screen('03', '경로 주변 탐색 범위를 고르는 화면'),
            screen('04', '관심 카테고리를 여러 개 고르는 화면'),
            screen('05', '입력한 여행 조건을 확인하는 화면'),
            screen('06', '여행 코스를 생성하는 처리 화면'),
          ],
          caption:
            '장소 설정 → 이동수단 → 탐색 범위 → 카테고리 → 조건 확인 → 생성 처리. 장소 검색·경유지 입력·지도·입력 상태는 개인 기여입니다.',
        },
        { type: 'heading', text: '추천 결과' },
        {
          type: 'figure',
          images: [
            screen('07', '경로 지도와 거리 지점이 표시된 코스 빌더 화면'),
            screen('08', '구간별 추천 장소를 코스에 추가하는 화면'),
            screen('09', '도착지 주변 인기 관광지 화면'),
            screen('10', '최종 경로와 상세 일정 화면'),
          ],
          caption:
            '코스 빌더 → 구간별 추천 → 목적지 주변 → 최종 코스. 추천 엔진·코스 생성은 팀 전체 결과입니다.',
        },
        { type: 'heading', text: '경로 검증' },
        {
          type: 'figure',
          images: [
            {
              src: '/projects/travelload/11.webp',
              width: 1600,
              height: 870,
              alt: '같은 경유지로 조회한 Kakao Map 길찾기 결과 화면',
            },
          ],
          caption: 'TravelLoad 산출 경로와 Kakao Map 길찾기 비교 (2026.09.29 결과보고서 검증 자료)',
        },
      ],
    },
    {
      title: '성과와 개선 방향',
      blocks: [
        {
          type: 'text',
          text: '관광지 추천 MVP의 5단계 사용자 흐름을 완성했고, 개인적으로는 위치 검색·지도 연동·검색 경쟁 제어·입력 상태 관리 기능을 구현했습니다.',
        },
        {
          type: 'text',
          text: '오래된 API 요청 취소 및 호출 예산, 사용자 입력 검증, 서버 조회 결과의 안정적인 정렬·페이지네이션, 최종 경유지 반영 여부를 보완할 수 있습니다. 확장 방향으로는 방문 순서 최적화와 사용자 선호 기반 추천을 생각해볼 수 있습니다.',
        },
      ],
    },
  ],
};
