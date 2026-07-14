/**
 * 카테고리는 DB에 한글 라벨 그대로 저장되어 있다 (예: "여행").
 * 별도의 영문 코드 매핑 없이 라벨 문자열 자체를 값으로 사용한다.
 */
export type Category = "여행" | "시험" | "취업" | "정부정책" | "일상";

export const CATEGORY_ORDER: Category[] = ["일상", "여행", "시험", "정부정책", "취업"];

export const CATEGORY_EMOJI: Record<Category, string> = {
  여행: "✈️",
  시험: "📝",
  취업: "💼",
  정부정책: "🏛️",
  일상: "✨",
};

export interface Template {
  id: number;
  category: Category;
  title: string;
  items: string[];
}

export interface CommunityList {
  id: number;
  category: Category;
  title: string;
  author: string;
  items: string[];
  heart_count: number;
}

export interface MyList {
  id: number;
  title: string;
  items: string[];
  progress: number;
  updated_at: string;
  /** YYYY-MM-DD, 없으면 마감기한을 정하지 않은 리스트다. */
  deadline: string | null;
}

export interface MyListItem {
  id: number;
  list_id: number;
  item_text: string;
  is_checked: boolean;
}

/** 리스트가 어디서 왔는지 — 직접 작성했는지, 템플릿/커뮤니티에서 담아왔는지. */
export type SourceType = "custom" | "template" | "community";

export const SOURCE_LABEL: Record<SourceType, string> = {
  custom: "내가 작성",
  template: "템플릿",
  community: "커뮤니티",
};

/** 기기별 "나의 체크리스트" 색인 항목. my_lists 테이블에 소유자 컬럼이 없어 로컬에 보관한다. */
export interface MyListIndexEntry {
  id: number;
  title: string;
  category: Category;
  source: SourceType;
}

export interface MyListWithProgress extends MyListIndexEntry {
  progress: number;
  updated_at: string;
  deadline: string | null;
}

export type MyListSortMode = "created" | "updated" | "oldest" | "deadline";

export const MY_LIST_SORT_LABEL: Record<MyListSortMode, string> = {
  created: "최근 등록순",
  updated: "최근 수정순",
  oldest: "오래된순",
  deadline: "마감임박순",
};
