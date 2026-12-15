export const METALS = ["steel", "copper", "brass", "aluminium", "stainless", "lead", "batteries"] as const;
export type Metal = (typeof METALS)[number];

export const metalInfo: Record<Metal, { blurb: string; examples: string }> = {
  steel: { blurb: "The bulk of every bin. Heavy, common and always wanted.", examples: "Fencing, roofing iron, machinery, tanks, star pickets, car bodies" },
  copper: { blurb: "Small in the bin, big on the docket.", examples: "Cable and wire, pipe, hot water units, electric motor windings" },
  brass: { blurb: "Yellow, heavy and easy to miss in a shed clean-out.", examples: "Taps, valves, fittings, pump parts, radiators" },
  aluminium: { blurb: "Light to handle and quick to fill a bin.", examples: "Cans, window frames, ute trays, irrigation pipe, wheels" },
  stainless: { blurb: "A magnet won't stick to most of it. That's the test.", examples: "Dairy vats and pipework, sinks, benches, kitchen gear" },
  lead: { blurb: "Dense and worth keeping separate.", examples: "Flashing, wheel weights, old pipe, sinkers" },
  batteries: { blurb: "Every farm and workshop has a pile of them.", examples: "Car, truck, tractor and other lead-acid batteries" },
};

export const steps = [
  { title: "We drop the bin", body: "Put your hand up for your area. We bring the bins to your place and set them where a truck can reach." },
  { title: "You fill it", body: "This is your only job. Get the metal together in one place: locals bring it to you, or you do your own runs. Keep the seven metals apart as you go." },
  { title: "We send the truck", body: "Bin full, or a load stored and ready? Tell us. We send the truck, load it, take it away and weigh it, metal by metal." },
  { title: "We pay you", body: "You get 50% of the yard price on steel. Rates for copper, brass and the other metals are agreed with you." },
];

export const exclusions = ["Asbestos", "Hazardous waste"];

// Bigger items we take on top of the seven metals.
export const bigItems = ["Old vehicles and car bodies", "Boats", "Shipping containers", "Farm equipment", "Wire and cable", "Gas canisters (empty)"];

export const img = {
  hero: "hero-bin-pickup-farm-shed",
  bin: "bin-sorted-steel-shearing-shed",
  car: "car-body-batteries-paddock",
  ute: "collector-partner-ute-copper",
  tubs: "sorted-metals-in-tubs",
  truck: "truck-wimmera-road",
  docket: "weigh-docket-farm-driveway",
} as const;
