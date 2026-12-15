// 7metals metal icons. 48px grid, 2.5px stroke, inherits text colour. From the brand kit.
import type { ReactElement, SVGProps } from "react";
import type { Metal } from "@/lib/content";

const paths: Record<Metal, ReactElement> = {
  steel: (<><path d="M9 8h30v7H28v18h11v7H9v-7h11V15H9z" /></>),
  copper: (<><circle cx="22" cy="21" r="15" /><circle cx="22" cy="21" r="6" /><path d="M22 10.500A10.500 10.500 0 0 1 32.500 21M11.500 21A10.500 10.500 0 0 0 22 31.500" /><path d="M22 36h21v5" /></>),
  brass: (<><path d="M15 8h14M22 8v8" /><path d="M6 16h24a10 10 0 0 1 10 10v5h-9v-5a1 1 0 0 0-1-1H6z" /><path d="M35.500 37v3" /></>),
  aluminium: (<><path d="M14 13l3-6h14l3 6v24l-3 4H17l-3-4z" /><path d="M14 13h20M14 37h20" /><path d="M20 20v10" /></>),
  stainless: (<><path d="M9 21h30v13a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5z" /><path d="M9 25H4M39 25h5" /><path d="M12 21c0-5 5-8.500 12-8.500S36 16 36 21" /><path d="M24 12.500V9" /></>),
  lead: (<><path d="M6 38l5-13h22l5 13z" /><path d="M11 25l5-9h22l-5 9" /><path d="M38 16l5 13-5 9" /></>),
  batteries: (<><path d="M6 17h36v22H6z" /><path d="M12 17v-6h7v6M29 17v-6h7v6" /><path d="M12.500 28h6M15.500 25v6M29.500 28h6" /></>),
};

export function MetalIcon({ metal, size = 48, ...props }: { metal: Metal; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {paths[metal]}
    </svg>
  );
}
