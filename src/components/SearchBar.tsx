"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="relative px-5 pb-3">
      <svg
        className="pointer-events-none absolute left-8 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-dark/60"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
      </svg>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder={placeholder ?? "어떤 상황을 준비 중이신가요? (예: 오사카, 공무원 시험)"}
        className="w-full rounded-2xl border border-brand-light bg-white py-3 pl-10 pr-4 text-sm text-gray-700 shadow-sm outline-none transition-all placeholder:text-gray-400 focus:border-brand focus:ring-2 focus:ring-brand/30"
      />
    </div>
  );
}
