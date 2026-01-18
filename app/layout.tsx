import type { Metadata } from "next";
import { Baloo_2, Comic_Neue } from "next/font/google";
import "../app/globals.css";

const baloo2 = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const comicNeue = Comic_Neue({
  variable: "--font-comic-neue",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "MotoPrep - 摩托车驾驶考试学习平台",
  description: "通过练习题、模拟考试、教学视频和附近驾校资源，轻松掌握摩托车驾驶考试。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body
        className={`${baloo2.variable} ${comicNeue.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
