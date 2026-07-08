"use client";

import { useState } from "react";
import { CATEGORY_EMOJI, CATEGORY_ORDER, type Category } from "@/lib/types";

interface CreateListModalProps {
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (title: string, category: Category) => void;
}

export function CreateListModal({ isSubmitting, onClose, onSubmit }: CreateListModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("일상");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title.trim(), category);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <button aria-label="닫기" onClick={onClose} className="absolute inset-0 bg-gray-900/40 animate-fade-in" />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full animate-slide-up rounded-t-3xl bg-white p-6 pb-8 shadow-2xl"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-gray-200" />
        <h3 className="mb-4 text-base font-bold text-gray-800">새 체크리스트 직접 쓰기</h3>

        <label className="mb-1 block text-xs font-semibold text-gray-500">리스트 제목</label>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="예: 이사 준비물"
          className="mb-4 w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />

        <label className="mb-1 block text-xs font-semibold text-gray-500">카테고리</label>
        <div className="mb-6 flex flex-wrap gap-2">
          {CATEGORY_ORDER.map((key) => (
            <button
              type="button"
              key={key}
              onClick={() => setCategory(key)}
              className={`rounded-2xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                category === key ? "bg-brand text-white shadow-sm shadow-brand/30" : "bg-brand-light/70 text-brand-dark"
              }`}
            >
              {CATEGORY_EMOJI[key]} {key}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full transform rounded-2xl bg-[#0dabf2] py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#22afef] disabled:opacity-60 disabled:hover:scale-100"
        >
          {isSubmitting ? "만드는 중..." : "만들기"}
        </button>
      </form>
    </div>
  );
}
