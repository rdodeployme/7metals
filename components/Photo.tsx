import { asset } from "@/site.config";

export function Photo({ name, alt, ratio = "3 / 2", priority = false, sizes = "(min-width: 900px) 50vw, 100vw" }: { name: string; alt: string; ratio?: string; priority?: boolean; sizes?: string }) {
  const base = asset(`/brand/images/${name}`);
  return (
    <div className="photo" style={{ aspectRatio: ratio }}>
      <img src={`${base}-800.jpg`} srcSet={`${base}-800.jpg 800w, ${base}-1600.jpg 1600w`} sizes={sizes} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
