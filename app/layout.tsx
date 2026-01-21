import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const satoshi = localFont({
  src: [
    {
      path: "../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mechanify | Private AI System for Auto Shop Repair Manuals",
  description: "We build private AI systems that let your auto shop team search and chat with your own repair manuals—accurately, securely, and with full source references.",
  keywords: "auto shop AI, repair manual AI, private AI system, automotive documentation, technician tools, diagnostic AI",
  openGraph: {
    title: "Mechanify | Private AI System for Auto Shop Repair Manuals",
    description: "We build private AI systems that let your auto shop team search and chat with your own repair manuals—accurately, securely, and with full source references.",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${satoshi.variable} ${inter.variable}`}>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
