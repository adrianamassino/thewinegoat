#!/usr/bin/env python3
"""Maps for the Sherry reel (shared code with mkmap_malbec.py), from Natural Earth (public domain, 1:10m): writes tools/social/pilot/sherrymap.js.
usage: mkmap_malbec.py <folder with the Natural Earth GeoJSON files>
  ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe
Two boxes, each in its own drawing units (x right, y down):
  ib  Spain and Portugal, for the small locator map
  an  south-west Andalusia: Spain, the provinces of Cádiz, Seville and Huelva, the Guadalquivir, the towns of the sherry triangle"""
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




TOWNS = {'jerez': (-6.1371, 36.6866), 'sanlucar': (-6.3515, 36.7781), 'puerto': (-6.2331, 36.5940), 'cadiz': (-6.2886, 36.5271), 'sevilla': (-5.9845, 37.3891)}
out = {}
B = Box(-10.2, 4.6, 35.6, 44.2, 1000)
IB = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
for a3 in ['ESP', 'PRT', 'FRA', 'AND', 'MAR', 'DZA', 'GIB']:
    p = B.path(country(a3), .02)
    if p: IB['p'][a3] = p
IB['pt']['jerez'] = B.xy(*TOWNS['jerez'])
out['ib'] = IB
B = Box(-7.1, -5.2, 35.9, 37.75, 1000)
AN = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
for a3 in ['ESP', 'PRT', 'MAR', 'GIB']:
    p = B.path(country(a3), .003)
    if p: AN['p'][a3] = p
for n in ['Cádiz', 'Sevilla', 'Huelva', 'Málaga']:
    g = adm1('ESP', n)
    if not g.is_empty: AN['p'][n] = B.path(g, .003)
AN['riv']['guadalquivir'] = chain(B.line(river(RIV, 'Guadalquivir'), .003))
for k in TOWNS: AN['pt'][k] = B.xy(*TOWNS[k])
out['an'] = AN
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sherrymap.js'), 'w').write(
    '/* Maps for the Sherry reel, from Natural Earth (public domain); made by mkmap_sherry.py */\nwindow.SHERRYMAP=' + json.dumps(out, separators=(',', ':')) + ';\n')
for k, v in out.items(): print(k, v['w'], 'x', v['h'], len(json.dumps(v)) // 1024, 'KB', list(v['p']), {r: len(p) for r, p in v['riv'].items()}, v['pt'])
