import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Prompt Packs — Curated AI Image Prompts for Midjourney, DALL-E & More",
  description: "Stop guessing. Get curated packs of 50+ AI image prompts for specific niches — Fantasy Art, Product Photography, Portraits and more. Works with Midjourney, DALL-E 3, and Stable Diffusion.",
  keywords: ["AI image prompts", "Midjourney prompts", "DALL-E prompts", "Stable Diffusion prompts", "prompt packs", "AI art prompts"],
  openGraph: {
    title: "AI Prompt Packs — Curated AI Image Prompts",
    description: "150+ expertly crafted AI image prompts per month. Copy-paste ready for any AI image generator.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
