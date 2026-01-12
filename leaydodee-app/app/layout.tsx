import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MemberProvider } from "@/context/MemberContext";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LeayDoDee Studio",
  description: "Hybrid Content & Member Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-gray-100`}>
        <LanguageProvider>
          <MemberProvider>
            {children}
          </MemberProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
