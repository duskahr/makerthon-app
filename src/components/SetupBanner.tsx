export function SetupBanner({ message }: { message: string }) {
  return (
    <div className="mx-5 mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-700">
      ⚠️ {message}
    </div>
  );
}
