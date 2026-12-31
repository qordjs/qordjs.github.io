import type { Link, Project, ProjectImage } from './types';

const REPO = 'https://github.com/qordjs/Dhere-boot-fork';
const SRC = `${REPO}/blob/main/Dhere-boot/src/main`;

const source = (path: string): Link => ({
  label: path.slice(path.lastIndexOf('/') + 1),
  href: `${SRC}/${path}`,
});

const image = (file: string, width: number, height: number, alt: string): ProjectImage => ({
  src: `/projects/dhere/${file}.webp`,
  width,
  height,
  alt,
});

const cover = image('01', 1600, 802, 'Dhere 최종 발표 자료 표지');
const listScreen = image('05', 880, 494, '직무 카테고리와 데스크 셋업 게시글 목록 화면');

export const dhere: Project = {
  slug: 'dhere',
  name: 'Dhere',
  tagline: '데스크 셋업·데스크테리어 공유 커뮤니티',
  period: { start: '2023.12.17', end: '2024.01.12' },
  card: 'DB 설계와 회원 기능, 게시글 등록·수정·삭제를 맡았고, 사진 위 제품 마커를 백분율 좌표로 저장하도록 구현했습니다.',
  stack: ['Java', 'Spring Boot', 'JSP', 'MyBatis', 'MySQL', 'jQuery', 'AWS RDS'],
  thumbnail: cover,
  summary:
    '사용자가 자신의 데스크 셋업과 데스크테리어를 이미지 및 제품 정보와 함께 공유하고, 직무별 게시물·태그 검색과 팔로우·스크랩 등 커뮤니티 기능으로 다른 사용자의 작업 환경을 탐색할 수 있도록 기획했습니다.',
  meta: [
    { label: '유형', value: '팀 프로젝트' },
    {
      label: '개인 담당',
      value: 'DB 설계/관리, 회원 기능, 게시글 등록·수정·삭제, 로그인 확인 인터셉터',
    },
    {
      label: '기술',
      value: 'Java, Spring Boot, JSP, MyBatis, MySQL, JavaScript, jQuery, Ajax, AWS RDS',
    },
    { label: '소스 코드', value: 'github.com/qordjs/Dhere-boot-fork', href: REPO },
  ],
  sections: [
    {
      title: '프로젝트 개요',
      blocks: [
        {
          type: 'figure',
          images: [cover],
          caption: '최종 발표 자료 표지',
        },
        { type: 'heading', text: '기획 의도' },
        {
          type: 'text',
          text: '코로나 이후 재택근무가 늘면서 각자 개성 있는 데스크 셋업을 갖추는 사람이 많아졌습니다. 이런 셋업을 직무별로 공유하고 참고할 수 있는 플랫폼을 목표로 기획했습니다.',
        },
        { type: 'heading', text: '제공 기능' },
        {
          type: 'list',
          items: [
            {
              label: '직무별 셋업 공유',
              text: '회원이 자신의 데스크 환경과 사용 중인 제품·프로그램을 공유하고, 같은 직무의 다른 사용자가 어떤 환경에서 일하는지 검색할 수 있습니다. 회원 간 팔로우로 커뮤니티 기능도 제공합니다.',
            },
            {
              label: '스크랩·태그',
              text: '마음에 드는 게시물을 스크랩해 모아보고, 태그별로 게시글을 조회할 수 있습니다.',
            },
            {
              label: '제품 마커',
              text: '업로드한 사진 속 제품에 마커를 찍어 해당 제품의 정보와 구매처를 바로 확인할 수 있습니다.',
            },
          ],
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
              label: '데이터 설계 및 관리',
              text: '회원·게시글·이미지·제품·마커 등 데이터의 관계를 고려한 DB 설계 및 AWS RDS 관리',
            },
            {
              label: '회원 기능',
              text: '회원가입/로그인, 아이디·비밀번호 찾기 및 SMS 인증 연계',
            },
            {
              label: '게시글 CRUD',
              text: '게시글 작성·수정·삭제 및 관련 이미지·마커 데이터 처리',
            },
            {
              label: '동적 화면 처리',
              text: 'JavaScript/jQuery 기반 해시태그·제품 검색·이미지 마커 입력 UI 구현',
            },
            { label: '접근 흐름', text: '세션 로그인 여부를 확인하는 Spring MVC 인터셉터 구현' },
          ],
        },
        {
          type: 'note',
          text: '아래 화면에는 팀 전체 기능이 함께 포함되어 있으며, 개인 담당은 위 항목입니다.',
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
              title: '이미지 위 마커 위치와 제품 데이터 연결',
              points: [
                {
                  label: '요구사항',
                  text: '사용자가 데스크 사진에서 제품 위치를 지정하고, 해당 위치에 제품 정보를 연결해 저장·조회하도록 구현해야 했습니다.',
                },
              ],
              steps: [
                '이미지 클릭 좌표를 컨테이너 크기 기준 백분율 좌표(x%, y%)로 계산하여 마커의 상대 위치를 표현',
                'jQuery로 마커·검색 입력 UI를 동적으로 생성하고, 선택한 제품 번호와 위치를 마커 객체에 담음',
                '폼 제출 시 마커 배열을 JSON으로 직렬화하고, Spring 컨트롤러에서 Jackson `ObjectMapper`로 역직렬화',
                '게시글 번호·이미지 번호·제품 번호·좌표를 연계하여 MyBatis 기반 DB 저장 및 상세 화면 조회',
              ],
              links: [
                source('resources/static/resources/js/postWrite.js'),
                source('java/com/springbootstudy/dhere/controller/StoryController.java'),
                source('resources/mappers/StoryMapper.xml'),
              ],
            },
            {
              title: '게시글·태그·이미지·마커의 연관 데이터 저장',
              points: [
                {
                  label: '요구사항',
                  text: '게시글 등록 과정에서 여러 엔터티를 순서대로 저장하고 생성된 식별자를 후속 데이터에 연결해야 했습니다.',
                },
              ],
              steps: [
                '게시글 등록 후 생성된 `storyNo`를 태그 관계와 이미지·마커 저장에 활용',
                '`tag`와 `tag_post`를 분리하고, 이미지 등록 시 생성된 `imageNo`를 마커 레코드에 연결',
                'MyBatis 매퍼의 `selectKey` 및 `useGeneratedKeys`를 활용한 생성 키 처리',
              ],
              links: [
                source('java/com/springbootstudy/dhere/controller/StoryController.java'),
                source('resources/mappers/StoryMapper.xml'),
              ],
            },
            {
              title: '세션 기반 로그인 확인 및 회원 기능',
              points: [],
              steps: [
                '로그인 시 회원 정보를 세션에 저장하고, 로그아웃 시 세션을 무효화',
                '`LoginCheckInterceptor`와 `WebConfig`로 특정 요청의 로그인 여부 확인 및 예외 경로 설정',
                '회원가입·중복 확인·비밀번호 찾기 등 회원 관련 기능 구성. Spring Security 설정에 `BCryptPasswordEncoder` 등록',
              ],
              links: [
                source('java/com/springbootstudy/dhere/controller/MemberController.java'),
                source('java/com/springbootstudy/dhere/interceptor/LoginCheckInterceptor.java'),
                source('java/com/springbootstudy/dhere/configuration/SpringSecurityConfig.java'),
              ],
            },
          ],
        },
      ],
    },
    {
      title: '데이터 설계',
      blocks: [
        {
          type: 'figure',
          images: [image('02', 978, 450, 'Dhere 데이터베이스 ERD')],
          caption: '회원·게시글·태그·이미지·제품·마커 테이블의 관계를 정리한 ERD입니다.',
        },
      ],
    },
    {
      title: '주요 화면',
      blocks: [
        { type: 'heading', text: '회원가입' },
        {
          type: 'figure',
          images: [image('04', 696, 590, '회원가입 입력 화면')],
          caption:
            '이메일 형식 검사, Ajax 기반 이메일·닉네임 중복 확인, 우편번호 API, CoolSMS 휴대폰 인증을 구현했습니다.',
        },
        { type: 'heading', text: '게시글 목록' },
        { type: 'figure', images: [listScreen] },
        {
          type: 'list',
          items: [
            {
              text: '직무 카테고리를 캐러셀로 표시하고, 선택한 직무의 게시글을 Ajax로 조회해 출력합니다.',
            },
            { text: '태그 검색과 최신순·인기순 정렬을 지원합니다.' },
          ],
        },
        { type: 'heading', text: '게시글 작성' },
        {
          type: 'figure',
          images: [image('06', 456, 192, '태그를 입력하고 추가하는 화면')],
          caption:
            '입력한 키워드로 태그 박스를 동적으로 생성하는 태그 입력을 JavaScript·jQuery로 구현했습니다.',
        },
        {
          type: 'figure',
          images: [image('07', 882, 476, '사진 위에 제품 마커를 찍고 제품을 검색하는 화면')],
        },
        {
          type: 'list',
          items: [
            {
              label: '제품 마커',
              text: '마커 추가 버튼의 상태값으로 마커 입력 모드를 전환합니다.',
            },
            { label: '폼 동적 생성', text: '마커 위치에 따라 입력 폼을 생성합니다.' },
            {
              label: '제품 검색',
              text: '제품이 아직 선택되지 않았으면 검색 목록을 보여줍니다.',
            },
            { label: '실시간 조회', text: '키 입력마다 DB의 제품 목록과 대조합니다.' },
            {
              label: '제품 선택·저장',
              text: '선택한 제품 ID를 마커 좌표(x, y)와 함께 저장합니다.',
            },
            {
              label: 'JSON 전송',
              text: '폼 제출 시 마커 배열을 JSON으로 직렬화해 전송합니다.',
            },
          ],
        },
        {
          type: 'figure',
          images: [image('08', 690, 432, '질문에 답하는 형식의 작성 폼 하단')],
          caption: '작성 폼 하단에서는 추가 내용을 질문 형식으로 입력받습니다.',
        },
        { type: 'heading', text: '게시글 상세' },
        {
          type: 'figure',
          images: [image('09', 978, 552, '마커와 제품 정보가 표시된 게시글 상세 화면')],
        },
        {
          type: 'list',
          items: [
            { text: '사진 위 마커 위치와 제품 정보를 확인할 수 있습니다.' },
            { text: '사진에 등록된 제품 목록을 함께 보여줍니다.' },
            { text: '작성자 팔로우와 게시글 스크랩을 지원합니다.' },
            { text: '댓글, 좋아요, 조회수 기능이 있습니다.' },
          ],
        },
        { type: 'heading', text: '게시글 수정' },
        {
          type: 'figure',
          images: [image('10', 940, 578, '기존 게시글과 마커를 불러온 수정 화면')],
        },
        {
          type: 'list',
          items: [
            { text: '기존 게시글 정보를 불러와 폼에 채웁니다.' },
            { text: '마커 정보는 Ajax로 조회해 배열 객체에 담은 뒤 수정합니다.' },
            { text: '이미지 목록도 Ajax로 조회합니다.' },
          ],
        },
        { type: 'heading', text: '아이디 · 비밀번호 찾기' },
        {
          type: 'figure',
          images: [image('11', 1096, 406, '아이디와 비밀번호 찾기 화면')],
        },
        {
          type: 'list',
          items: [
            {
              text: 'Ajax로 이름·휴대폰 번호를 보내 회원 여부를 확인하고, CoolSMS로 인증번호를 보냅니다.',
            },
            { text: '인증번호가 일치하면 아이디와 비밀번호 안내를 제공합니다.' },
          ],
        },
        { type: 'heading', text: '제품 상세' },
        {
          type: 'figure',
          images: [image('12', 894, 634, '제품 사양과 구매 링크가 있는 제품 상세 화면')],
          caption: '제품 사양과 최저가 기준 구매 링크를 보여줍니다.',
        },
        { type: 'heading', text: '공지사항' },
        {
          type: 'figure',
          images: [image('16', 902, 658, '관리자 계정으로 본 공지사항 화면')],
        },
        {
          type: 'list',
          items: [
            { text: '관리자 계정 화면이며, 공지사항은 관리자만 작성할 수 있습니다.' },
            { text: '일반 회원에게는 작성·수정·삭제 버튼이 표시되지 않습니다.' },
            { text: 'Ajax로 화면 전환 없이 공지를 조회합니다.' },
          ],
        },
        { type: 'heading', text: '마이페이지 · 문의' },
        {
          type: 'list',
          items: [
            { text: '회원 정보 확인·수정과 문의 기능을 제공합니다.' },
            { text: '내 게시물·스크랩·팔로우 목록을 Ajax로 화면 전환 없이 조회합니다.' },
            { text: '회원은 본인 문의 목록과 답변 여부를 확인할 수 있습니다.' },
            { text: '관리자는 전체 문의를 조회하고 답변합니다.' },
          ],
        },
      ],
    },
    {
      title: '결과 및 회고',
      blocks: [
        {
          type: 'list',
          items: [
            {
              text: '데스크 셋업 게시글의 등록·수정·삭제와 이미지·태그·제품 마커 데이터의 연결 흐름 구현',
            },
            {
              text: '회원가입/로그인·찾기 기능, 동적 폼, Ajax 기반 화면 조회 등 담당 영역 완성',
            },
            {
              text: '10개 이상의 테이블을 설계하며 관계형 데이터 모델링과 PK/FK 등 제약조건 적용 경험 축적',
            },
          ],
        },
        { type: 'heading', text: '지금 다시 구현한다면' },
        {
          type: 'list',
          items: [
            {
              label: '다중 이미지 대응',
              text: '현재 코드에는 첫 번째로 생성된 이미지 번호를 마커에 연결하는 흐름이 있어, 이미지별 마커 연결 방식을 명확히 재설계할 필요가 있습니다.',
            },
            {
              label: '데이터 정합성',
              text: '게시글·태그·이미지·마커 저장을 하나의 트랜잭션 경계에서 다루고, 파일 저장 실패 시의 보상 처리도 검토하겠습니다.',
            },
            {
              label: '보안/검증',
              text: '세션 접근 제어의 범위, CSRF 설정, 입력 검증 및 게시글 수정·삭제 권한 검사를 보강하겠습니다.',
            },
          ],
        },
        { type: 'heading', text: '프로젝트 당시 작성한 회고' },
        {
          type: 'list',
          items: [
            {
              text: '서비스의 핵심 기능이라고 할 수 있는 게시글 쓰기/수정하기 부분을 맡아 진행했습니다.',
            },
            {
              text: '동적으로 폼을 생성하고 비동기 방식으로 데이터를 조회하는 작업이 많다 보니 jQuery와 Ajax, JavaScript에 대한 이해도가 많이 상승했습니다. 정보를 공유할 곳이 없어 다소 힘들기는 했지만 ‘오늘의 집’이라는 플랫폼을 벤치마킹하면서 많이 배울 수 있었습니다.',
            },
            {
              text: '10개 이상의 데이터 테이블을 생성하면서 테이블의 구조와 관계, 기본키, 외래키 등 제약조건에 대해서도 다시 한번 공부하게 되는 과정이었습니다.',
            },
            {
              text: '개인적으로 기술적인 성과보다는 팀 프로젝트를 하면서 얻을 수 있는 커뮤니케이션 능력, 사람들의 의견을 수용하고 팀원들을 이끌어 갈 수 있는 능력에 대해 알게 된 것이 가장 큰 성과라고 생각합니다. 유독 서로 개개인의 의견이 강한 팀이었고, 의사소통을 하면서 팀원들의 의견도 듣고 새로운 아이디어를 도출하면서 많이 배웠습니다. 이러한 경험들이 나에게 큰 도움이 될 것이라 생각하고 앞으로 더 나은 개발자가 될 수 있을 것 같다는 확신이 들었습니다.',
            },
          ],
        },
      ],
    },
  ],
};
