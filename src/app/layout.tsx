import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "챙겨 | 지금 이거, 챙겨!",
  description:
    "상황별 준비물 템플릿부터 커뮤니티 리스트 담기까지, 나만의 완벽한 준비물 체크리스트 챙겨.",
  icons: { icon: "/logo_icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0dabf2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-[#eaf7ff]">
        {/* `transform` creates a CSS containing block, so fixed-position children
            (FAB, bottom sheets, modals) stay scoped to this app frame instead of
            the full browser viewport on wide desktop screens. */}
        <div className="transform mx-auto min-h-screen w-full max-w-md bg-[#f7fcff] shadow-2xl shadow-brand-dark/10">
          {children}
        </div>
      </body>
    </html>
  );
}
