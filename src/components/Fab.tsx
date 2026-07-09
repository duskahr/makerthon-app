"use client";

interface FabProps {
  onClick: () => void;
  label: string;
  icon?: string;
  disabled?: boolean;
}

export function Fab({ onClick, label, icon = "✏️", disabled }: FabProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="fixed bottom-24 right-5 z-40 flex items-center gap-1.5 rounded-2xl bg-[#0dabf2] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-brand/40 transition-all duration-300 hover:scale-105 hover:bg-[#22afef] disabled:opacity-60 disabled:hover:scale-100"
    >
      <span className="text-base leading-none">{icon}</span> {label}
    </button>
  );
}
