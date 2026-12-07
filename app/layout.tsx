import type { Metadata } from "next";
import { Bebas_Neue, Dancing_Script, Inter } from "next/font/google";

import { Header } from "@/components/Header";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  weight: "400",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal Portfolio",
};

type LayoutProps<Route extends string> = {
  children: React.ReactNode;
  params: Promise<any>;
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dancingScript.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
