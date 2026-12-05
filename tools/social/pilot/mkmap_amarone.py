#!/usr/bin/env python3
"""Maps for the Amarone reel (shared code with mkmap_malbec.py), from Natural Earth (public domain, 1:10m): writes tools/social/pilot/amaronemap.js.
usage: mkmap_malbec.py <folder with the Natural Earth GeoJSON files>
  ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe
Two boxes, each in its own drawing units (x right, y down):
  it  Italy and its neighbours, Verona
  vr  Verona and its hills: the Verona province, the Adige and the Mincio, Lake Garda (drawn from a few shore points: Natural
      Earth's 1:10m lakes are not in the folder), towns, and the Valpolicella hills north of the city (an outline drawn by hand)"""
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




TOWNS = {'verona': (10.9916, 45.4384), 'negrar': (10.9395, 45.5276), 'fumane': (10.8828, 45.5440), 'sanpietro': (10.8800, 45.5160), 'peschiera': (10.6917, 45.4386)}
GARDA = [(10.840, 45.885), (10.865, 45.845), (10.810, 45.765), (10.745, 45.680), (10.700, 45.615), (10.715, 45.575), (10.735, 45.505), (10.700, 45.445),
         (10.660, 45.440), (10.610, 45.470), (10.605, 45.495), (10.540, 45.470), (10.495, 45.500), (10.520, 45.605), (10.570, 45.640), (10.660, 45.690),
         (10.720, 45.760), (10.790, 45.815), (10.840, 45.885)]
VALPO = [(10.80, 45.53), (10.84, 45.585), (10.92, 45.615), (11.02, 45.605), (11.12, 45.585), (11.20, 45.545), (11.17, 45.495), (11.07, 45.475),
         (10.98, 45.478), (10.90, 45.49), (10.83, 45.50), (10.80, 45.53)]
out = {}
B = Box(5.5, 19.5, 36.3, 47.4, 1000)
IT = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
for a3 in ['ITA', 'FRA', 'CHE', 'AUT', 'SVN', 'HRV', 'SMR', 'VAT', 'MCO', 'LIE', 'DEU', 'BIH', 'MNE', 'ALB', 'TUN', 'MLT']:
    p = B.path(country(a3), .015)
    if p: IT['p'][a3] = p
IT['pt']['verona'] = B.xy(*TOWNS['verona'])
out['it'] = IT
B = Box(10.35, 11.45, 45.2, 45.95, 1000)
VR = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
VR['p']['ITA'] = B.path(country('ITA'), .002)
VR['p']['VR'] = B.path(adm1('ITA', 'Verona'), .002)
VR['p']['garda'] = B.path(Polygon(GARDA), .001)
VR['p']['valpo'] = B.path(Polygon(VALPO).buffer(0), .001)
VR['riv']['adige'] = chain(B.line(river(RIV, 'Adige'), .002))
VR['riv']['mincio'] = chain(B.line(river(RIV, 'Mincio'), .002))
for k in TOWNS: VR['pt'][k] = B.xy(*TOWNS[k])
VR['pt']['garda'] = B.xy(10.66, 45.62); VR['pt']['valpo'] = B.xy(10.99, 45.55)
out['vr'] = VR
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'amaronemap.js'), 'w').write(
    '/* Maps for the Amarone reel, from Natural Earth (public domain); made by mkmap_amarone.py */\nwindow.AMARONEMAP=' + json.dumps(out, separators=(',', ':')) + ';\n')
for k, v in out.items(): print(k, v['w'], 'x', v['h'], len(json.dumps(v)) // 1024, 'KB', {r: len(p) for r, p in v['riv'].items()}, v['pt'])
