# 7metals website

Next.js (App Router) static export. `npm install`, `npm run dev`, `npm run build` (output in `out/`).

- **Name switch:** `site.config.ts`, the `NAME` constant (`"7metals"` or `"sevenmetals"`). Logo and every mention follow. Or set `NEXT_PUBLIC_BRAND_NAME` at build.
- **Forms:** set `FORM_ENDPOINT` in `site.config.ts` (or `NEXT_PUBLIC_FORM_ENDPOINT`) to a Zapier / Google Sheet webhook. Empty = preview mode, nothing is sent.
- **Sub-path hosting (GitHub Pages):** build with `NEXT_PUBLIC_BASE_PATH=/repo-name`.
- **Map data:** rebuild with `python3 -I scripts/pull-map.py` (radius set in that script, currently 200 km). `data/towns.json` and `data/runs.json` are public subsets of `/mnt/project-files/map/` (no scores or competitor data).
- Brand assets are copied from the 7metals brand kit into `public/brand/`.
