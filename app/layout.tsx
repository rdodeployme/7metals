import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { StickyCta } from "@/components/StickyCta";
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

// Name preview: applies the visitor's saved choice of name before first paint and keeps the tab title in step.
const nameScript = `(function(){var d=document,e=d.documentElement,k="brand-name",o=["7metals","sevenmetals"];
function cur(){return e.dataset.name||"${brand.name}"}
function fix(){var n=cur(),w=n===o[0]?o[1]:o[0];if(d.title.indexOf(w)>-1)d.title=d.title.split(w).join(n)}
try{var s=localStorage.getItem(k);if(o.indexOf(s)>-1)e.dataset.name=s}catch(x){}
var m=new MutationObserver(fix);m.observe(d.head,{subtree:true,childList:true,characterData:true});m.observe(e,{attributes:true,attributeFilter:["data-name"]});
d.addEventListener("DOMContentLoaded",fix)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" data-name={brand.name} suppressHydrationWarning className={`${archivo.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: nameScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <Motion />
      </body>
    </html>
  );
}
