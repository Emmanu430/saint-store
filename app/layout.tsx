import type { Metadata } from "next";
import { Inter, UnifrakturCook, Germania_One } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { Permanent_Marker } from "next/font/google";
import WhatsAppFab from "@/components/WhatsAppFab";
import ScrollProgress from "@/components/ScrollProgress";
import HaloCursor from "@/components/HaloCursor";
import RadioPlayer from "@/components/RadioPlayer";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const marker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-permanent-marker",
});

const germania = Germania_One({
  variable: "--font-germania",
  weight: "400",
  subsets: ["latin"],
});

const unifraktur = UnifrakturCook({
  variable: "--font-unifraktur",
  weight: "700",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SAINT - The Motion Never Ends",
  description: "Faith. Grind. Purpose. Motion. Legacy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${unifraktur.variable} ${germania.variable} antialiased ${marker.variable}`}>
  <Providers>
    <ScrollProgress /> 
    <HaloCursor />
    <Navbar />
    <div className="pb-20">{children}</div>
    <Footer />
    <WhatsAppFab />
    <RadioPlayer />
  </Providers>
</body>
    </html>
  );
}