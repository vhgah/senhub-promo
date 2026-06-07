# SenHub — Promo Video (Remotion)

Video giới thiệu tính năng app SenHub, dựng bằng [Remotion](https://remotion.dev) (render MP4 thật bằng React).

## Yêu cầu
- Node.js >= 18 (khuyến nghị 20+)
- Lần render đầu Remotion sẽ tự tải Chromium headless (~1 lần)

## Cài đặt
```bash
npm install
```

## Xem trước (Preview Studio)
```bash
npm start
```
Mở trình duyệt, chỉnh sửa real-time.

## Render ra MP4
```bash
npm run build
# file xuất ra: out/senhub-promo.mp4
```

## Sửa nội dung
Tất cả text / màu / thời lượng / ảnh nằm trong **`src/config.ts`** — không cần đụng code khác.

### Chèn ảnh của bạn
1. Bỏ ảnh vào thư mục `public/` (vd `public/feature1.png`)
2. Trong `src/config.ts`, sửa field `image` của feature tương ứng:
   ```ts
   { index: "01", title: "...", image: "feature1.png", ... }
   ```
3. Để trống `image: ""` → hiện khung placeholder.

### Đổi kích thước video
Trong `src/config.ts`, sửa `VIDEO`:
- Ngang (mặc định): `{ width: 1920, height: 1080 }`
- Vuông: `{ width: 1080, height: 1080 }`
- Dọc (Reels/TikTok/Shorts): `{ width: 1080, height: 1920 }`

> Lưu ý: layout feature đang là split ngang. Nếu chuyển sang dọc, mở `src/scenes/FeatureScene.tsx` đổi `flexDirection: "row"` → `"column"`.

## Cấu trúc
```
src/
  config.ts            <- SỬA Ở ĐÂY (text, màu, ảnh, kích thước)
  fonts.ts             Bricolage Grotesque + Sora
  Root.tsx             đăng ký composition
  index.ts             entry point
  SenHubPromo.tsx      ghép các scene
  components/
    Background.tsx     nền gradient động + grain
    MediaPlaceholder.tsx  khung ảnh / placeholder
    anim.ts            helper fade + spring
  scenes/
    HookScene.tsx      mở đầu
    BrandScene.tsx     reveal tên app
    FeatureScene.tsx   1 tính năng (dùng lại 4 lần)
    CtaScene.tsx       kêu gọi cuối
public/                <- bỏ ảnh của bạn vào đây
```

Video dài ~25s (750 frames @ 30fps).
