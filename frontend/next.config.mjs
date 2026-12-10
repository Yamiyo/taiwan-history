const isDev = process.env.NODE_ENV === "development";

/**
 * 內容安全政策。
 * script-src 用 'unsafe-inline'：Next.js 用行內 script 傳遞 RSC 資料與啟動程式，沒有 nonce 就需要它。
 *   不改用 nonce：nonce 會讓每個頁面變成每次請求動態產生（無法靜態輸出與快取），拖慢首頁。
 *   此站沒有使用者輸入、沒有登入、不渲染外部 HTML，行內 script 的風險低。
 *   shortcut: 若之後有使用者內容，改用 nonce 或 hash（見 Next.js 文件 content-security-policy）。
 * style-src 'unsafe-inline'：React 的 style 屬性與 Next.js 行內樣式；另加 Google Fonts 樣式表。
 * img-src：照片網址在 commons.wikimedia.org，會轉址到 thumb.wikimedia.org（實測；轉址經過的每個主機都要列入），upload.wikimedia.org 保留給原圖。
 * connect-src 'self'：目前只有同源的資料與 Worker；沒有其他連線。
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://commons.wikimedia.org https://upload.wikimedia.org https://thumb.wikimedia.org",
  "font-src 'self' https://fonts.gstatic.com",
  "worker-src 'self' blob:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// 沒有加 HSTS：現在只在本機 http。部署到 https 時再加 Strict-Transport-Security。
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
export default {
  output: "standalone",
  reactStrictMode: true,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};
