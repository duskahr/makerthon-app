import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
  label?: string;
  /** logo_text.png의 두껍고 둥근 워드마크 느낌을 텍스트로 재현한 브랜드 로고타입 (홈 탭 전용). */
  brand?: boolean;
}

export function Header({ label, brand }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#f7fcff]/90 px-5 pt-5 pb-3 backdrop-blur-md">
      <Link href="/" className="inline-flex items-center gap-2">
        <Image src="/logo_icon.png" alt="챙겨" width={36} height={36} priority />
        {brand && (
          <span
            className="bg-gradient-to-br from-brand to-brand-dark bg-clip-text pr-1 text-[26px] font-black leading-none text-transparent"
            style={{ filter: "drop-shadow(0 1px 1px rgba(14,130,217,0.25))" }}
          >
            챙겨
          </span>
        )}
        {label && !brand && (
          <>
            <span className="h-4 w-px bg-gray-300" aria-hidden />
            <span className="text-base font-bold text-brand-dark">{label}</span>
          </>
        )}
      </Link>
    </header>
  );
}
