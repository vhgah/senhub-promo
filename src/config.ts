// =============================================================
//  SENHUB PROMO — EDIT EVERYTHING HERE
//  Sửa text, màu, ảnh ở file này. Không cần đụng vào code khác.
// =============================================================

export const COLORS = {
  ink: "#0A0D14",        // nền chính (background)
  inkSoft: "#11151F",    // nền phụ
  white: "#F6F4EF",      // chữ chính
  muted: "#8E97A8",      // chữ phụ / mô tả
  coral: "#FF6A3D",      // accent chính
  amber: "#FFB23E",      // accent gradient
  mint: "#4ADE9E",       // accent cho CTA (gợi tông Shopify)
};

// Tốc độ video: 30 khung hình / giây
export const FPS = 30;

// ----- HOOK (mở đầu) -----
export const HOOK = {
  kicker: "PRINT ON DEMAND, REIMAGINED",
  line1: "Running a POD store",
  line2: "shouldn't need a",
  highlight: "design team.",
  durationInFrames: 75,
};

// ----- BRAND (giới thiệu tên app) -----
export const BRAND = {
  name: "SenHub",
  tagline: "AI Print on Demand  ·  for Shopify",
  durationInFrames: 90,
};

// ----- FEATURES (mỗi tính năng 1 cảnh) -----
// image: tên file ảnh bạn bỏ vào thư mục public/ (vd "feature1.png").
//        Để trống "" -> hiện khung placeholder để bạn biết chỗ chèn ảnh.
export const FEATURES = [
  {
    index: "01",
    title: "AI design generation",
    desc: "Type a prompt. Get print-ready art in seconds — no designer needed.",
    image: "assets/ai-design-generate.webp",
    accent: "#FF6A3D",
    durationInFrames: 120,
  },
  {
    index: "02",
    title: "Auto mockups",
    desc: "High-resolution product mockups, generated instantly. Zero manual work.",
    image: "assets/auto-mockup.webp",
    accent: "#FFB23E",
    durationInFrames: 120,
  },
  {
    index: "03",
    title: "Live personalization",
    desc: "Let customers customize products — name, text, color — before they buy.",
    image: "assets/live-personalization.webp",
    accent: "#5AA9FF",
    durationInFrames: 120,
  },
  {
    index: "04",
    title: "Global fulfillment",
    desc: "Fast production and worldwide delivery, built right into your store.",
    image: "assets/global-fulfillment.webp",
    accent: "#4ADE9E",
    durationInFrames: 120,
  },
];

// ----- CTA (kêu gọi cuối video) -----
export const CTA = {
  headline: "Free to install",
  sub: "on the Shopify App Store",
  url: "apps.shopify.com/senhub-global-pod",
  durationInFrames: 105,
};

// Kích thước video. Đổi sang 1080x1080 (vuông) hoặc 1080x1920 (dọc) nếu cần.
export const VIDEO = {
  width: 1920,
  height: 1080,
};
