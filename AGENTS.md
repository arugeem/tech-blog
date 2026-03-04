# 블로그 프로젝트 에이전트 가이드

이 문서는 이 저장소에서 작업하는 AI 에이전트에게 필요한 핵심 정보를 제공합니다.

## 프로젝트 개요

이 프로젝트는 두 개의 주요 부분으로 구성된 풀스택 블로그 애플리케이션입니다:
1.  **blog-api**: Express, TypeScript, Prisma (SQLite)를 사용한 백엔드 API.
2.  **react-blog**: React 19, Vite, Tailwind CSS, Zustand를 사용한 프론트엔드 애플리케이션.

프로젝트 구조에는 메인 애플리케이션에 포함되지 않는 레거시 루트 레벨의 `index.html` 및 `styles.css`도 포함되어 있습니다.

### 디렉토리 구조

- `/blog-api`: 백엔드 소스 코드, Prisma 스키마 및 마이그레이션.
- `/react-blog`: 프론트엔드 소스 코드, 에셋 및 컴포넌트.
- `/index.html`: 레거시 홈 페이지 (사용 안 함).
- `/styles.css`: 레거시 스타일 (사용 안 함).

---

## 개발 명령

### 백엔드 (`blog-api/`)

모든 명령은 `blog-api/` 디렉토리에서 실행해야 합니다.

| 작업 | 명령 |
| :--- | :--- |
| 개발 서버 시작 | `npm run dev` |
| 프로젝트 빌드 | `npm run build` |
| 프로덕션 시작 | `npm run start` |
| Prisma 클라이언트 생성 | `npm run prisma:generate` |
| 데이터베이스 마이그레이션 실행 | `npm run prisma:migrate` |
| Prisma Studio 열기 | `npm run prisma:studio` |

### 프론트엔드 (`react-blog/`)

모든 명령은 `react-blog/` 디렉토리에서 실행해야 합니다.

| 작업 | 명령 |
| :--- | :--- |
| 개발 서버 시작 | `npm run dev` |
| 프로젝트 빌드 | `npm run build` |
| 린트 실행 | `npm run lint` |
| 빌드 미리보기 | `npm run preview` |

---

## 코드 스타일 및 가이드라인

### 일반 가이드라인
- **언어**: 프론트엔드와 백엔드 모두 TypeScript 사용.
- **들여쓰기**: 2 space.
- **세미콜론**: 필수 사용.
- **따옴표**: 문자열에 작은따옴표(') 권장.
- **임포트(Imports)**: 
  - 가능한 경우 Named Import 사용.
  - 그룹화: 내장 모듈, 외부 라이브러리, 로컬 모듈 순서.
  - 절대 경로: 설정되어 있지 않으므로 상대 경로 사용.
- **이름 규칙(Naming)**: 
  - 변수/함수: `camelCase` (예: `getUserById`)
  - 상수: `SCREAMING_SNAKE_CASE` (예: `JWT_SECRET`)
  - 인터페이스/타입/클래스: `PascalCase` (예: `UserResponse`)
  - 컴포넌트 (React): `PascalCase` (예: `PostCard`)
  - 파일: 유틸리티/로직은 `camelCase`, React 컴포넌트는 `PascalCase`.

### 백엔드 (`blog-api/`)
- **Express 패턴**: 모듈화된 라우팅을 위해 `express.Router()` 사용.
- **Prisma**: 항상 `src/index.ts`에서 내보낸 `prisma` 인스턴스 사용.
- **에러 핸들링**: 
  - 데이터베이스/비동기 작업은 `try-catch` 블록으로 래핑.
  - JSON 에러 반환: `{ "error": "명확한 에러 메시지" }`.
  - 적절한 HTTP 상태 코드 사용 (400, 401, 403, 404, 500).
- **타입**: 미들웨어/핸들러에 `express.Request`, `express.Response`, `express.NextFunction` 사용.
- **미들웨어**: 인증은 라우트의 `authenticateToken` 미들웨어에서 처리.

### 프론트엔드 (`react-blog/`)
- **React 패턴**: Hook을 사용하는 함수형 컴포넌트 지향. 컴포넌트 정의 시 화살표 함수 권장.
- **상태 관리**: Zustand 스토어 사용 (`src/store/` 위치). `useStoreName` 명명 규칙 준수.
- **API 클라이언트**: 인증 토큰을 처리하는 `src/api/axios.ts`의 사전 설정된 Axios 인스턴스 사용.
- **스타일링**: `className` 속성에 Tailwind CSS 유틸리티 클래스 직접 사용.
- **컴포넌트 구조**:
  - `pages/`: 라우트를 나타내는 전체 페이지 컴포넌트.
  - `components/`: 재사용 가능한 UI 요소.
- **인증**: 인증 상태는 `authStore.ts`를 통해 관리. 보호된 라우트는 `App.tsx`에서 `isAuthenticated`를 사용한 조건부 렌더링으로 처리.

---

## 데이터베이스 스키마 (Prisma)

데이터베이스는 SQLite를 사용합니다. 스키마는 `blog-api/prisma/schema.prisma`에 정의되어 있습니다.

### 주요 모델
- **User**: `id`, `email`, `name`, `password`, `role` (USER/ADMIN), `avatar`.
- **Post**: `id`, `title`, `content`, `category`, `tags` (JSON 문자열), `authorId`, `views`, `likes`.
- **Comment**: `id`, `content`, `authorId`, `postId`.

### 워크플로우
데이터베이스 수정 시:
1. `schema.prisma` 업데이트.
2. `npm run prisma:migrate` 실행.
3. Prisma 클라이언트에서 자동으로 유도되지 않는 경우 관련 TypeScript 타입 업데이트.

---

## API 라우트 요약

모든 백엔드 라우트는 `/api` 접두사가 붙습니다.

| 기능 | 기본 경로 | 설명 |
| :--- | :--- | :--- |
| 인증 | `/api/auth` | 로그인 및 회원가입 |
| 게시물 | `/api/posts` | 게시물 CRUD |
| 댓글 | `/api/comments` | 게시물 댓글 CRUD |
| 상태 | `/api/health` | 시스템 헬스 체크 |

---

## 환경 변수

### 백엔드 (`blog-api/.env`)
- `PORT`: 서버 포트 (기본값 3001).
- `DATABASE_URL`: SQLite 연결 문자열 (예: `file:./dev.db`).
- `JWT_SECRET`: 토큰 서명용 비밀 키.

### 프론트엔드 (`react-blog/.env`)
- `VITE_API_URL`: 백엔드 API의 기본 URL.

---

## 공통 워크플로우

### 새로운 API 라우트 추가
1. `blog-api/src/routes/`에 새로운 라우트 파일 생성 (예: `tags.ts`).
2. `express.Router()`를 사용하여 라우터 정의.
3. `blog-api/src/index.ts`에서 라우터 임포트 및 사용.
4. 필요한 경우 프론트엔드 `react-blog/src/api/`를 업데이트하여 새 라우트 사용.

### 새로운 페이지 생성
1. `react-blog/src/pages/`에 컴포넌트 생성 (예: `Profile.tsx`).
2. `react-blog/src/App.tsx`에 라우트 추가.
3. 페이지에 인증 또는 사용자 데이터가 필요한 경우 `useAuthStore` 사용.

---

## 문제 해결

- **데이터베이스 연결**: `blog-api/.env`에 `DATABASE_URL`이 올바르게 설정되었는지 확인.
- **인증 문제**: 토큰은 `localStorage`에 `authToken`으로 저장됨. 요청이 401로 실패하는 경우 `react-blog/src/api/axios.ts` 확인.
- **Vite/HMR**: 변경 사항이 반영되지 않으면 프론트엔드 개발 서버 재시작 (`npm run dev`).
- **Prisma 클라이언트**: 타입이 누락된 경우 `blog-api/`에서 `npm run prisma:generate` 실행.
