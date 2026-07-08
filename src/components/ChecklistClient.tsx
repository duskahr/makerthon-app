"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/ProgressBar";
import { ItemRow } from "@/components/ItemRow";
import { Fab } from "@/components/Fab";
import { AddItemModal } from "@/components/AddItemModal";
import { ShareToCommunityModal } from "@/components/ShareToCommunityModal";
import { findInMyListIndex } from "@/lib/my-list-index";
import {
  addMyListItem,
  deleteMyListItem,
  getCommunityShareId,
  shareToCommunity,
  toggleMyListItemChecked,
  unshareFromCommunity,
  updateMyListItemText,
} from "@/lib/queries";
import { CATEGORY_EMOJI, type MyList, type MyListIndexEntry, type MyListItem } from "@/lib/types";

interface ChecklistClientProps {
  list: MyList;
  initialItems: MyListItem[];
}

export function ChecklistClient({ list, initialItems }: ChecklistClientProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [isEditing, setIsEditing] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isUnsharing, setIsUnsharing] = useState(false);
  const [hasShared, setHasShared] = useState(false);
  const [indexEntry, setIndexEntry] = useState<MyListIndexEntry | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setIndexEntry(findInMyListIndex(list.id) ?? null);
    getCommunityShareId(list.id).then((id) => setHasShared(id !== null));
  }, [list.id]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const percent = useMemo(() => {
    if (items.length === 0) return 0;
    return (items.filter((item) => item.is_checked).length / items.length) * 100;
  }, [items]);

  async function handleToggle(item: MyListItem) {
    const nextChecked = !item.is_checked;
    const nextItems = items.map((i) => (i.id === item.id ? { ...i, is_checked: nextChecked } : i));
    setItems(nextItems);
    await toggleMyListItemChecked(item.id, nextChecked, list.id, nextItems);
  }

  async function handleDelete(item: MyListItem) {
    const nextItems = items.filter((i) => i.id !== item.id);
    setItems(nextItems);
    await deleteMyListItem(item.id, list.id, nextItems);
  }

  async function handleRename(item: MyListItem, text: string) {
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, item_text: text } : i)));
    await updateMyListItemText(item.id, text);
  }

  async function handleAddItem(text: string) {
    setIsAddOpen(false);
    const nextItems = [...items, { id: -1, list_id: list.id, item_text: text, is_checked: false }];
    const created = await addMyListItem(list.id, text, nextItems);
    if (created) setItems((prev) => [...prev, created]);
  }

  async function handleShare(author: string) {
    if (!indexEntry) return;
    setIsSharing(true);
    await shareToCommunity(
      list.title,
      author,
      items.map((item) => item.item_text),
      indexEntry.category,
      list.id
    );
    setIsSharing(false);
    setIsShareOpen(false);
    setHasShared(true);
    setToast("커뮤니티에 공유했어요! 🎉");
  }

  async function handleUnshare() {
    if (!window.confirm("커뮤니티 공유를 취소할까요? 커뮤니티에 올라간 게시물이 삭제돼요.")) return;
    setIsUnsharing(true);
    await unshareFromCommunity(list.id);
    setIsUnsharing(false);
    setHasShared(false);
    setToast("커뮤니티 공유를 취소했어요.");
  }

  const isCustom = indexEntry?.source === "custom";

  return (
    <div className="pb-28">
      <div className="sticky top-0 z-20 border-b border-brand-light/60 bg-[#f7fcff]/95 px-5 pt-5 pb-4 backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between">
          <button onClick={() => router.back()} className="flex items-center gap-1 text-xs font-medium text-gray-400">
            ← 뒤로가기
          </button>
          {isCustom &&
            (hasShared ? (
              <button
                onClick={handleUnshare}
                disabled={isUnsharing}
                className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-600 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-60"
              >
                {isUnsharing ? "취소하는 중..." : "커뮤니티에 공유됨 ✓ · 취소하기"}
              </button>
            ) : (
              <button
                onClick={() => setIsShareOpen(true)}
                className="flex items-center gap-1 rounded-full bg-brand-light px-3 py-1.5 text-xs font-bold text-brand-dark transition-transform duration-300 hover:scale-105"
              >
                📤 커뮤니티에 공유하기
              </button>
            ))}
        </div>
        {indexEntry && (
          <span className="mb-1 inline-block rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
            {CATEGORY_EMOJI[indexEntry.category]} {indexEntry.category}
          </span>
        )}
        <h1 className="mb-3 text-xl font-bold text-gray-800">{list.title}</h1>
        <ProgressBar percent={percent} />
      </div>

      <div className="px-5 py-5">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white px-4 shadow-sm">
          {items.length === 0 && !isEditing ? (
            <p className="py-8 text-center text-sm text-gray-400">아직 담긴 준비물이 없어요.</p>
          ) : (
            <div className="divide-y divide-gray-50">
              {items.map((item) => (
                <ItemRow
                  key={item.id}
                  item={item}
                  isEditing={isEditing}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  onRename={handleRename}
                />
              ))}
            </div>
          )}
          {isEditing && (
            <button
              onClick={() => setIsAddOpen(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-brand/40 py-3 my-3 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-light/40"
            >
              <span className="text-base leading-none">+</span> 항목 추가
            </button>
          )}
        </div>
      </div>

      <Fab
        onClick={() => setIsEditing((prev) => !prev)}
        label={isEditing ? "완료" : "수정하기"}
        icon={isEditing ? "✓" : "✏️"}
      />

      {isAddOpen && <AddItemModal onClose={() => setIsAddOpen(false)} onSubmit={handleAddItem} />}

      {isShareOpen && (
        <ShareToCommunityModal
          isSubmitting={isSharing}
          onClose={() => setIsShareOpen(false)}
          onSubmit={handleShare}
        />
      )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-gray-900/90 px-4 py-2.5 text-xs font-semibold text-white shadow-lg animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}
