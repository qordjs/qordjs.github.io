import type { Project, ProjectImage } from './types';

const desktop = (file: string, alt: string): ProjectImage => ({
  src: `/projects/picture-portal/${file}.webp`,
  width: 1440,
  height: 1000,
  alt,
});

const homeScreen = desktop('01', 'Picture Portal 데스크톱 홈 화면');

export const picturePortal: Project = {
  slug: 'picture-portal',
  name: 'Picture Portal',
  tagline: '통합 이미지 처리 플랫폼',
  period: { start: '2025.12', end: '2026.07' },
  card: 'Bucket4j와 Caffeine으로 IP별 API 호출을 제한하고, 외부 OCR이 실패하면 PaddleOCR로 전환하는 대체 처리를 구현했습니다.',
  stack: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'FastAPI', 'Python'],
  thumbnail: homeScreen,
  summary:
    '이미지 포맷 변환·압축·크기 조절·배경 제거·업스케일·OCR 등 다양한 이미지 처리 기능을 한곳에서 제공하는 웹 플랫폼입니다. Spring Boot와 Python FastAPI를 연동했으며, 개인 기여는 IP별 API 호출 제한·OCR 대체 처리·한·영 전환 기능을 중심으로 정리했습니다.',
  meta: [
    {
      label: '유형',
      value: '팀 프로젝트 · 실제 웹 서비스 배포/운영 · 3개 독립 저장소(front/back/AI API)',
    },
    { label: '서비스', value: 'pictureportal.site', href: 'https://pictureportal.site/' },
    {
      label: '개인 담당',
      value:
        'API 로깅·IP별 호출 제한(Bucket4j·Caffeine), OCR 통합·후처리, 한·영 전환 토글 및 다국어 UI, 번역 서비스, 공통 오류 처리, AI 프롬프트 모듈화 및 일부 화면 상태 관리',
    },
    {
      label: '기술',
      value:
        'Next.js, React, TypeScript, MUI, Axios, Spring Boot, MyBatis, MariaDB, FastAPI, Python, Bucket4j, Caffeine, Google Cloud Vision, PaddleOCR',
    },
    {
      label: 'AI 활용',
      value: 'Codex를 개발 보조 도구로 활용 (Python 로직 중심)',
    },
  ],
  sections: [
    {
      title: '프로젝트 개요',
      blocks: [
        {
          type: 'text',
          text: '현재 배포 서비스는 이미지 포맷 변환·압축·리사이즈·배경 제거·업스케일·OCR을 중심으로 제공합니다. AI 이미지 생성 기능은 구현을 마쳤으며, 현재 배포 범위에서는 제외했습니다.',
        },
        {
          type: 'figure',
          images: [homeScreen],
          caption: '이미지 변환·OCR·업스케일 등 주요 기능에 진입하는 서비스 홈 (팀 전체 결과물)',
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
              label: 'API 공통 처리',
              text: 'API 로깅, Bucket4j 기반 IP별 호출 제한, Spring MVC 인터셉터 등록',
            },
            {
              label: '캐시 정책',
              text: 'IP별 버킷 저장소를 `ConcurrentHashMap`에서 Caffeine으로 전환하고 수명·최대 크기 정책 적용',
            },
            {
              label: 'OCR 처리',
              text: 'Google Cloud Vision 연동, 실패 시 Python PaddleOCR 경로 사용, 좌표 기반 줄/읽기 순서 정렬, 파일별 OCR 처리',
            },
            {
              label: 'AI 연계',
              text: '`TranslationService` 추가, AI 이미지 생성용 프롬프트 스타일·요청 스키마·조립 로직 모듈화 (이미지 생성 기능은 현재 배포에서 제외)',
            },
            {
              label: '다국어 UI',
              text: '한·영 전환 토글 구현 및 다국어 사전 확장으로 사용자가 화면 표시 언어를 변경할 수 있도록 구성',
            },
            {
              label: '프런트엔드 공통화',
              text: 'Axios의 Blob 오류 응답·HTTP 상태별 사용자 안내, 이미지 미리보기 URL 정리',
            },
            { label: '유지보수', text: '파일 확장자 처리 공통 유틸리티 추출' },
          ],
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
              title: 'IP별 API 호출 제한과 버킷 저장소 수명 관리',
              points: [
                {
                  label: '상황',
                  text: '요청마다 IP별 호출 제한 상태가 생성되면 사용하지 않는 버킷이 메모리에 누적될 수 있습니다.',
                },
                {
                  label: '구현',
                  text: '`/api/**`에 Bucket4j 버킷을 적용하고, 초과 요청에 HTTP 429·JSON 메시지를 반환했습니다. 기존 `ConcurrentHashMap` 저장소를 Caffeine으로 바꿔 최대 10,000개 / 마지막 접근 후 1분 만료 정책을 두었습니다. 프런트엔드 Axios에서 429와 파일 다운로드 Blob 오류도 처리했습니다.',
                },
                {
                  label: '확장 고려',
                  text: '현재는 인스턴스 단위로 제한합니다. 서버를 여러 대로 늘리면 Redis 등 공유 저장소 기반 버킷 관리로 확장할 수 있습니다.',
                },
              ],
            },
            {
              title: '외부 OCR 오류에 대비한 Fallback 파이프라인',
              points: [
                {
                  label: '상황',
                  text: '외부 OCR 서비스 실패가 사용자 이미지 텍스트 추출 기능 전체의 실패로 이어지지 않도록 대체 경로가 필요했습니다.',
                },
                {
                  label: '구현',
                  text: 'Java 서비스에서 Google Cloud Vision을 우선 호출하고 예외 발생 시 FastAPI 기반 PaddleOCR로 전환하도록 구성했습니다. PaddleOCR 결과에서는 글자 박스의 Y 중심과 높이를 이용해 같은 줄을 묶고 X 좌표 기준으로 읽기 순서를 정렬했습니다. 파일별 OCR 요청과 오류 처리를 프런트엔드까지 연결했습니다.',
                },
                {
                  label: '개선 포인트',
                  text: '현재는 예외 발생을 기준으로 전환합니다. Google Vision이 오류 없이 빈 결과를 반환하는 경우도 대체 경로로 넘기도록 조건을 보강할 수 있습니다.',
                },
              ],
            },
            {
              title: 'Java–Python AI 처리 연동과 프롬프트 구성 책임 분리',
              points: [
                {
                  label: '상황',
                  text: '한국어 사용자의 요청을 Python 이미지 생성 처리에 연결하고, 스타일 정책과 응답 스키마를 유지보수 가능하게 관리해야 했습니다.',
                },
                {
                  label: '구현',
                  text: 'Java `TranslationService`를 추가하고, Python에서 스타일 설정·Pydantic 스키마·프롬프트 조립기를 분리했습니다. LLM 응답을 파싱·검증하고 실패 시 대체 프롬프트 응답을 구성하도록 했습니다.',
                },
                {
                  label: '배포 범위',
                  text: 'AI 이미지 생성 기능은 구현을 마쳤으며, 현재 배포 범위에서는 제외했습니다.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: '처리 구조',
      blocks: [
        {
          type: 'flow',
          steps: [
            { title: '브라우저', text: 'Next.js' },
            { title: '요청 공통화', text: '공통 Axios / API 라우팅' },
            { title: 'Spring MVC', text: '요청 로깅·호출 제한·이미지 처리 API' },
            { title: '처리', text: 'Java 이미지 처리 또는 FastAPI, 외부 OCR·번역 서비스' },
          ],
        },
        {
          type: 'list',
          items: [
            { text: 'Spring Boot는 요청 제어와 이미지 처리, Python API 호출을 담당합니다.' },
            { text: 'FastAPI는 OCR·이미지 처리 및 AI 추론 관련 기능을 담당합니다.' },
            { text: 'MyBatis·MariaDB는 API 접근 로그 저장에 사용합니다.' },
            { text: '프런트엔드·백엔드·AI API를 독립 저장소로 나눠 역할별로 관리했습니다.' },
          ],
        },
      ],
    },
    {
      title: '주요 화면',
      blocks: [
        {
          type: 'text',
          text: '화면은 팀 전체 결과물이며, 각 화면에서 내가 구현한 부분을 함께 적었습니다.',
        },
        { type: 'heading', text: 'OCR' },
        {
          type: 'figure',
          images: [desktop('02', '이미지를 올려 글자를 추출하는 OCR 화면')],
          caption:
            '내가 구현한 Google Cloud Vision 우선 호출 → 실패 시 PaddleOCR 전환 → 좌표 기반 결과 정렬 → 파일별 처리 흐름이 연결되는 화면입니다.',
        },
        { type: 'heading', text: '이미지 크기 조절' },
        {
          type: 'figure',
          images: [desktop('03', '이미지 크기 조절 화면')],
          caption:
            '팀 전체 기능이며, 개인적으로는 미리보기 URL 상태 관리와 정리 로직을 개선했습니다.',
        },
        { type: 'heading', text: '모바일 레이아웃' },
        {
          type: 'figure',
          images: [
            {
              src: '/projects/picture-portal/04.webp',
              width: 390,
              height: 844,
              alt: 'Picture Portal 모바일 홈 화면',
            },
          ],
          caption: '팀에서 함께 구성한 반응형 레이아웃입니다.',
        },
      ],
    },
    {
      title: '성과와 개선 방향',
      blocks: [
        {
          type: 'text',
          text: 'Picture Portal을 팀과 함께 외부 접속 가능한 웹 서비스로 배포·운영했습니다. 개인적으로는 공통 API 로깅·호출 제한과 캐시 만료 관리, 외부 OCR 대체 처리 경로, OCR 결과 재정렬, 한·영 전환 토글 및 다국어 UI, 프런트엔드 오류 처리, AI 이미지 생성용 프롬프트 모듈화를 구현했습니다.',
        },
        {
          type: 'text',
          text: 'API 호출 제한을 여러 서버에 일관되게 적용할 방안, 외부 API 타임아웃·재시도 정책, OCR 빈 결과 처리, 파일 업로드 검증, 요청·응답 오류 형식 통일, 자동 테스트 보강을 검토할 수 있습니다.',
        },
      ],
    },
  ],
};
