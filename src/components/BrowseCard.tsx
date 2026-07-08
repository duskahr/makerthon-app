import { CATEGORY_EMOJI, type Category } from "@/lib/types";

interface BrowseCardProps {
  title: string;
  category: Category;
  author?: string;
  scrapCount?: number;
  onClick: () => void;
}

export function BrowseCard({ title, category, author, scrapCount, onClick }: BrowseCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex w-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
    >
      <div className="relative flex aspect-square w-full items-center justify-center bg-brand-light/60 text-5xl">
        {CATEGORY_EMOJI[category]}
        {typeof scrapCount === "number" && (
          <span
            title={`${scrapCount}명이 이 리스트를 담아갔어요`}
            className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-bold text-brand-dark shadow-sm"
          >
            <span aria-hidden>🎒</span>
            {scrapCount}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="line-clamp-2 text-sm font-bold text-gray-800">{title}</p>
        {author && <p className="text-xs text-gray-400">작성자: {author}</p>}
      </div>
    </button>
  );
}
