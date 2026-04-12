import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZIM Rent a Car Beograd | Iznajmljivanje automobila",
  description:
    "ZIM rent a car Beograd - iznajmljivanje automobila od 22€/dan. Aerodrom Nikola Tesla, neograničena kilometraža, full kasko. Osnovan 2002.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
