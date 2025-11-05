# AI 동영상 제작 가이드

초보자를 위한 AI 동영상 제작 툴 가이드 웹사이트입니다.

## 기술 스택

- **React 18** - UI 라이브러리
- **Vite** - 빌드 툴
- **Tailwind CSS** - 스타일링
- **React Router** - 라우팅

## 시작하기

### 개발 서버 실행

```bash
npm install
npm run dev
```

개발 서버가 `http://localhost:5173`에서 실행됩니다.

### 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 프리뷰

```bash
npm run preview
```

## 프로젝트 구조

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── home/          # 홈 페이지 컴포넌트
│   └── guide/         # 가이드 페이지 컴포넌트
├── pages/
│   ├── Home.jsx       # 메인 페이지
│   └── guides/        # 각 툴별 가이드 페이지
├── data/
│   └── toolsData.js   # 툴 정보 데이터
├── App.jsx            # 라우팅 설정
└── main.jsx           # 엔트리 포인트
```

## 소개하는 AI 툴

1. **CapCut** - 무료 올인원 편집 툴
2. **Runway Gen-3** - 텍스트-투-비디오 생성
3. **HeyGen** - AI 아바타 영상 제작
4. **Pika Labs** - 빠른 AI 영상 생성
5. **Synthesia** - 비즈니스용 AI 프레젠테이션
6. **Luma AI** - 초고속 영상 생성

## Netlify 배포

이 프로젝트는 Netlify에 배포하도록 최적화되어 있습니다.

1. GitHub에 코드 푸시
2. Netlify에 연결
3. 자동 빌드 및 배포

## 라이선스

MIT

## 제작

React + Vite + Tailwind CSS로 제작된 정적 웹사이트입니다.
