import "./globals.css";

export const metadata = { title: "Q版台灣歷史", description: "Q版3D台灣歷史互動網站" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" data-mode="normal">
      <body>{children}</body>
    </html>
  );
}
