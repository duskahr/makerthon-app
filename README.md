# 챙겨 (Chaeng-gyeo)

맞춤형 준비물 관리 및 공유 플랫폼. `docs/requirements.md`, `docs/design-guide.md`, `docs/wireframe/*`
기반으로 구현된 Next.js 15 (App Router) + Tailwind CSS + Supabase 웹 앱입니다.

## 1. Supabase 테이블 생성

Supabase 프로젝트의 **SQL Editor**에서 아래 두 파일을 순서대로 실행하세요.

1. `database/schema.sql` — 테이블, 함수, RLS 정책 생성 (기존 v1 테이블이 있다면 정리 후 재생성)
2. `database/seed.sql` — 템플릿/커뮤니티 탭에 바로 보일 샘플 데이터 (와이어프레임 예시 반영)

이미 `.env.local`에 프로젝트 URL과 publishable key가 채워져 있어 별도 설정 없이 바로 연결됩니다.

## 2. 로컬 실행

```bash
npm install
npm run dev
```

`http://localhost:3000` 에서 확인할 수 있습니다.

> **Node 버전 안내:** Next.js 15는 Node 18.18 이상을 요구합니다.

## 3. 화면 구성

- `/login` — 온보딩: "지금 이거, 챙겨!" + 카카오/Apple/Google 소셜 로그인(Mock) + 건너뛰기
- `/` — 홈("나의 체크리스트"): 퀵 액션(템플릿 보러가기 / 커뮤니티 보러가기 / 직접 쓰기), 내가 만든 체크리스트 카드(진행률 %)
- `/templates` — 템플릿 탭: 검색 + 카테고리(전체/여행/시험/취업/정부정책/일상) 필터, 2열 카드 그리드, 스폰서 템플릿 상단 고정
- `/community` — 커뮤니티 탭: 위와 동일한 필터 UI + 하트(좋아요), 작성자 표시
- 템플릿/커뮤니티 카드 클릭 → `DetailModal`(아이템 미리보기 + `[내 리스트에 담기]` / `[X]`)
- `/checklist/[id]` — 실제 체크리스트: 진행률 프로그레스 바, 체크박스(취소선 애니메이션), 스와이프 삭제, `+` 아이템 추가 FAB

하단 탭바(홈/템플릿/커뮤니티)는 `/login`과 `/checklist/[id]`를 제외한 모든 화면에 고정 노출됩니다.

## 4. 데이터 로직

- 로그인은 실제 OAuth 연동이 아닌 Mock입니다 (`src/lib/auth.ts`). 버튼 클릭 시 온보딩 완료 플래그와
  표시용 닉네임만 `localStorage`에 저장하고 홈으로 이동합니다. "나의 체크리스트" 소유권 자체는 이전과
  동일하게 기기별 익명 ID(`owner_id`, `src/lib/device-id.ts`)로 구분합니다.
- 템플릿/커뮤니티 리스트는 `items text[]` 배열로 저장되고(요구사항 명세의 `Items(Array)` 그대로),
  `[내 리스트에 담기]`를 누르면 `my_lists` + `my_list_items`로 Deep Copy되어 체크 가능한 개인
  체크리스트가 됩니다.
- 커뮤니티 카드의 하트는 클릭 시 `adjust_heart_count` RPC로 원자적으로 증감되고, 기기별로 좋아요
  여부는 `localStorage`에 저장해 중복 토글을 방지합니다.
