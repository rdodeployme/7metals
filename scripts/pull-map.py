# Rebuilds the public map data from the project map files. Run: python3 -I scripts/pull-map.py [map_dir]
# Only towns within RADIUS_KM (road) of Geelong are published; scores and competitor data are left out.
import json, sys
RADIUS_KM = 200
src = sys.argv[1] if len(sys.argv) > 1 else "/mnt/project-files/map/"
towns = [t for t in json.load(open(src + "/towns.json")) if t["road_km"] <= RADIUS_KM]
keep = {t["name"]: t for t in towns}
json.dump([{k: t[k] for k in ("name", "lat", "lon", "lga", "road_km", "tier", "run")} for t in towns], open("data/towns.json", "w"))
runs = []
for r in json.load(open(src + "/runs.json")):
    stops = [s for s in r["stops"] if s in keep]
    if not stops: continue
    path = [r["path"][0]] + [[keep[s]["lat"], keep[s]["lon"]] for s in stops]
    runs.append({"id": r["id"], "name": r["name"], "desc": r["desc"], "stops": stops, "path": path,
                 "launch_stops": sum(1 for s in stops if keep[s]["tier"] == "launch")})
json.dump(runs, open("data/runs.json", "w"))
print(len(towns), "towns,", len(runs), "runs")
