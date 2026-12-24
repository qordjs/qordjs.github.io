# 백언 포트폴리오 사이트

Next.js App Router 정적 export(`output: 'export'`)로 만들고 GitHub Pages(`qordjs.github.io`)에 배포한다.

## 검증

- `node scripts/verify.mjs`: build → lint → test 순서로 실행한다. Stop hook도 같은 스크립트를 쓴다.
- CI는 `npm run format:check`도 실행한다. 커밋 전에 `npm run format`으로 맞춘다.
- UI를 바꾸면 375px과 1440px에서 화면을 확인한다.

## 제약

- 서버 기능(API 라우트, 서버 액션, 런타임 데이터 요청)을 쓰지 않는다.
- 의존성을 추가하기 전에 이유를 설명하고 확인받는다.
- TypeScript는 6.0.x, ESLint는 9.x로 고정한다. `eslint-config-next`의 플러그인이 상위 버전을 지원하지 않는다.

## 콘텐츠

- 문구와 데이터는 `content/*.ts`에만 둔다. 외부 링크는 `ExternalLink` 컴포넌트로 만든다.
- 원본(노션, 브리프)에 없는 사실, 숫자, 성과를 쓰지 않는다. 팀 프로젝트는 개인 담당과 팀 결과를 구분한다.
- 회사 코드, 테이블명, 내부 시스템 이름, 고객사 실명을 넣지 않는다.
- 공개 연락처는 이메일과 GitHub뿐이다. 전화번호, 생년월일, 거주지를 넣지 않는다.
- 문체는 "~했습니다"체를 쓰고 과장된 표현을 피한다.
