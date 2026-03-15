import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pagani Zonda | Cinematic Experience",
  description: "A hyper-premium, cinematic scrollytelling landing page for the Pagani Zonda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} antialiased bg-pagani-bg text-pagani-metallic min-h-screen selection:bg-pagani-bronze selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
