import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hanif Memon — Full Stack Web Developer",
  description:
    "Portfolio of Hanif Memon, a Full Stack Web Developer specializing in Next.js, TypeScript, and modern web technologies. Explore beginner to advanced projects.",
  keywords: [
    "Hanif Memon",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Hanif Memon" }],
  openGraph: {
    title: "Hanif Memon — Full Stack Web Developer",
    description:
      "Portfolio showcasing full-stack web development projects from beginner to advanced level.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hanif Memon — Full Stack Web Developer",
    description:
      "Portfolio showcasing full-stack web development projects from beginner to advanced level.",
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
