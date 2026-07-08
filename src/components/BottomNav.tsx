"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommunityIcon, HomeIcon, TemplateIcon } from "@/components/BottomNavIcons";

const TABS = [
  { href: "/", label: "홈", Icon: HomeIcon },
  { href: "/templates", label: "템플릿", Icon: TemplateIcon },
  { href: "/community", label: "커뮤니티", Icon: CommunityIcon },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 z-30 flex border-t border-brand-light/60 bg-white/95 backdrop-blur-md">
      {TABS.map(({ href, label, Icon }) => {
        const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-1 flex-col items-center gap-0.5 py-3 text-xs font-semibold transition-colors ${
              isActive ? "text-gray-900" : "text-gray-400"
            }`}
          >
            <Icon active={isActive} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
