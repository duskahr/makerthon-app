"use client";

import { useState } from "react";

interface AddItemModalProps {
  onClose: () => void;
  onSubmit: (name: string) => void;
}

export function AddItemModal({ onClose, onSubmit }: AddItemModalProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim());
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <button
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-gray-900/40 animate-fade-in"
      />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full animate-slide-up rounded-t-3xl bg-white p-6 pb-8 shadow-2xl"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-gray-200" />
        <h3 className="mb-4 text-base font-bold text-gray-800">내 아이템 추가하기</h3>

        <label className="mb-1 block text-xs font-semibold text-gray-500">준비물 이름</label>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="예: 보조배터리"
          className="mb-6 w-full rounded-2xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />

        <button
          type="submit"
          className="w-full transform rounded-2xl bg-[#0dabf2] py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#22afef]"
        >
          추가하기
        </button>
      </form>
    </div>
  );
}
