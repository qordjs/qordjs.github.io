import type { Career } from './types';

export const career: Career = {
  company: 'SCMK(주)',
  role: '웹 개발자',
  period: { start: '2024.05' },
  items: [
    {
      title: '차세대 ERP 데이터 이행',
      period: { start: '2026.05' },
      summary:
        '전자정부 배치(Spring Batch 기반)와 Quartz로 Db2에서 Oracle로 약 1,400개 테이블(단일 테이블 최대 수천만 건)을 옮기는 이행 배치를 개발하고 운영하고 있습니다.',
    },
    {
      title: '차세대 ERP 공통 기능',
      period: { start: '2025.10', end: '2026.02' },
      summary:
        '계정·권한·프로그램·공통코드 관리의 화면, 백엔드, SQL을 개발했습니다. 사내 카카오톡 메시지 전송과 보고서 비동기 이메일 발송(Crownix Report·SMTP·@Async)도 구현했습니다.',
    },
    {
      title: 'TMS',
      period: { start: '2025.04', end: '2025.08' },
      summary: '배송 오더 생성 기능을 개발했습니다.',
    },
    {
      title: '고객사 파트너 플랫폼',
      period: { start: '2024.08', end: '2024.10' },
      summary: 'Vue.js와 Spring Boot로 데이터 계산·조회·차트 화면을 개발했습니다.',
    },
    {
      title: 'B2B/B2C WMS 기능 개선',
      summary:
        '우체국 배송 API 연동, 반품출고·반출 기능, 대용량 엑셀 요청·다운로드 화면을 개발했습니다. PDA 화면은 Nexacro에서 Vue로, Spring에서 Spring Boot로 전환했습니다.',
    },
  ],
};
