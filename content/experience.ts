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
      details: [
        {
          label: '대용량 적재',
          text: 'Db2에서 받은 대용량 CSV를 스트리밍으로 읽어 50,000건 단위 JDBC Batch로 적재했습니다.',
        },
        {
          label: '적재 방식 분기',
          text: '초기화 대상이거나 PK가 없는 테이블은 직접 INSERT하고, 그 외에는 임시 테이블(GTT)을 거쳐 PK 기준으로 MERGE했습니다. 나뉘어 있던 두 경로는 구분자로 분기하는 하나의 경로로 통합했습니다.',
        },
        {
          label: '동적 SQL',
          text: '컬럼 매핑·변환식·기본값·필터 조건을 담은 메타데이터로 이행 SQL을 생성했습니다. 원본 하나를 여러 테이블로 나누는 이행은 프로시저로 처리했습니다.',
        },
        {
          label: '작업 제어',
          text: '`FOR UPDATE SKIP LOCKED`로 작업을 선점하고, 상태에 따라 후속 Job을 실행했습니다. 성공·실패 파일을 분류하고 처리 건수와 오류 로그를 관리했습니다.',
        },
        {
          label: '최초·후속 이행 구분',
          text: '단계별 완료 구분자를 갱신해 최초 이행(TRUNCATE)과 후속 이행(MERGE/UPDATE, DELETE/INSERT)을 구분했습니다.',
        },
        {
          label: '배포 환경 개선',
          text: '환경 파일을 외부화해 개발·운영 환경에 동일한 WAR를 배포할 수 있도록 개선했습니다.',
        },
      ],
    },
    {
      title: '차세대 ERP 공통 기능',
      period: { start: '2025.10', end: '2026.02' },
      summary:
        '초기 프레임워크 구축에 참여했고, 계정·권한·프로그램·공통코드 관리의 화면, 백엔드, SQL을 개발했습니다. 사내 카카오톡 메시지 전송과 보고서 비동기 이메일 발송(Crownix Report·SMTP·@Async)도 구현했습니다.',
    },
    {
      title: 'TMS',
      period: { start: '2025.04', end: '2025.08' },
      summary: '배송 오더 생성 기능을 개발했습니다.',
    },
    {
      title: '고객사 파트너 플랫폼',
      period: { start: '2024.08', end: '2024.10' },
      summary:
        '임직원 주식보상 데이터를 계산·조회하고 차트로 보여주는 화면을 Vue.js와 Spring Boot로 개발했습니다.',
    },
    {
      title: 'B2B/B2C WMS 기능 개선',
      note: '유지보수 · 요청별 수행',
      summary:
        '우체국 배송 API의 XML 응답을 파싱해 배송 데이터를 제공하는 연계 API와 반품출고·반출 기능, 대용량 엑셀 요청·다운로드 화면을 개발했습니다. PDA 화면은 Nexacro에서 Vue로, Spring에서 Spring Boot로 전환했습니다.',
    },
  ],
};
