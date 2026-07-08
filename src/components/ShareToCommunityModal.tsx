"use client";

import { useState } from "react";

interface ShareToCommunityModalProps {
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (author: string) => void;
}

export function ShareToCommunityModal({ isSubmitting, onClose, onSubmit }: ShareToCommunityModalProps) {
  const [author, setAuthor] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(author.trim());
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <button aria-label="닫기" onClick={onClose} className="absolute inset-0 bg-gray-900/40 animate-fade-in" />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full animate-slide-up rounded-t-3xl bg-white p-6 pb-8 shadow-2xl"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-gray-200" />
        <h3 className="mb-1 text-base font-bold text-gray-800">커뮤니티에 공유하기</h3>
        <p className="mb-4 text-xs text-gray-500">
          지금 이 체크리스트를 커뮤니티 탭에 공개해서 다른 사람들이 담아갈 수 있게 해요.
        </p>

        <label className="mb-1 block text-xs font-semibold text-gray-500">작성자로 표시할 이름</label>
        <input
          autoFocus
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="익명의 준비러"
          className="mb-6 w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full transform rounded-2xl bg-[#0dabf2] py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#22afef] disabled:opacity-60 disabled:hover:scale-100"
        >
          {isSubmitting ? "공유하는 중..." : "공유하기"}
        </button>
      </form>
    </div>
  );
}
