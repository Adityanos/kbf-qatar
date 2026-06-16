import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kerala Business Forum Qatar | KBF Qatar",
    template: "%s | KBF Qatar",
  },
  description:
    "Kerala Business Forum Qatar (KBF Qatar) is a professional forum for businesspeople and entrepreneurs of Kerala origin in Qatar. Join us for networking, training, and community growth.",
  keywords: [
    "Kerala Business Forum Qatar",
    "KBF Qatar",
    "Kerala entrepreneurs Qatar",
    "Kerala business community Doha",
    "business networking Qatar",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kbfqatar.com",
    siteName: "Kerala Business Forum Qatar",
    title: "Kerala Business Forum Qatar | KBF Qatar",
    description:
      "Professional forum for Kerala businesspeople and entrepreneurs in Qatar.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <TopBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
