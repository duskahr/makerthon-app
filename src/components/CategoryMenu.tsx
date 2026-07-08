"use client";

import { useRef } from "react";
import { CATEGORY_EMOJI, CATEGORY_ORDER, type Category } from "@/lib/types";

interface CategoryMenuProps {
  active: Category | "all";
  onChange: (value: Category | "all") => void;
}

export function CategoryMenu({ active, onChange }: CategoryMenuProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function handleWheel(e: React.WheelEvent<HTMLDivElement>) {
    // 데스크톱 마우스 휠(세로 스크롤)을 가로 스크롤로 변환해 스와이프하지 않아도 넘길 수 있게 한다.
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && scrollRef.current) {
      scrollRef.current.scrollLeft += e.deltaY;
    }
  }

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        onWheel={handleWheel}
        className="scrollbar-hide flex touch-pan-x gap-2 overflow-x-auto px-5 pb-4"
      >
        <Chip label="전체" emoji="🗂️" isActive={active === "all"} onClick={() => onChange("all")} />
        {CATEGORY_ORDER.map((category) => (
          <Chip
            key={category}
            label={category}
            emoji={CATEGORY_EMOJI[category]}
            isActive={active === category}
            onClick={() => onChange(category)}
          />
        ))}
      </div>
      {/* 오른쪽에 더 넘길 카테고리가 있다는 걸 알려주는 페이드 힌트 */}
      <div className="pointer-events-none absolute right-0 top-0 h-[calc(100%-1rem)] w-8 bg-gradient-to-l from-[#f7fcff] to-transparent" />
    </div>
  );
}

function Chip({
  label,
  emoji,
  isActive,
  onClick,
}: {
  label: string;
  emoji: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
        isActive
          ? "bg-brand text-white shadow-md shadow-brand/30"
          : "bg-brand-light/70 text-brand-dark hover:bg-brand-light"
      }`}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </button>
  );
}
