"use client";

import { useState } from "react";

interface DetailModalProps {
  title: string;
  items: string[];
  isAdding: boolean;
  isAdded: boolean;
  onAdd: (deadline: string | null) => void;
  onGoToChecklist: () => void;
  onClose: () => void;
}

export function DetailModal({
  title,
  items,
  isAdding,
  isAdded,
  onAdd,
  onGoToChecklist,
  onClose,
}: DetailModalProps) {
  const [deadline, setDeadline] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      <button aria-label="닫기" onClick={onClose} className="absolute inset-0 bg-gray-900/50 animate-fade-in" />
      <div className="relative z-10 w-full max-w-xs animate-pop-in rounded-3xl bg-white p-6 shadow-2xl">
        <h3 className="mb-4 text-center text-base font-bold text-gray-800">{title}</h3>

        {/* 항목당 h-8(2rem) + gap-3(0.75rem) 간격이라, max-h-52(13rem)이면 정확히 5개까지만
            스크롤 없이 보이고 그 다음부터 세로 스크롤이 생긴다. */}
        <ul className="mb-4 flex max-h-52 flex-col gap-3 overflow-y-auto">
          {items.map((name, index) => (
            <li key={index} className="flex h-8 shrink-0 items-center gap-2.5 text-sm text-gray-700">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {name}
            </li>
          ))}
          {items.length === 0 && <li className="text-center text-sm text-gray-400">아직 담긴 준비물이 없어요.</li>}
        </ul>

        {isAdded ? (
          <>
            <p className="mb-3 text-center text-sm font-semibold text-emerald-600">
              나의 체크리스트에 담았어요! 🎉
            </p>
            <div className="flex gap-2">
              <button
                onClick={onGoToChecklist}
                className="flex-1 transform rounded-2xl bg-[#0dabf2] py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#22afef]"
              >
                지금 바로 체크하기
              </button>
              <button
                onClick={onClose}
                aria-label="닫기"
                className="rounded-2xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-500 transition-colors hover:bg-gray-200"
              >
                X
              </button>
            </div>
          </>
        ) : (
          <>
            <label className="mb-1 block text-xs font-semibold text-gray-500">마감기한 (선택)</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="mb-4 w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <button
              onClick={() => onAdd(deadline || null)}
              disabled={isAdding}
              className="w-full transform rounded-2xl bg-[#0dabf2] py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#22afef] disabled:opacity-60 disabled:hover:scale-100"
            >
              {isAdding ? "담는 중..." : "내 리스트에 담기"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
