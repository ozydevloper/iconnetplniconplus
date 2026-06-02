import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/header";
import Banner from "@/components/layout/banner";
import PriceRegion from "@/components/layout/priceRegions";
import QnA from "@/components/layout/qna";
import SyaratDanKetentuan from "@/components/common/syaratNketentuan";
import Footer from "@/components/layout/footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PromoPahe from "@/components/layout/promoPahe";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ICONNET",
  description:
    "Mau internet cepat, stabil, dan harga terjangkau? IconNet hadir untuk memberikan solusi internet terbaik di rumah dan bisnismu! SEMUA MAKIN MUDAH",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        outfit.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <WhatsAppButton />
        <Banner />
        <PriceRegion />
        <PromoPahe />
        <SyaratDanKetentuan />
        <QnA />
        <Footer />
        {children}
      </body>
    </html>
  );
}
