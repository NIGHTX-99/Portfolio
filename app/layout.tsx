import type { Metadata } from "next";
import { Bebas_Neue, Dancing_Script, Inter } from "next/font/google";

<<<<<<< HEAD
import { Header } from "@/components/Header";
=======
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Aashutosh Chaudhary",
  description: "Portfolio of Aashutosh Chaudhary",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dancingScript.variable} ${inter.variable} h-full`}
    >
<<<<<<< HEAD
      <body className="min-h-full font-sans antialiased">
        <Header />
        {children}
      </body>
=======
      <body className="min-h-full font-sans antialiased">{children}</body>
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
    </html>
  );
}
