import type { Metadata } from "next";
import { Cormorant_Garamond, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RibbonFlow from "@/components/RibbonFlow";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-shippori",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aria | Wedding Produce — フェミニン・ニュアンス",
  description:
    "おふたりだけの物語を、いちばん美しいかたちで。人生最高の瞬間を包み込むウエディング・プロデュースチーム Aria。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${cormorant.variable} ${shippori.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden">
        {/* 全画面の背景アンビエント・リボン */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <RibbonFlow
            variant="ambient"
            className="absolute left-0 top-[12vh] h-[40vh] w-full"
          />
          <RibbonFlow
            variant="ambient"
            className="absolute left-0 top-[58vh] h-[40vh] w-full"
          />
        </div>

        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
