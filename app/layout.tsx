import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { asset, brand } from "@/site.config";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  robots: { index: false, follow: false }, // remove at launch

  title: { default: `${brand.name} | We drop the bin. You fill it. We pay you.`, template: `%s | ${brand.name}` },
  description: "Become a scrap metal collector partner in regional Victoria. We supply the bins and send the truck. You're paid 50% of the yard price on steel, with rates on other metals agreed with you. Open 7 days.",
  icons: { icon: [{ url: asset("/brand/favicon/icon.svg"), type: "image/svg+xml" }, { url: asset("/brand/favicon/icon-32.png"), sizes: "32x32" }], apple: asset("/brand/favicon/icon-180.png") },
  openGraph: { title: `${brand.name}. ${brand.tagline}`, description: "We drop the bin. You fill it. We pay you.", images: [asset("/brand/images/hero-bin-pickup-farm-shed-1600.jpg")] },
};
export const viewport: Viewport = { themeColor: "#14171A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
