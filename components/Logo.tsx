import { asset, brand } from "@/site.config";

// The only place the logo file is chosen. It follows brand.name in site.config.ts.
export function Logo({ tone = "reversed", height = 44 }: { tone?: "reversed" | "colour"; height?: number }) {
  const file = `${brand.name}-logo-${tone === "reversed" ? "colour-reversed" : "colour"}.svg`;
  const ratio = brand.name === "7metals" ? 580 / 166 : 914 / 166;
  return <img className="logo" src={asset(`/brand/logos/${file}`)} alt={brand.name} height={height} width={Math.round(height * ratio)} />;
}
