import { supabase } from "@/lib/supabase";
import type { Category, CommunityList, MyList, MyListItem, Template } from "@/lib/types";

export interface QueryResult<T> {
  data: T;
  /** 테이블이 아직 생성되지 않았거나 네트워크 문제로 조회에 실패한 경우 메시지가 담긴다. */
  setupError: string | null;
}

const SETUP_ERROR_MESSAGE =
  "Supabase 테이블을 아직 찾을 수 없어요. database/schema.sql과 database/seed.sql을 Supabase SQL Editor에서 먼저 실행해주세요.";

function computeProgress(items: { is_checked: boolean }[]): number {
  if (items.length === 0) return 0;
  return Math.round((items.filter((item) => item.is_checked).length / items.length) * 100);
}

// ---------------------------------------------------------------------------
// 템플릿 탭
// ---------------------------------------------------------------------------

export async function getTemplates(): Promise<QueryResult<Template[]>> {
  const { data, error } = await supabase.from("templates").select("*").order("id", { ascending: true });

  if (error) return { data: [], setupError: SETUP_ERROR_MESSAGE };
  return { data: data as Template[], setupError: null };
}

// ---------------------------------------------------------------------------
// 커뮤니티 탭
// ---------------------------------------------------------------------------

export async function getCommunityLists(): Promise<QueryResult<CommunityList[]>> {
  const { data, error } = await supabase
    .from("community_lists")
    .select("*")
    .order("heart_count", { ascending: false });

  if (error) return { data: [], setupError: SETUP_ERROR_MESSAGE };
  return { data: data as CommunityList[], setupError: null };
}

export async function setHeartCount(listId: number, heartCount: number) {
  await supabase
    .from("community_lists")
    .update({ heart_count: Math.max(0, heartCount) })
    .eq("id", listId);
}

// ---------------------------------------------------------------------------
// 나의 체크리스트
// ---------------------------------------------------------------------------

export async function getMyListsByIds(ids: number[]): Promise<QueryResult<MyList[]>> {
  if (ids.length === 0) return { data: [], setupError: null };

  const { data, error } = await supabase
    .from("my_lists")
    .select("id, title, items, progress, updated_at, deadline")
    .in("id", ids);

  if (error) return { data: [], setupError: SETUP_ERROR_MESSAGE };
  return { data: data as MyList[], setupError: null };
}

export async function getMyListWithItems(
  listId: number
): Promise<{ list: MyList | null; items: MyListItem[] }> {
  const [listRes, itemsRes] = await Promise.all([
    supabase.from("my_lists").select("*").eq("id", listId).single(),
    supabase.from("my_list_items").select("*").eq("list_id", listId).order("id", { ascending: true }),
  ]);

  return {
    list: (listRes.data as MyList) ?? null,
    items: (itemsRes.data as MyListItem[]) ?? [],
  };
}

async function insertMyListWithItems(
  title: string,
  items: string[],
  deadline: string | null
): Promise<number | null> {
  const { data: newList, error } = await supabase
    .from("my_lists")
    .insert({ title, items, progress: 0, deadline })
    .select()
    .single();

  if (error || !newList) return null;

  if (items.length > 0) {
    await supabase
      .from("my_list_items")
      .insert(items.map((text) => ({ list_id: newList.id, item_text: text, is_checked: false })));
  }

  return newList.id as number;
}

export async function addTemplateToMyLists(
  template: Template,
  deadline: string | null
): Promise<number | null> {
  return insertMyListWithItems(template.title, template.items, deadline);
}

export async function addCommunityListToMyLists(
  list: CommunityList,
  deadline: string | null
): Promise<number | null> {
  const newId = await insertMyListWithItems(list.title, list.items, deadline);
  if (newId) await setHeartCount(list.id, list.heart_count + 1);
  return newId;
}

export async function createBlankMyList(title: string, deadline: string | null): Promise<number | null> {
  return insertMyListWithItems(title, [], deadline);
}

export async function deleteMyList(listId: number) {
  await supabase.from("my_list_items").delete().eq("list_id", listId);
  await supabase.from("my_lists").delete().eq("id", listId);
}

export async function shareToCommunity(
  title: string,
  author: string,
  items: string[],
  category: Category,
  sourceMyListId: number
) {
  await supabase.from("community_lists").insert({
    title,
    author: author || "익명의 준비러",
    items,
    category,
    heart_count: 0,
    source_my_list_id: sourceMyListId,
  });
}

/** 이 my_list가 이미 커뮤니티에 공유되어 있다면 해당 community_lists.id를 반환한다. */
export async function getCommunityShareId(myListId: number): Promise<number | null> {
  const { data } = await supabase
    .from("community_lists")
    .select("id")
    .eq("source_my_list_id", myListId)
    .maybeSingle();

  return (data as { id: number } | null)?.id ?? null;
}

export async function unshareFromCommunity(myListId: number) {
  await supabase.from("community_lists").delete().eq("source_my_list_id", myListId);
}

async function syncProgress(listId: number, items: { is_checked: boolean }[]) {
  await supabase.from("my_lists").update({ progress: computeProgress(items) }).eq("id", listId);
}

export async function toggleMyListItemChecked(
  itemId: number,
  checked: boolean,
  listId: number,
  itemsAfterToggle: MyListItem[]
) {
  await supabase.from("my_list_items").update({ is_checked: checked }).eq("id", itemId);
  await syncProgress(listId, itemsAfterToggle);
}

export async function addMyListItem(
  listId: number,
  text: string,
  itemsAfterAdd: { is_checked: boolean }[]
): Promise<MyListItem | null> {
  const { data, error } = await supabase
    .from("my_list_items")
    .insert({ list_id: listId, item_text: text, is_checked: false })
    .select()
    .single();

  if (error) return null;
  await syncProgress(listId, itemsAfterAdd);
  return data as MyListItem;
}

export async function updateMyListItemText(itemId: number, text: string) {
  await supabase.from("my_list_items").update({ item_text: text }).eq("id", itemId);
}

export async function deleteMyListItem(
  itemId: number,
  listId: number,
  itemsAfterDelete: { is_checked: boolean }[]
) {
  await supabase.from("my_list_items").delete().eq("id", itemId);
  await syncProgress(listId, itemsAfterDelete);
}

export async function updateMyListTitle(listId: number, title: string) {
  await supabase.from("my_lists").update({ title }).eq("id", listId);
}

export async function updateMyListDeadline(listId: number, deadline: string | null) {
  await supabase.from("my_lists").update({ deadline }).eq("id", listId);
}

export type { Category };
