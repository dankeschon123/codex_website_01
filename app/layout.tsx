import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "行野 XINGYE · 发现下一段心之所向",
  description: "行野是一份关于目的地、风景与生活方式的旅行灵感指南。",
  openGraph: {
    title: "行野 XINGYE · 发现下一段心之所向",
    description: "把想去的地方，变成正在路上的地方。",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "行野 XINGYE · 发现下一段心之所向",
    description: "一份关于目的地、风景与生活方式的旅行灵感指南。",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
