import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HR Rihanna - GOR Badminton & Cafe Tiban",
  description: "Arena Badminton Terbaik di Tiban & Kuliner Autentik di Rihanna Cafe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} bg-background-light dark:bg-background-dark font-display text-charcoal dark:text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
