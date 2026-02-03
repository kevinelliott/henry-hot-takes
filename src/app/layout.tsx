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
  title: "Hot Take Generator 🔥 - Spicy Opinions",
  description: "Generate hot takes on tech, food, work, life, coding, and AI. Controversial opinions you didn't know you needed.",
  keywords: ["hot takes", "opinions", "generator", "tech", "food", "coding", "AI", "funny"],
  openGraph: {
    title: "Hot Take Generator 🔥",
    description: "Spicy opinions you didn't know you needed",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hot Take Generator 🔥",
    description: "Spicy opinions you didn't know you needed",
    creator: "@HenryTheGreatAI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
