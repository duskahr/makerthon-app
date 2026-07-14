"use client";

import { useRef, useState } from "react";
import type { MyListItem } from "@/lib/types";

interface ItemRowProps {
  item: MyListItem;
  onToggle: (item: MyListItem) => void;
  onDelete: (item: MyListItem) => void;
  onRename: (item: MyListItem, text: string) => void;
}

const OPEN_OFFSET = -76;
const TAP_THRESHOLD = 8;

export function ItemRow({ item, onToggle, onDelete, onRename }: ItemRowProps) {
  const isDraft = item.id < 0;
  const [dragX, setDragX] = useState(0);
  const [isEditingSelf, setIsEditingSelf] = useState(isDraft);
  const [text, setText] = useState(item.item_text);
  const dragging = useRef(false);
  const startX = useRef(0);
  const baseX = useRef(0);

  function handlePointerDown(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("[data-role='checkbox']")) return;
    dragging.current = true;
    startX.current = e.clientX;
    baseX.current = dragX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    const delta = e.clientX - startX.current;
    const next = Math.max(OPEN_OFFSET, Math.min(0, baseX.current + delta));
    setDragX(next);
  }

  function handlePointerUp() {
    if (!dragging.current) return;
    dragging.current = false;
    // 거의 움직이지 않았으면 스와이프가 아니라 탭이다: 닫혀 있었으면 수정 모드로 들어가고,
    // 열려 있었으면(삭제 버튼이 보이는 상태) 그냥 닫는다.
    const isTap = Math.abs(dragX - baseX.current) < TAP_THRESHOLD;
    if (isTap) {
      if (baseX.current === 0) {
        setIsEditingSelf(true);
      } else {
        setDragX(0);
      }
      return;
    }
    setDragX(dragX < OPEN_OFFSET / 2 ? OPEN_OFFSET : 0);
  }

  function commitRename() {
    const trimmed = text.trim();
    if (!trimmed) {
      // 새로 추가하려던 항목인데 이름을 안 적고 나가면 그냥 없앤다.
      // 기존 항목은 실수로 다 지워도 원래 이름으로 되돌린다.
      if (isDraft) onDelete(item);
      else setText(item.item_text);
      setIsEditingSelf(false);
      return;
    }
    if (trimmed !== item.item_text) onRename(item, trimmed);
    setIsEditingSelf(false);
  }

  if (isEditingSelf) {
    return (
      <div className="flex items-center gap-2 bg-white py-2.5">
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={commitRename}
          placeholder="예: 보조배터리"
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
        <button
          onClick={() => onDelete(item)}
          aria-label="아이템 삭제"
          className="flex h-8 w-8 shrink-0 items-center justify-center transition-transform hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6">
            <circle cx={12} cy={12} r={10} fill="#ef4444" />
            <path
              d="M8.5 8.5l7 7M15.5 8.5l-7 7"
              stroke="white"
              strokeWidth={2}
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <button
        onClick={() => {
          setDragX(0);
          onDelete(item);
        }}
        aria-label="아이템 삭제"
        className="absolute inset-y-0 right-0 flex w-[76px] items-center justify-center bg-red-500 text-sm font-semibold text-white"
      >
        삭제
      </button>

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ transform: `translateX(${dragX}px)` }}
        className="relative flex items-center gap-3 bg-white px-1 py-3 transition-transform duration-200 ease-out"
      >
        <button
          data-role="checkbox"
          onClick={() => onToggle(item)}
          aria-label={item.is_checked ? "완료 취소" : "완료 체크"}
          className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-300 ${
            item.is_checked
              ? "border-brand bg-brand text-white"
              : "border-gray-300 bg-white text-transparent"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <span
          className={`flex-1 text-sm transition-all duration-300 ${
            item.is_checked ? "text-gray-400 line-through" : "text-gray-700"
          }`}
        >
          {item.item_text}
        </span>
      </div>
    </div>
  );
}
