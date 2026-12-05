#!/usr/bin/env python3
"""Maps for any reel, from Natural Earth (public domain, 1:10m), described by a small JSON file: writes tools/social/pilot/<name>map.js.
usage: mkmap.py <maps/<name>.json> <folder with the Natural Earth GeoJSON files>
  needs ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe
The JSON: {"var": "SANGIOVESEMAP", "boxes": {"<box>": {"lon": [w, e], "lat": [s, n], "w": 1000, "tol": .01,
  "countries": ["ITA", ...],                       each country as one path, keyed by its code
  "regions": {"ITA": ["Toscana", ...]},            admin-1 'region' groups (Italy) or admin-1 names, keyed "ITA:Toscana"
  "provinces": {"ITA": ["Siena", ...]},             admin-1 units by name, keyed "ITA/Siena"
  "rivers": ["Arno", ...],                          river centre lines by name (joined from source to mouth)
  "lakes": ["Lake Geneva", ...] or "all",           lakes by Natural Earth name (or every lake in the area), keyed "lake:<name>" (needs ne_10m_lakes, optionally ne_10m_lakes_europe)
  "polys": {"chianti": [[lon, lat], ...]},          hand-drawn areas (approximate zones)
  "pts": {"firenze": [lon, lat], ...},                points
  "land": true}}}                                   all the land as one path
Each box is in its own drawing units: x to the right, y down, 'w' units wide (equirectangular, scaled by the cosine of the mid latitude)."""
import json, math, os, sys
from shapely.geometry import shape, box, LineString, Polygon
from shapely.ops import unary_union

cfg_path, NE = sys.argv[1], sys.argv[2]
CFG = json.load(open(cfg_path, encoding='utf8')); name = os.path.basename(cfg_path)[:-5]
def load(n): return json.load(open(os.path.join(NE, n + '.geojson'), encoding='utf8'))['features']
COUNTRIES, ADM1 = load('ne_10m_admin_0_countries'), load('ne_10m_admin_1_states_provinces')
RIV = load('ne_10m_rivers_lake_centerlines') + load('ne_10m_rivers_europe')

class Box:
    def __init__(s, lon0, lon1, lat0, lat1, width):
        s.lon0, s.lon1, s.lat0, s.lat1, s.W = lon0, lon1, lat0, lat1, width
        s.k = math.cos(math.radians((lat0 + lat1) / 2)); s.sx = width / ((lon1 - lon0) * s.k); s.H = round((lat1 - lat0) * s.sx)
        s.clip = box(lon0 - 1, lat0 - 1, lon1 + 1, lat1 + 1)
    def xy(s, lon, lat): return [round((lon - s.lon0) * s.k * s.sx, 1), round((s.lat1 - lat) * s.sx, 1)]
    def path(s, geom, tol):
        g = geom.intersection(s.clip).simplify(tol, preserve_topology=True)
        polys = [g] if isinstance(g, Polygon) else [p for p in getattr(g, 'geoms', []) if isinstance(p, Polygon)]
        out = []
        for p in polys:
            if p.area < tol * tol * 4: continue
            for ring in [p.exterior, *p.interiors]:
                out.append('M' + 'L'.join(f'{a:g},{b:g}' for a, b in (s.xy(x, y) for x, y in ring.coords)) + 'Z')
        return ''.join(out)
    def line(s, geom, tol):
        g = geom.intersection(s.clip).simplify(tol)
        lines = [g] if isinstance(g, LineString) else [l for l in getattr(g, 'geoms', []) if isinstance(l, LineString)]
        return [[s.xy(x, y) for x, y in l.coords] for l in lines if len(l.coords) > 1]

def country(a3): return unary_union([shape(f['geometry']) for f in COUNTRIES if f['properties'].get('ADM0_A3') == a3])
def region(a3, r): return unary_union([shape(f['geometry']) for f in ADM1 if f['properties'].get('adm0_a3') == a3 and (f['properties'].get('region') == r or f['properties'].get('name') == r)])
def unit(a3, n): return unary_union([shape(f['geometry']) for f in ADM1 if f['properties'].get('adm0_a3') == a3 and n in (f['properties'].get('name'), f['properties'].get('name_it'), f['properties'].get('name_en'))])
def chain(lines):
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

out = {}
for bn, b in CFG['boxes'].items():
    B = Box(b['lon'][0], b['lon'][1], b['lat'][0], b['lat'][1], b.get('w', 1000)); tol = b.get('tol', .01)
    o = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
    if b.get('land'):   # all the land as one path (world maps)
        o['p']['land'] = B.path(unary_union([shape(f['geometry']).buffer(0) for f in COUNTRIES]), tol)
    for a3 in b.get('countries', []):
        p = B.path(country(a3), tol)
        if p: o['p'][a3] = p
    for a3, rs in b.get('regions', {}).items():
        for r in rs:
            g = region(a3, r)
            if g.is_empty: raise SystemExit(f'{bn}: no region {a3}:{r}')
            o['p'][f'{a3}:{r}'] = B.path(g, tol * .6)
    for a3, us in b.get('provinces', {}).items():
        for u in us:
            g = unit(a3, u)
            if g.is_empty: raise SystemExit(f'{bn}: no unit {a3}/{u}')
            o['p'][f'{a3}/{u}'] = B.path(g, tol * .5)
    for rv in b.get('rivers', []):
        g = unary_union([shape(f['geometry']) for f in RIV if (f['properties'].get('name') or '') == rv])
        if g.is_empty: raise SystemExit(f'{bn}: no river {rv}')
        o['riv'][rv] = chain(B.line(g, tol * .4))
    if b.get('lakes'):   # lakes from ne_10m_lakes + ne_10m_lakes_europe: a list of names, or "all" for every lake in the area
        LK = load('ne_10m_lakes') + (load('ne_10m_lakes_europe') if os.path.exists(os.path.join(NE, 'ne_10m_lakes_europe.geojson')) else [])
        want = b['lakes']
        for i, f in enumerate(LK):
            nm = f['properties'].get('name') or f'#{i}'
            if want != 'all' and nm not in want: continue
            g = shape(f['geometry']).buffer(0)
            if not g.intersects(B.clip): continue
            k = f'lake:{nm}'; p = B.path(g, tol * .5)
            if p: o['p'][k] = o['p'].get(k, '') + p
        if want != 'all':
            for lk in want:
                if f'lake:{lk}' not in o['p']: raise SystemExit(f'{bn}: no lake {lk}')
    for pn, pts in b.get('polys', {}).items(): o['p'][pn] = B.path(Polygon(pts).buffer(0), tol * .2)
    for pn, ll in b.get('pts', {}).items(): o['pt'][pn] = B.xy(*ll)
    out[bn] = o
    print(bn, B.W, B.H, 'paths', len(o['p']), 'rivers', {k: len(v) for k, v in o['riv'].items()}, 'points', len(o['pt']))
js = f'/* {name}: maps from Natural Earth (public domain), made by mkmap.py from maps/{name}.json */\nwindow.{CFG["var"]} = ' + json.dumps(out, separators=(',', ':')) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'{name}map.js'), 'w', encoding='utf8').write(js)
print(f'{name}map.js', len(js) // 1024, 'KB')
