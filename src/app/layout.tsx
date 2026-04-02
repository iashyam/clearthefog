import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clear the Fog",
  description: "A minimal, calm web application for emotional wellbeing reflection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} min-h-screen antialiased bg-neutral-50 text-neutral-700 selection:bg-teal-100/50`}
    >
      <body className="min-h-screen font-sans max-w-xl mx-auto px-6 py-12 md:py-24 flex flex-col items-center">
        {children}
      </body>
    </html>
  );
}
