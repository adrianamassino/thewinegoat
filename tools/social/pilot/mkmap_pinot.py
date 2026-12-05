#!/usr/bin/env python3
"""Maps for the Pinot Noir reel (shared code with mkmap_malbec.py), from Natural Earth (public domain, 1:10m): writes tools/social/pilot/pinotmap.js.
usage: mkmap_malbec.py <folder with the Natural Earth GeoJSON files>
  ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe
Three boxes, each in its own drawing units (x right, y down):
  fr  France and its neighbours, the Côte-d'Or department picked out
  bg  Burgundy: the Côte-d'Or, Saône-et-Loire and Yonne departments, Dijon, Nuits-Saint-Georges, Beaune, the Côte (a line along the slope)
  w   the world between Oregon and New Zealand, land only, with a few Pinot Noir regions"""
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




PTS = {'dijon': (5.0415, 47.3220), 'nuits': (4.9497, 47.1376), 'beaune': (4.8400, 47.0260), 'santenay': (4.6930, 46.9100),
       'champagne': (4.03, 49.05), 'germany': (8.15, 49.35), 'oregon': (-123.1, 45.1), 'nz': (169.2, -45.0), 'altoadige': (11.33, 46.45), 'burgundy': (4.85, 47.1)}
COTE = [(5.0415, 47.3220), (4.98, 47.23), (4.95, 47.1376), (4.90, 47.08), (4.84, 47.026), (4.76, 46.97), (4.69, 46.91)]
out = {}
B = Box(-5.5, 10.0, 41.2, 51.4, 1000)
FRB = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
for a3 in ['FRA', 'ESP', 'ITA', 'CHE', 'DEU', 'BEL', 'LUX', 'AND', 'GBR', 'NLD', 'MCO']:
    p = B.path(country(a3), .01)
    if p: FRB['p'][a3] = p
FRB['p']['CDO'] = B.path(adm1('FRA', "Côte-d'Or"), .005)
FRB['pt']['dijon'] = B.xy(*PTS['dijon'])
out['fr'] = FRB
B = Box(3.3, 5.7, 46.4, 48.0, 1000)
BG = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
BG['p']['FRA'] = B.path(country('FRA'), .003)
for k, n in [('CDO', "Côte-d'Or"), ('SEL', 'Saône-et-Loire'), ('YON', 'Yonne'), ('NIE', 'Nièvre'), ('HSA', 'Haute-Saône'), ('JUR', 'Jura'), ('HMA', 'Haute-Marne'), ('AUB', 'Aube')]:
    g = adm1('FRA', n)
    if not g.is_empty: BG['p'][k] = B.path(g, .002)
BG['riv']['cote'] = [B.xy(*p) for p in COTE]
for k in ['dijon', 'nuits', 'beaune', 'santenay']: BG['pt'][k] = B.xy(*PTS[k])
out['bg'] = BG
B = Box(-135, 180, -50, 62, 1000, coslat=math.cos(math.radians(30)))
WD = {'w': B.W, 'h': B.H, 'p': {}, 'riv': {}, 'pt': {}}
land = unary_union([shape(f['geometry']) for f in COUNTRIES if f['properties'].get('CONTINENT') not in ('Antarctica',)])
WD['p']['land'] = B.path(land, .4)
for k in ['champagne', 'germany', 'oregon', 'nz', 'altoadige', 'burgundy']: WD['pt'][k] = B.xy(*PTS[k])
out['w'] = WD
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pinotmap.js'), 'w').write(
    '/* Maps for the Pinot Noir reel, from Natural Earth (public domain); made by mkmap_pinot.py */\nwindow.PINOTMAP=' + json.dumps(out, separators=(',', ':')) + ';\n')
for k, v in out.items(): print(k, v['w'], 'x', v['h'], len(json.dumps(v)) // 1024, 'KB', list(v['p']), v['pt'])
