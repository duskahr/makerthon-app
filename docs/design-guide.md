# 🎨 [디자인 가이드] 맞춤형 준비물 리스트 & 커뮤니티 앱 '챙겨'

## 1. 디자인 컨셉 & 컬러
- **톤앤매너:** 사용자에게 '완벽하게 준비되었다'는 심리적 안정감과 신뢰감을 주는 깔끔하고 직관적인 UI. (모바일 퍼스트 및 라이트 모드 기반)
- **메인 컬러 (`#0dabf2`):** 앱의 아이덴티티이자 성취감(체크 완료)을 상징하는 밝은 스카이 블루.
- **서브 및 포인트 컬러:**
  - `#cfefff` (Light Blue): 배경 요소, 선택되지 않은 칩(Chip) 메뉴, 연한 프로그레스 바 배경.
  - `#22afef` (Hover/Active Blue): 버튼 호버 효과, 활성화된 탭 상태 표시.
  - `#1599e5` (Deep Blue): 텍스트 강조, 주요 CTA(Call to Action) 버튼.
  - `#0e82d9` (Dark Blue): 심도 있는 그림자, 최상위 강조 요소 및 아이콘 색상.

## 2. 컴포넌트 스타일 (Tailwind CSS 가이드)
- **카드 & 리스트 레이아웃:** 
  - 모바일 퍼스트 사양 (`max-w-md` 또는 `max-w-lg`).
  - 시각적 부드러움을 위한 라운딩 처리 (`rounded-2xl`).
  - 요소 간 구분을 위한 입체감 있는 그림자 (`shadow-sm`, `shadow-md`).
- **버튼 및 인터랙션:**
  - **CTA 버튼:** `bg-[#0dabf2] hover:bg-[#22afef] text-white rounded-2xl transition-all duration-300 transform hover:scale-105`
  - **체크박스:** 둥근 형태의 커스텀 체크박스. 클릭 시 텍스트에 부드러운 취소선(Strikethrough) 및 텍스트 색상 페이드 아웃(`text-gray-400`) 애니메이션 적용.
  - **프로그레스 바:** 리스트 상단에 고정되어 달성률을 직관적으로 시각화 (`h-2 bg-[#cfefff]`, 채워지는 영역은 `bg-[#0dabf2] transition-all duration-500`).
- **타이포그래피:** 가독성이 뛰어난 산세리프 폰트 (Pretendard 권장). 타이틀은 `font-bold text-gray-800`, 본문은 `text-gray-600`.