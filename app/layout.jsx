import React from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { LanguageProvider } from "../contexts/language-context"; // TO‘G‘RI IMPORT
import { LanguageSelector } from "../components/language-selector"; // Faqat tanlov uchun

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "KhonitCars - Premium Avtomobil Saloni",
  description:
    "O'zbekistondagi eng yaxshi avtomobil saloni. Yangi va ishlatilgan mashinalar, ijara xizmatlari va professional maslahatlar.",
  generator: "v0.dev",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <LanguageSelector />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
