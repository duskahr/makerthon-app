import Link from "next/link";
import { CATEGORY_EMOJI, SOURCE_LABEL, type MyListWithProgress } from "@/lib/types";

interface MyListCardProps {
  list: MyListWithProgress;
  onDelete: (list: MyListWithProgress) => void;
}

const SOURCE_STYLE: Record<MyListWithProgress["source"], string> = {
  custom: "bg-emerald-50 text-emerald-600",
  template: "bg-brand-light text-brand-dark",
  community: "bg-amber-50 text-amber-600",
};

export function MyListCard({ list, onDelete }: MyListCardProps) {
  const percent = list.progress;

  return (
    <div className="relative flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md">
      <Link href={`/checklist/${list.id}`} className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-light text-2xl">
          {CATEGORY_EMOJI[list.category]}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-gray-800">{list.title}</p>
          <div className="mb-1.5 flex items-center gap-1.5">
            <span className="text-xs text-gray-400">{list.category}</span>
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${SOURCE_STYLE[list.source]}`}>
              {SOURCE_LABEL[list.source]}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-brand-light">
              <div
                className="h-1.5 rounded-full bg-brand transition-all duration-500 ease-out"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="shrink-0 text-xs font-bold text-brand-deep">{Math.round(percent)}%</span>
          </div>
        </div>
      </Link>
      <button
        onClick={() => onDelete(list)}
        aria-label="체크리스트 삭제"
        className="shrink-0 rounded-full p-2 text-gray-300 transition-colors hover:bg-red-50 hover:text-red-500"
      >
        🗑️
      </button>
    </div>
  );
}
