import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "王坚 WAIC 2026｜让科学数据成为基础模型的原住民",
  description: "依据完整视频转写、现场报道与一手资料交叉核验的演讲整理稿和交互式逻辑地图。",
  icons: {
    icon: "./favicon.svg",
    shortcut: "./favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
