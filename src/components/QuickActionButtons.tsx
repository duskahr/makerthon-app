"use client";

import Link from "next/link";

interface QuickActionButtonsProps {
  onCreateClick: () => void;
}

export function QuickActionButtons({ onCreateClick }: QuickActionButtonsProps) {
  return (
    <div className="grid grid-cols-3 gap-2 px-5 pb-5">
      <Link
        href="/templates"
        className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-light/70 py-4 text-xs font-bold text-brand-dark transition-transform duration-300 hover:scale-105"
      >
        <span className="text-xl">🗂️</span>
        템플릿 보러가기
      </Link>
      <Link
        href="/community"
        className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-light/70 py-4 text-xs font-bold text-brand-dark transition-transform duration-300 hover:scale-105"
      >
        <span className="text-xl">👥</span>
        커뮤니티 보러가기
      </Link>
      <button
        onClick={onCreateClick}
        className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-light/70 py-4 text-xs font-bold text-brand-dark transition-transform duration-300 hover:scale-105"
      >
        <span className="text-xl">✏️</span>
        직접 쓰기
      </button>
    </div>
  );
}
