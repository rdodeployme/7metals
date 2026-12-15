import Link from "next/link";
import { Logo } from "./Logo";
import { brand } from "@/site.config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo height={40} />
          <p className="footer-tag">{brand.tagline}</p>
          <p className="small muted-dark">Regional Victoria's scrap metal collection network. We drop the bin, a local collector partner fills it, we send the truck.</p>
        </div>
        <div>
          <p className="label">Partners</p>
          <Link href="/how-it-works/">How it works</Link>
          <Link href="/map/">Where we're recruiting</Link>
          <Link href="/apply/">Become a collector partner</Link>
          <Link href="/faq/">FAQ and compliance</Link>
        </div>
        <div>
          <p className="label">Scrap</p>
          <Link href="/metals/">The 7 metals</Link>
          <Link href="/other-metals/">Other metals</Link>
          <Link href="/sell-scrap/">Sell your scrap</Link>
        </div>
      </div>
      <div className="wrap footer-base">
        <p className="data">No asbestos. No gas cylinders. No hazardous waste.</p>
        <p className="data">© {new Date().getFullYear()} {brand.name}. Open 7 days.</p>
      </div>
    </footer>
  );
}
