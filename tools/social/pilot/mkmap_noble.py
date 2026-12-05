#!/usr/bin/env python3
"""Maps for the noble rot reel (shared code with mkmap_malbec.py), from Natural Earth (public domain, 1:10m): writes tools/social/pilot/noblemap.js.
usage: mkmap_malbec.py <folder with the Natural Earth GeoJSON files>
  ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe
Three boxes, each in its own drawing units (x right, y down):
  fr  south-west France and the Channel: countries, the Lot department, the Lot / Garonne / Dordogne rivers, towns,
      the old wine route Cahors -> down the Lot and the Garonne -> Bordeaux -> by sea -> London
  w   the Atlantic from France to Argentina: land, France, Argentina, the Mendoza province, a journey arc
  ar  Mendoza at the foot of the Andes: Argentina, Chile, the Mendoza province, the Andes ridge (the border), towns"""
import json, math, os, sys
from shapely.geometry import shape, box, LineString, MultiLineString, Polygon, MultiPolygon, mapping
from shapely.ops import unary_union

NE = sys.argv[1]
def load(n): return json.load(open(os.path.join(NE, n + '.geojson'), encoding='utf8'))['features']
COUNTRIES, ADM1 = load('ne_10m_admin_0_countries'), load('ne_10m_admin_1_states_provinces')
RIV, RIVEU = load('ne_10m_rivers_lake_centerlines'), load('ne_10m_rivers_europe')

class Box:
    def __init__(s, lon0, lon1, lat0, lat1, width, coslat=None):
        s.lon0, s.lon1, s.lat0, s.lat1, s.W = lon0, lon1, lat0, lat1, width
        s.k = math.cos(math.radians((lat0 + lat1) / 2)) if coslat is None else coslat
        s.sx = width / ((lon1 - lon0) * s.k); s.H = round((lat1 - lat0) * s.sx)
        s.clip = box(lon0 - 1, lat0 - 1, lon1 + 1, lat1 + 1)
    def xy(s, lon, lat): return [round((lon - s.lon0) * s.k * s.sx, 1), round((s.lat1 - lat) * s.sx, 1)]
    def path(s, geom, tol):
        g = geom.intersection(s.clip).simplify(tol, preserve_topology=True)
        polys = [g] if isinstance(g, Polygon) else [p for p in getattr(g, 'geoms', []) if isinstance(p, Polygon)]
        out = []
        for p in polys:
            if p.area < tol * tol * 4: continue
            for ring in [p.exterior, *p.interiors]:
                pts = [s.xy(x, y) for x, y in ring.coords]
                out.append('M' + 'L'.join(f'{a:g},{b:g}' for a, b in pts) + 'Z')
        return ''.join(out)
    def line(s, geom, tol):
        g = geom.intersection(s.clip).simplify(tol)
        lines = [g] if isinstance(g, LineString) else [l for l in getattr(g, 'geoms', []) if isinstance(l, LineString)]
        return [[s.xy(x, y) for x, y in l.coords] for l in lines if len(l.coords) > 1]

def country(a3): return unary_union([shape(f['geometry']) for f in COUNTRIES if f['properties'].get('ADM0_A3') == a3])
def adm1(a3, name): return unary_union([shape(f['geometry']) for f in ADM1 if f['properties'].get('adm0_a3') == a3 and f['properties'].get('name') == name])
def river(feats, name): return unary_union([shape(f['geometry']) for f in feats if (f['properties'].get('name') or '') == name])
def chain(lines):
    """join a river's pieces into one line, from its source to its mouth (longest walk through touching ends)"""
    segs = [l for l in lines if len(l) > 1]
    if not segs: return []
    out = max(segs, key=len); segs.remove(out); grew = True
    while grew and segs:
        grew = False
        for sg in segs:
            for cand, at_end in ((sg, True), (sg[::-1], True), (sg, False), (sg[::-1], False)):
                a, b = (out[-1], cand[0]) if at_end else (cand[-1], out[0])
                if math.hypot(a[0] - b[0], a[1] - b[1]) < 3:
                    out = out + cand[1:] if at_end else cand[:-1] + out; segs.remove(sg); grew = True; break
            if grew: break
    return out


TOWNS = {'bordeaux': (-0.5792, 44.8378), 'sauternes': (-0.3446, 44.5342), 'barsac': (-0.3167, 44.6075), 'tokaj': (21.4078, 48.1220), 'budapest': (19.0402, 47.4979)}
out = {}
# ---- Bordeaux and Sauternes: the Garonne, the Dordogne, the small Ciron (drawn by hand from its course; Natural Earth has no Ciron) ----
B = Box(-1.35, 0.55, 44.0, 45.25, 1000)
BX = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
BX['p']['FRA'] = B.path(country('FRA'), .004)
for n in ['Garonne', 'Dordogne']: BX['riv'][n.lower()] = chain(B.line(river(RIV, n), .003))
BX['riv']['ciron'] = [B.xy(lo, la) for lo, la in [(0.0, 44.09), (-0.08, 44.17), (-0.17, 44.27), (-0.27, 44.36), (-0.34, 44.43), (-0.37, 44.46), (-0.365, 44.52), (-0.355, 44.565), (-0.333, 44.594), (-0.309, 44.607)]]
for k in ['bordeaux', 'sauternes', 'barsac']: BX['pt'][k] = B.xy(*TOWNS[k])
out['bdx'] = BX
# ---- Hungary and Tokaj ----
B = Box(15.6, 23.4, 45.4, 49.0, 1000)
HU = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
for a3 in ['HUN', 'AUT', 'SVK', 'UKR', 'ROU', 'SRB', 'HRV', 'SVN']:
    p = B.path(country(a3), .01)
    if p: HU['p'][a3] = p
HU['riv']['tisa'] = chain(B.line(river(RIV, 'Tisa'), .01)); HU['riv']['danube'] = chain(B.line(river(RIV, 'Danube'), .01))
for k in ['tokaj', 'budapest']: HU['pt'][k] = B.xy(*TOWNS[k])
out['hu'] = HU
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'noblemap.js'), 'w').write(
    '/* Maps for the noble rot reel, from Natural Earth (public domain); made by mkmap_noble.py */\nwindow.NOBLEMAP=' + json.dumps(out, separators=(',', ':')) + ';\n')
for k, v in out.items(): print(k, v['w'], 'x', v['h'], len(json.dumps(v)) // 1024, 'KB', {r: len(p) for r, p in v['riv'].items()})
