import { asset } from "@/site.config";

// Both lockups are rendered; CSS shows the one that matches <html data-name>, which the
// name switch sets (see components/NameSwitch.tsx). The default follows brand.name in site.config.ts.
const lockups = [
  { name: "7metals", cls: "n7", ratio: 580 / 166 },
  { name: "sevenmetals", cls: "nseven", ratio: 914 / 166 },
] as const;

export function Logo({ tone = "reversed", height = 44 }: { tone?: "reversed" | "colour"; height?: number }) {
  return (
    <>
      {lockups.map((l) => (
        <img key={l.name} className={`logo ${l.cls}`} src={asset(`/brand/logos/${l.name}-logo-${tone === "reversed" ? "colour-reversed" : "colour"}.svg`)} alt={l.name} height={height} width={Math.round(height * l.ratio)} />
      ))}
    </>
  );
}

// The brand name in running text. Follows the name switch.
export function BrandName() {
  return (<><span className="n7">7metals</span><span className="nseven">sevenmetals</span></>);
}
