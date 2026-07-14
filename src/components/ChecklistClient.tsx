"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/ProgressBar";
import { ItemRow } from "@/components/ItemRow";
import { Fab } from "@/components/Fab";
import { ShareToCommunityModal } from "@/components/ShareToCommunityModal";
import { formatDeadline } from "@/lib/deadline";
import { findInMyListIndex } from "@/lib/my-list-index";
import {
  addMyListItem,
  deleteMyListItem,
  getCommunityShareId,
  shareToCommunity,
  toggleMyListItemChecked,
  unshareFromCommunity,
  updateMyListDeadline,
  updateMyListItemText,
  updateMyListTitle,
} from "@/lib/queries";
import { CATEGORY_EMOJI, type MyList, type MyListIndexEntry, type MyListItem } from "@/lib/types";

interface ChecklistClientProps {
  list: MyList;
  initialItems: MyListItem[];
}

const SWIPE_BACK_THRESHOLD = 70;

export function ChecklistClient({ list, initialItems }: ChecklistClientProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [title, setTitle] = useState(list.title);
  const [deadline, setDeadline] = useState(list.deadline ?? "");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDeadline, setIsEditingDeadline] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isUnsharing, setIsUnsharing] = useState(false);
  const [hasShared, setHasShared] = useState(false);
  const [indexEntry, setIndexEntry] = useState<MyListIndexEntry | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const swipeStartX = useRef<number | null>(null);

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

  // 체크한 항목은 목록 맨 밑으로 내려가도록 화면에 보여줄 순서만 따로 계산한다.
  const displayItems = useMemo(() => {
    return [...items.filter((item) => !item.is_checked), ...items.filter((item) => item.is_checked)];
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
    if (item.id < 0) {
      const nextItems = items.map((i) => (i.id === item.id ? { ...i, item_text: text } : i));
      setItems(nextItems);
      const created = await addMyListItem(list.id, text, nextItems);
      if (created) {
        setItems((prev) => prev.map((i) => (i.id === item.id ? created : i)));
      }
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, item_text: text } : i)));
    await updateMyListItemText(item.id, text);
  }

  function handleDiscardDraft(item: MyListItem) {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
  }

  function handleStartAddItem() {
    setItems((prev) => [...prev, { id: -Date.now(), list_id: list.id, item_text: "", is_checked: false }]);
  }

  async function commitTitle() {
    setIsEditingTitle(false);
    const trimmed = title.trim();
    if (!trimmed) {
      setTitle(list.title);
      return;
    }
    if (trimmed === list.title) return;
    setTitle(trimmed);
    await updateMyListTitle(list.id, trimmed);
  }

  async function commitDeadline(next: string) {
    setDeadline(next);
    await updateMyListDeadline(list.id, next || null);
  }

  async function handleShare(author: string) {
    if (!indexEntry) return;
    setIsSharing(true);
    await shareToCommunity(
      title,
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

  // 화면 왼쪽 끝 얇은 영역에서 오른쪽으로 스와이프하면 뒤로가기 (iOS 엣지 스와이프 흉내).
  function handleEdgeSwipeStart(e: React.PointerEvent) {
    swipeStartX.current = e.clientX;
  }
  function handleEdgeSwipeMove(e: React.PointerEvent) {
    if (swipeStartX.current === null) return;
    if (e.clientX - swipeStartX.current > SWIPE_BACK_THRESHOLD) {
      swipeStartX.current = null;
      router.back();
    }
  }
  function handleEdgeSwipeEnd() {
    swipeStartX.current = null;
  }

  const isCustom = indexEntry?.source === "custom";
  const deadlineLabel = deadline ? formatDeadline(deadline) : null;

  return (
    <div className="pb-28">
      <div
        onPointerDown={handleEdgeSwipeStart}
        onPointerMove={handleEdgeSwipeMove}
        onPointerUp={handleEdgeSwipeEnd}
        onPointerCancel={handleEdgeSwipeEnd}
        className="fixed inset-y-0 left-0 z-40 w-5"
        aria-hidden
      />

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

        <div className="mb-2 flex flex-wrap items-center gap-2">
          {indexEntry && (
            <span className="inline-block rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
              {CATEGORY_EMOJI[indexEntry.category]} {indexEntry.category}
            </span>
          )}
          {isEditingDeadline ? (
            <input
              autoFocus
              type="date"
              value={deadline}
              onChange={(e) => commitDeadline(e.target.value)}
              onBlur={() => setIsEditingDeadline(false)}
              className="rounded-full border border-gray-200 px-2.5 py-1 text-[11px] text-gray-600 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          ) : (
            <button
              onClick={() => setIsEditingDeadline(true)}
              className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                deadlineLabel && (deadlineLabel === "D-DAY" || deadlineLabel.startsWith("D+"))
                  ? "bg-red-50 text-red-500"
                  : deadlineLabel
                    ? "bg-gray-100 text-gray-500"
                    : "bg-gray-100 text-gray-400"
              }`}
            >
              {deadlineLabel ?? "마감기한 설정"}
            </button>
          )}
        </div>

        {isEditingTitle ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            className="mb-3 w-full rounded-xl border border-gray-200 px-3 py-2 text-xl font-bold text-gray-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        ) : (
          <h1
            onClick={() => setIsEditingTitle(true)}
            className="mb-3 cursor-text text-xl font-bold text-gray-800"
          >
            {title}
          </h1>
        )}
        <ProgressBar percent={percent} />
      </div>

      <div className="px-5 py-5">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white px-4 shadow-sm">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-400">아직 담긴 준비물이 없어요.</p>
          ) : (
            <div className="divide-y divide-gray-50">
              {displayItems.map((item) => (
                <ItemRow
                  key={item.id}
                  item={item}
                  onToggle={handleToggle}
                  onDelete={item.id < 0 ? handleDiscardDraft : handleDelete}
                  onRename={handleRename}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Fab onClick={handleStartAddItem} label="항목 추가" icon="+" />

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
