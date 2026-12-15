# Rebuilds the public map data from the project map files. Run: python3 -I scripts/pull-map.py [map_dir]
# Uses the map data's `site_tier`: "launch" (100 km pilot), "phase2" (200 km), "later" (300 km).
# Towns with site_tier null are on hold or beyond 300 km and are not published.
# Scores, hold reasons and competitor data are left out.
import json, sys
src = sys.argv[1] if len(sys.argv) > 1 else "/mnt/project-files/map/"
towns = [t for t in json.load(open(src + "/towns.json")) if t.get("site_tier")]
keep = {t["name"]: t for t in towns}
json.dump([{"name": t["name"], "lat": t["lat"], "lon": t["lon"], "lga": t["lga"], "road_km": t["road_km"], "tier": t["site_tier"], "run": t.get("run")} for t in towns], open("data/towns.json", "w"))
runs = []
for r in json.load(open(src + "/runs.json")):
    stops = [s for s in r["stops"] if s in keep]
    if not stops: continue
    home = r["path"][0]
    path = [home] + [[keep[s]["lat"], keep[s]["lon"]] for s in stops] + ([home] if r.get("pilot") else [])
    runs.append({"id": r["id"], "name": r["name"], "desc": r.get("desc", ""), "stops": stops, "path": path,
                 "launch_stops": sum(1 for s in stops if keep[s]["site_tier"] == "launch")})
json.dump(runs, open("data/runs.json", "w"))
print(len(towns), "towns,", len(runs), "runs")
