import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { THEME_STORAGE_KEY } from "@/lib/constants";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "블로그 콘텐츠 생성기",
  description: "주제 하나로 제목·도입부·본문 개요·본문 초안을 한 번에 만드는 로컬 블로그 콘텐츠 생성기",
};

const themeInitScript = `
try {
  var t = window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
  document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
} catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={jetBrainsMono.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fastly.jsdelivr.net" />
        <link
          href="https://fastly.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
