import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Ashish AI Portfolio",
  description:
    "Editorial AI portfolio built with Next.js, FastAPI, Tailwind CSS, Framer Motion, and Supabase."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
