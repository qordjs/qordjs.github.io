import type { Project, ProjectImage } from './types';

const image = (file: string, width: number, height: number, alt: string): ProjectImage => ({
  src: `/projects/wishwash/${file}.webp`,
  width,
  height,
  alt,
});

export const wishwash: Project = {
  slug: 'wishwash',
  name: 'WishWash',
  tagline: '세탁 라벨 인식을 통한 세탁 솔루션 제공',
  period: { start: '2023.01', end: '2023.07' },
  card: '세탁 기호를 인식하는 YOLOv8 모델을 학습해 Android 기기 안에서 추론하도록 연결하고, 주변 세탁소 검색을 구현했습니다.',
  stack: ['Java', 'Kotlin', 'Android', 'Python', 'YOLOv8', 'ONNX Runtime'],
  thumbnail: image('01', 800, 952, 'WishWash 앱의 카메라 일러스트 화면'),
  summary:
    '세탁 라벨 인식을 통해 사용자에게 세탁 솔루션을 제공하는 Android 앱입니다. 카메라로 세탁 기호를 인식하고 주변 세탁소를 검색할 수 있으며, YOLOv8 모델을 기반으로 기기 내부에서 ONNX 추론을 수행해 인식 결과를 카메라 프리뷰에 표시합니다.',
  meta: [
    { label: '유형', value: '팀 프로젝트' },
    {
      label: '개인 담당',
      value: '메인 기능 와이어프레임, 세탁 라벨 인식 모델 학습·Android 연동, 세탁소 지도 검색',
    },
    {
      label: '기술',
      value:
        'Java, Kotlin, Android Studio, CameraX, YOLOv8, ONNX Runtime, Python, Naver Maps SDK, Naver Search API, Retrofit',
    },
    {
      label: '팀 저장소',
      value: 'github.com/hankj1234/wishwash',
      href: 'https://github.com/hankj1234/wishwash',
    },
  ],
  sections: [
    {
      title: '프로젝트 개요',
      blocks: [
        {
          type: 'text',
          text: '세탁 라벨의 기호를 이해하기 어려운 사용자가 스마트폰 카메라로 기호를 확인하고, 필요하면 주변 세탁소를 찾을 수 있도록 구성했습니다.',
        },
        { type: 'heading', text: '기획 배경' },
        {
          type: 'text',
          text: '1인 가구를 포함해 세탁 기호에 익숙하지 않은 사용자를 위해, 의류에 표시된 세탁 기호를 인식하고 인근 세탁소 탐색까지 이어지는 모바일 경험을 기획했습니다.',
        },
        {
          type: 'figure',
          images: [image('02', 264, 282, '2017–2021년 1인 가구 추이와 연령별 비중 그래프')],
          caption: '기획 당시 참고한 배경 자료 (자료: 통계청)',
        },
        { type: 'heading', text: '핵심 기능' },
        {
          type: 'list',
          items: [
            {
              label: '세탁 기호 인식',
              text: '카메라 프레임에서 라벨 기호를 탐지하고 클래스·신뢰도·경계 상자를 화면에 표시',
            },
            {
              label: '모바일 온디바이스 추론',
              text: 'YOLOv8 모델의 ONNX 파일을 Android 앱에 포함해 ONNX Runtime으로 실행',
            },
            {
              label: '주변 세탁소 탐색',
              text: '위치 권한을 받아 현재 위치를 표시하고 네이버 지역 검색 API를 통해 세탁소·빨래방을 검색',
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
            { label: 'UI 기획', text: '핵심 세탁 라벨 인식 기능의 와이어프레임 설계' },
            {
              label: '객체 탐지 모델',
              text: '세탁 기호 데이터셋을 사용한 YOLOv8 모델 학습 및 추론 기능 구성',
            },
            {
              label: 'Android 카메라',
              text: 'CameraX 프레임 분석과 ONNX Runtime 추론 연동, 인식 결과 표시',
            },
            {
              label: '위치 기반 기능',
              text: '현재 위치 권한·지도 표시 및 인근 세탁소·빨래방 검색 연동',
            },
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
              title: '카메라 영상과 온디바이스 추론 연결',
              points: [
                {
                  text: 'Android CameraX의 `ImageAnalysis`에서 최신 프레임만 유지하는 백프레셔 전략을 적용하고, 카메라 이미지를 640×640 입력 텐서로 변환해 ONNX Runtime으로 전달했습니다. 처리 후 탐지 결과를 오버레이 뷰에 반영합니다.',
                },
              ],
            },
            {
              title: '객체 탐지 결과 후처리',
              points: [
                {
                  text: '모델 출력에서 클래스별 점수와 좌표를 추출한 뒤 신뢰도 임계값(코드상 0.45)을 적용하고, 겹치는 탐지 상자를 NMS 후처리로 정리해 화면에 표시하도록 구성했습니다.',
                },
              ],
            },
            {
              title: '위치 기반 세탁소 검색',
              points: [
                {
                  text: 'Android 위치 권한과 현재 위치 조회를 처리하고, Naver Maps SDK + Naver Search API + Retrofit을 연결해 세탁소·빨래방 검색 결과를 지도 마커로 표시했습니다.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: '시스템 구성',
      blocks: [
        { type: 'heading', text: '인식 경로' },
        {
          type: 'flow',
          steps: [
            { title: '카메라', text: 'Android CameraX' },
            { title: '전처리', text: '프레임 전처리' },
            { title: '추론', text: 'ONNX Runtime (YOLOv8 모델)' },
            { title: '표시', text: '탐지 결과 후처리 → 카메라 오버레이' },
          ],
        },
        { type: 'heading', text: '지도 경로' },
        {
          type: 'flow',
          steps: [
            { title: '위치', text: 'Android 위치 서비스' },
            { title: '검색', text: 'Naver Maps SDK / Naver Search API' },
            { title: '표시', text: '지도 마커 표시' },
          ],
        },
        {
          type: 'text',
          text: 'Ultralytics 기반으로 YOLOv8 모델을 학습한 뒤 ONNX로 변환해 앱에 포함했습니다.',
        },
      ],
    },
    {
      title: '주요 화면',
      blocks: [
        {
          type: 'text',
          text: '아래 화면들은 팀 전체 결과물이며, 개인의 핵심 담당은 세탁 기호 인식 및 지도 검색 연동입니다.',
        },
        { type: 'heading', text: '앱 홈' },
        {
          type: 'figure',
          images: [image('03', 798, 1210, '카메라 버튼과 지도, 메모 버튼이 있는 앱 홈 화면')],
          caption: '가운데 카메라 버튼으로 인식 화면에, 하단 버튼으로 지도와 메모에 진입합니다.',
        },
        { type: 'heading', text: '세탁 기호 인식' },
        {
          type: 'figure',
          images: [image('10', 1454, 1724, '세탁 라벨의 기호 다섯 개를 탐지한 카메라 화면')],
          caption:
            '학습한 YOLOv8 계열 모델의 인식 결과입니다. 표시되는 점수는 개별 탐지 결과의 신뢰도입니다.',
        },
        { type: 'heading', text: '주변 세탁소 검색' },
        {
          type: 'figure',
          images: [image('11', 263, 190, '세탁방 검색 결과 목록')],
          caption: 'Naver Search API를 Retrofit에서 호출해 검색한 세탁소·빨래방 목록입니다.',
        },
      ],
    },
    {
      title: '성과와 회고',
      blocks: [
        {
          type: 'list',
          items: [
            {
              text: '세탁 기호 탐지 기능을 Android 카메라 입력과 연결하고, 앱 내부 ONNX 추론 결과를 화면에 표시하는 흐름을 구성했습니다.',
            },
            {
              text: '현재 위치 조회와 네이버 지도·지역 검색 API를 연동해 주변 세탁소를 탐색할 수 있도록 구현했습니다.',
            },
            {
              text: 'Java·Kotlin·Python과 객체 탐지 모델을 함께 다룬 프로젝트를 통해 모바일 추론 파이프라인의 입력·출력 형태와 UI 연동을 경험했습니다.',
            },
          ],
        },
        { type: 'heading', text: '회고 및 개선 과제' },
        {
          type: 'list',
          items: [
            {
              text: 'YOLOv8 모델 학습·인식 결과의 정량 평가 지표와 테스트 데이터 구성을 명확히 정리하면 설득력이 높아집니다.',
            },
            {
              text: '카메라 전처리·추론·후처리 단계별 처리 시간과 저사양 기기 성능을 측정하고, 카메라와 추론 리소스 해제 시점을 검증할 필요가 있습니다.',
            },
            {
              text: '지도 검색 결과의 거리·좌표 변환 정확성, 위치 권한 거부 시 처리, API 인증 정보 관리 방식을 보완할 수 있습니다.',
            },
          ],
        },
      ],
    },
  ],
};
