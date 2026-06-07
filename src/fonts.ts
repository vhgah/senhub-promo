import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadSora } from "@remotion/google-fonts/Sora";

const { fontFamily: bricolage } = loadBricolage();
const { fontFamily: sora } = loadSora();

// Display font: dùng cho tiêu đề lớn
export const DISPLAY = bricolage;
// Body font: dùng cho label / mô tả
export const BODY = sora;
