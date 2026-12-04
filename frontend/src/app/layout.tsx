import "./globals.css";
import DeferredFonts from "@/components/DeferredFonts";

export const metadata = { title: "台灣歷史地圖", description: "在黏土風立體地圖上，瀏覽台灣各時代的事件、勢力範圍與原住民族分布" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" data-mode="normal">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* 字型（粉圓 Huninn、Noto Sans TC）改由 DeferredFonts 在島出現、瀏覽器閒下來後才載入。
            原本放在這裡：約 36 個 CJK 字型檔在首頁畫出後同時到達，換字型的重排是手機上最長的任務。 */}
      </head>
      <body>{children}<DeferredFonts /></body>
    </html>
  );
}
