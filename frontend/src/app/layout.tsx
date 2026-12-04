import "./globals.css";

export const metadata = { title: "台灣歷史地圖", description: "在黏土風立體地圖上，瀏覽台灣各時代的事件、勢力範圍與原住民族分布" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" data-mode="normal">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* 各字型分開載入：其中一個失敗時不影響其他。離線時退回系統字型（PingFang TC、微軟正黑體） */}
        {/* 粉圓（Huninn）：圓潤的標題字，配合黏土風 */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Huninn&display=swap" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
