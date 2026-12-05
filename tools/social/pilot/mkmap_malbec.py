#!/usr/bin/env python3
"""Maps for the Malbec reel, from Natural Earth (public domain, 1:10m): writes tools/social/pilot/malbecmap.json.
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

TOWNS = {'cahors': (1.4419, 44.4475), 'bordeaux': (-0.5792, 44.8378), 'paris': (2.3522, 48.8566), 'london': (-0.1276, 51.5072),
         'aiguillon': (0.3379, 44.3008), 'mendoza': (-68.8458, -32.8895), 'buenosaires': (-58.3816, -34.6037), 'santiago': (-70.6693, -33.4489)}
out = {}

# ---- south-west France and the Channel ----
B = Box(-6.4, 9.6, 41.3, 52.3, 1000)
FR = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
for a3 in ['FRA', 'ESP', 'AND', 'ITA', 'CHE', 'DEU', 'BEL', 'LUX', 'GBR', 'NLD', 'IRL', 'MCO', 'JEY', 'GGY', 'IMN']:
    p = B.path(country(a3), .012)
    if p: FR['p'][a3] = p
FR['lot'] = B.path(adm1('FRA', 'Lot'), .004)
FR['riv']['lot'] = chain(B.line(river(RIVEU, 'Lot'), .006))
for n in ['Garonne', 'Dordogne', 'Tarn']: FR['riv'][n.lower()] = chain(B.line(river(RIV, n), .006))
for k in ['cahors', 'bordeaux', 'paris', 'london', 'aiguillon']: FR['pt'][k] = B.xy(*TOWNS[k])
# the old route of the wine: by barge down the Lot to the Garonne, down the Garonne to Bordeaux, then by sea to London
lot, gar = FR['riv']['lot'], FR['riv']['garonne']
ci = min(range(len(lot)), key=lambda i: math.dist(lot[i], FR['pt']['cahors']))
ai = min(range(len(lot)), key=lambda i: math.dist(lot[i], FR['pt']['aiguillon']))
down_lot = lot[ci:ai + 1] if ci <= ai else lot[ai:ci + 1][::-1]
gi = min(range(len(gar)), key=lambda i: math.dist(gar[i], down_lot[-1]))
bi = min(range(len(gar)), key=lambda i: math.dist(gar[i], FR['pt']['bordeaux']))
down_gar = gar[gi:bi + 1] if gi <= bi else gar[bi:gi + 1][::-1]
sea = [B.xy(lo, la) for lo, la in [(-0.62, 45.05), (-0.95, 45.45), (-1.25, 45.68), (-2.3, 46.2), (-3.6, 46.9), (-4.9, 47.7), (-5.5, 48.45),
                                   (-4.6, 49.2), (-2.8, 49.9), (-1.0, 50.25), (0.6, 50.65), (1.45, 51.0), (1.35, 51.42), (0.7, 51.47), (0.1, 51.49), (-0.1, 51.5)]]
FR['route'] = {'river': down_lot + down_gar[1:] + [FR['pt']['bordeaux']], 'sea': [FR['pt']['bordeaux']] + sea}
out['fr'] = FR

# ---- the Atlantic, France to Argentina ----
B = Box(-84, 14, -50, 56, 1000, coslat=1.0)
WM = {'w': B.W, 'h': B.H, 'p': {}, 'pt': {}}
land = []
for f in COUNTRIES:
    g = shape(f['geometry'])
    if g.intersects(B.clip): land.append(g)
WM['land'] = B.path(unary_union(land), .12)
WM['p']['FRA'] = B.path(country('FRA').intersection(box(-6, 41, 10, 52)), .05)
WM['p']['ARG'] = B.path(country('ARG'), .05)
WM['p']['MZA'] = B.path(adm1('ARG', 'Mendoza'), .03)
for k in ['cahors', 'mendoza', 'buenosaires']: WM['pt'][k] = B.xy(*TOWNS[k])
out['w'] = WM

# ---- Mendoza and the Andes ----
B = Box(-75.5, -62.5, -38.5, -27.5, 1000)
AR = {'w': B.W, 'h': B.H, 'p': {}, 'pt': {}}
for a3 in ['ARG', 'CHL']: AR['p'][a3] = B.path(country(a3), .01)
AR['p']['MZA'] = B.path(adm1('ARG', 'Mendoza'), .006)
ridge = country('ARG').boundary.intersection(country('CHL').buffer(.02))   # the border follows the high Andes here
AR['ridge'] = [l for l in B.line(ridge, .03) if len(l) > 3]
for k in ['mendoza', 'santiago']: AR['pt'][k] = B.xy(*TOWNS[k])
out['ar'] = AR

open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'malbecmap.js'), 'w').write(
    '/* Maps for the Malbec reel, from Natural Earth (public domain); made by mkmap_malbec.py */\nwindow.MALBECMAP=' + json.dumps(out, separators=(',', ':')) + ';\n')
for k, v in out.items(): print(k, v['w'], 'x', v['h'], len(json.dumps(v)) // 1024, 'KB')
