import type { MyListIndexEntry } from "@/lib/types";

const STORAGE_KEY = "chaenggyeo_my_lists";

/**
 * my_lists 테이블에는 소유자를 구분할 컬럼이 없다. 로그인 없이 기기별로
 * "나의 체크리스트"를 구분하기 위해, 이 기기에서 만든 리스트의 id/제목/카테고리/출처를
 * localStorage에 색인으로 남겨두고 화면에는 이 색인 기준으로만 보여준다.
 */
export function readMyListIndex(): MyListIndexEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MyListIndexEntry[];
    // 예전 버전(출처 필드 도입 이전)에 저장된 항목은 "직접 작성"으로 간주한다.
    return parsed.map((entry) => ({ ...entry, source: entry.source ?? "custom" }));
  } catch {
    return [];
  }
}

export function addToMyListIndex(entry: MyListIndexEntry) {
  if (typeof window === "undefined") return;
  const current = readMyListIndex();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...current]));
}

export function removeFromMyListIndex(id: number) {
  if (typeof window === "undefined") return;
  const current = readMyListIndex().filter((entry) => entry.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

export function findInMyListIndex(id: number): MyListIndexEntry | undefined {
  return readMyListIndex().find((entry) => entry.id === id);
}
