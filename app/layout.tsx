import "./globals.css";
import type { Metadata } from "next";
import { Inter, Noto_Sans_Ethiopic } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "700"],
  variable: "--font-ethiopic",
});

export const metadata: Metadata = {
  title: "Agelgay | National Public Service AI",
  description: "AI-powered national public service information system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
  }) {
  return (
    <html lang="en" className={`${inter.variable} ${ethiopic.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
