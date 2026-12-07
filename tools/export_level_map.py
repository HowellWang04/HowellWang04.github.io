"""Export the Coal Echoes level map for the website: contour lines of the real terrain around the playable area,
the plant, the roads, the cableway and the places each level starts, all in one rotated frame.

The frame is turned so north points right and a little up, the same way round as the pencil mountain road map the
player finds in room 207: the plant low on the left, the cableway climbing to the upper station on the right.
Units are metres, x to the right and y down, origin at the frame's top left corner.

Sources in the game repository:
  TerrainReferences/BoundaryCreaseRepair/After/main_height.f32   the heights in the game (after the crease repair)
  ArtSource/Portfolio/TerrainFigures/site_features.json          wall, buildings, roads, towers, stations, headframe
  Assets/Scenes/Main Game Scene.unity                            the spawn points and props listed in SCENE below

Run: python tools/export_level_map.py <Coal Echoes repo> src/data/coalEchoesLevelMap.json
"""
import sys, json, math, re
from pathlib import Path
REPO = Path(sys.argv[1]).resolve(); OUT = Path(sys.argv[2]).resolve()
sys.path.insert(0, str(REPO / 'Library/GradientTerrainExampleTools/python-deps'))
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
import contourpy

NORTH = 10.0                 # where north points, degrees above the frame's right-hand side
CX, CZ = -2460.0, -1480.0    # world point at the frame's origin of rotation
U0, U1 = -560.0, 540.0       # frame extent along the rotated axes (u right, v up)
V0, V1 = -340.0, 370.0
STEP = 2.0                   # contour sampling grid, metres
MINOR, MAJOR = 10.0, 50.0    # contour interval and index contour interval

th = math.radians(NORTH - 90); c, s = math.cos(th), math.sin(th)
def to_map(x, z):
    """World (x, z) to the frame: metres from the top left corner, y down."""
    u = c * (x - CX) - s * (z - CZ); v = s * (x - CX) + c * (z - CZ)
    return (u - U0, V1 - v)
W, H = U1 - U0, V1 - V0

def fmt(p): return f'{p[0]:.1f} {p[1]:.1f}'
def path(points, closed=False):
    pts = [to_map(*p) for p in points]
    return 'M' + ' L'.join(fmt(p) for p in pts) + (' Z' if closed else '')

# ── Scene objects: world positions of the transforms named below, read from the scene file. ──
scene_text = (REPO / 'Assets/Scenes/Main Game Scene.unity').read_text(encoding='utf-8', errors='replace')
docs = re.split(r'^--- !u!(\d+) &(\d+)( stripped)?\s*$', scene_text, flags=re.M)
objs = {docs[i + 1]: (int(docs[i]), bool(docs[i + 2]), docs[i + 3]) for i in range(1, len(docs), 4)}
def vec(body, key):
    m = re.search(key + r': \{x: ([-\d.e]+), y: ([-\d.e]+), z: ([-\d.e]+)(?:, w: ([-\d.e]+))?\}', body)
    return [float(v) for v in m.groups() if v is not None] if m else None
def ref(body, key):
    m = re.search(key + r': \{fileID: (-?\d+)', body); return m.group(1) if m else None
names = {fid: m.group(1).strip() for fid, (cls, st, b) in objs.items() if cls == 1 and (m := re.search(r'm_Name: (.*)', b))}
tr = {}
for fid, (cls, st, body) in objs.items():
    if cls == 4 and not st:
        tr[fid] = dict(p=vec(body, 'm_LocalPosition'), r=vec(body, 'm_LocalRotation'), s=vec(body, 'm_LocalScale'),
                       father=ref(body, 'm_Father'), name=names.get(ref(body, 'm_GameObject')))
# Prefab instances: their root transform comes from the instance's overrides.
for fid, (cls, st, body) in objs.items():
    if cls != 1001: continue
    mods = re.findall(r'- target: \{fileID: (-?\d+), guid: \w+,\s*type: 3\}\s*\n\s*propertyPath: (.*)\n\s*value: (.*)\n', body)
    name = next((v.strip() for t, k, v in mods if k == 'm_Name'), None)
    pos_targets = [t for t, k, v in mods if k.startswith('m_LocalPosition.')]
    if not name or not pos_targets: continue
    root = max(set(pos_targets), key=pos_targets.count)
    p, r, sc = [0.0] * 3, [0.0, 0.0, 0.0, 1.0], [1.0] * 3
    for t, k, v in mods:
        if t != root: continue
        if k.startswith('m_LocalPosition.'): p['xyz'.index(k[-1])] = float(v)
        if k.startswith('m_LocalRotation.'): r['xyzw'.index(k[-1])] = float(v)
        if k.startswith('m_LocalScale.'): sc['xyz'.index(k[-1])] = float(v)
    tr['prefab' + fid] = dict(p=p, r=r, s=sc, father=ref(body, 'm_TransformParent'), name=name)
def qrot(q, v):
    x, y, z, w = q; tx, ty, tz = 2 * (y * v[2] - z * v[1]), 2 * (z * v[0] - x * v[2]), 2 * (x * v[1] - y * v[0])
    return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]
def qmul(a, b):
    x1, y1, z1, w1 = a; x2, y2, z2, w2 = b
    return [w1 * x2 + x1 * w2 + y1 * z2 - z1 * y2, w1 * y2 - x1 * z2 + y1 * w2 + z1 * x2,
            w1 * z2 + x1 * y2 - y1 * x2 + z1 * w2, w1 * w2 - x1 * x2 - y1 * y2 - z1 * z2]
def world(fid):
    t = tr[fid]; f = t['father']
    if f and f != '0' and f in tr:
        pp, pr, ps = world(f)
        rp = qrot(pr, [t['p'][i] * ps[i] for i in range(3)])
        return [pp[i] + rp[i] for i in range(3)], qmul(pr, t['r']), [ps[i] * t['s'][i] for i in range(3)]
    return t['p'], t['r'], t['s']
def find(name):
    hits = [world(fid)[0] for fid, t in tr.items() if t['name'] == name]
    # a prefab's root can turn up twice, as the instance and as its own transform; both must be the same place
    assert hits and all(math.dist(hit, hits[0]) < 1 for hit in hits), (name, hits)
    return hits[0][0], hits[0][2]
SCENE = {
    'start': 'Player',                         # level 1 starts here, by the motorcycle outside the gate
    'retake': 'Group Photo Retake Circle',
    'guardhouse': 'Guard Post',
    'gate': 'Gate Concrete Threshold',
    'flagpole': 'Flagpole',                    # on the dormitory's door axis, about 12 m out from its door
    'coal': 'Main Road End Spawn',             # level 3 starts here, at the foot of the path by the coal pile
    'motor': 'Drive Motor',
    'summit': 'Summit Platform Spawn',         # level 4 starts on the upper station's platform
    'lookout': 'Summit Lookout Spawn',         # the ridge, where the game ends
}
P = {key: find(name) for key, name in SCENE.items()}

site = json.loads((REPO / 'ArtSource/Portfolio/TerrainFigures/site_features.json').read_text(encoding='utf-8-sig'))
P['dorm'] = find('WorkersDormitory')
P['lower'] = tuple(site['stations'][0]['p']); P['upper'] = tuple(site['stations'][1]['p'])

# ── Contours ──
rep = REPO / 'TerrainReferences/BoundaryCreaseRepair'
src = json.loads((rep / 'before.json').read_text(encoding='utf-8-sig'))['source']
n = src['main']['size']; sp = src['size'] / (n - 1); ox, oz = src['origin']
m = np.memmap(rep / 'After/main_height.f32', np.float32, 'r', shape=(n, n))
corners = [(CX + c * u + s * v, CZ - s * u + c * v) for u in (U0, U1) for v in (V0, V1)]
xs = [p[0] for p in corners]; zs = [p[1] for p in corners]
j0, j1 = int((min(xs) - ox) / sp) - 20, int((max(xs) - ox) / sp) + 20
i0, i1 = int((min(zs) - oz) / sp) - 20, int((max(zs) - oz) / sp) + 20
crop = np.array(m[i0:i1, j0:j1], np.float64) * 1100 - 710
# Smoothed over about 6 m, so the pencil lines follow the land, not every bump of the survey.
crop = gaussian_filter(crop, 6 / sp)
us = np.arange(U0, U1 + STEP / 2, STEP); vs = np.arange(V1, V0 - STEP / 2, -STEP)
UU, VV = np.meshgrid(us, vs)
X = CX + c * UU + s * VV; Z = CZ - s * UU + c * VV
h = map_coordinates(crop, [(Z - oz) / sp - i0, (X - ox) / sp - j0], order=1)
gate_y = [world(fid)[0][1] for fid, t in tr.items() if t['name'] == 'Gate Concrete Threshold'][0]
look_y = [world(fid)[0][1] for fid, t in tr.items() if t['name'] == 'Summit Lookout Spawn'][0]
upper_y = [world(fid)[0][1] for fid, t in tr.items() if t['name'] == 'Summit Platform Spawn'][0]
lower_y = [world(fid)[0][1] for fid, t in tr.items() if t['name'] == 'Lower Station Spawn'][0]

def simplify(pts, tol):
    """Douglas-Peucker."""
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; ab = b - a; L = np.hypot(*ab)
    rel = pts - a
    dist = np.abs(ab[0] * rel[:, 1] - ab[1] * rel[:, 0]) / L if L > 0 else np.hypot(rel[:, 0], rel[:, 1])
    k = int(np.argmax(dist))
    if dist[k] <= tol: return np.array([a, b])
    return np.vstack([simplify(pts[:k + 1], tol)[:-1], simplify(pts[k:], tol)])

gen = contourpy.contour_generator(us - U0, V1 - vs, h, name='serial')
contours = {'minor': [], 'major': []}
for level in np.arange(math.ceil(h.min() / MINOR) * MINOR, h.max(), MINOR):
    kind = 'major' if abs(level / MAJOR - round(level / MAJOR)) < 1e-6 else 'minor'
    for line in gen.lines(level):
        if len(line) < 6 or np.hypot(*(line[-1] - line[0])) < 1 and len(line) < 20: continue
        line = simplify(line, 0.9)
        contours[kind].append('M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in line))
print('contours', {k: len(v) for k, v in contours.items()}, 'height', h.min(), h.max())

# ── Plant, roads and cableway ──
# The plant wall runs round three sides; the south-west side, towards the lower station, is open. Its points are
# chained from the west end, nearest first, and thinned to the corners.
wall = [tuple(p) for p in site['wallPts']]
chain = [min(wall, key=lambda p: p[0])]; rest = set(wall) - {chain[0]}
while rest:
    nxt = min(rest, key=lambda p: math.dist(p, chain[-1]))
    if math.dist(nxt, chain[-1]) > 40: break
    chain.append(nxt); rest.discard(nxt)
wall_corners = [tuple(p) for p in simplify(np.array(chain), 2.0)]
# The plant grid's direction, from the stretch of wall the gate stands in.
def off_segment(p, ab):
    (ax, az), (bx, bz) = ab; t = ((p[0] - ax) * (bx - ax) + (p[1] - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)
    t = min(max(t, 0), 1); return math.dist(p, (ax + t * (bx - ax), az + t * (bz - az)))
gate_wall = min(zip(wall_corners, wall_corners[1:]), key=lambda ab: off_segment(P['gate'], ab))
gx, gz = gate_wall[1][0] - gate_wall[0][0], gate_wall[1][1] - gate_wall[0][1]
along = (gx / math.hypot(gx, gz), gz / math.hypot(gx, gz)); across = (-along[1], along[0])
def box(centre, length, width):
    """A rectangle on the plant grid: length along the gate wall, width across it."""
    return [(centre[0] + a * along[0] * length / 2 + b * across[0] * width / 2,
             centre[1] + a * along[1] * length / 2 + b * across[1] * width / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
# The dormitory's footprint, 32 by 9.6 m about its origin (ArtSource/WorkersDormitory/README.txt), its long front on
# the plant grid facing the flagpole. Level 2 starts on its doorstep, out past the balconies on that front.
side_a, side_b = 32.0, 9.6
dorm_box = box(P['dorm'], side_a, side_b)
fx, fz = P['flagpole']; dx, dz = fx - P['dorm'][0], fz - P['dorm'][1]; d = math.hypot(dx, dz)
P['door'] = (P['dorm'][0] + dx / d * (side_b / 2 + 3), P['dorm'][1] + dz / d * (side_b / 2 + 3))
# The frames that pick out the two places of the first two levels, a few metres clear of what they hold: the
# dormitory, and the gate with the guardhouse, the photo circle and the motorcycle in front of it.
dorm_frame = box(P['dorm'], side_a + 12, side_b + 12)
gate_spots = [P[k] for k in ('gate', 'guardhouse', 'retake', 'start')]
gate_frame = box((sum(p[0] for p in gate_spots) / 4, sum(p[1] for p in gate_spots) / 4), 34, 28)
roads = {s_['name']: s_['pts'] for s_ in site['splines']}
def centre(a, b):
    """The middle of a road from its two edge splines, which may run opposite ways."""
    a, b = np.array(roads[a]), np.array(roads[b])
    if np.hypot(*(a[0] - b[0])) > np.hypot(*(a[0] - b[-1])): b = b[::-1]
    k = min(len(a), len(b))
    return ((a[:k] + b[:k]) / 2).tolist()
main_road = centre('工厂道路向内', '工厂道路向外')
gate_road = centre('厂门连接路向内', '厂门连接路向外')
branches = [pts for name, pts in roads.items() if name.startswith('支路')]
towers = sorted(site['towers'], key=lambda t: t['name'])
cable = [P['lower']] + [tuple(t['p']) for t in towers] + [P['upper']]

def pt(key): x, y = to_map(*P[key]); return [round(x, 1), round(y, 1)]
out = {
    'width': W, 'height': H, 'north': NORTH,
    'contours': {k: ' '.join(v) for k, v in contours.items()},
    # the plant: its wall, the open side closing it, and the two buildings framed inside it
    'plant': {'wall': path(wall_corners), 'open': path([wall_corners[-1], wall_corners[0]]),
              'area': path(wall_corners, closed=True), 'dorm': path(dorm_box, closed=True),
              'frames': ' '.join(path(f, closed=True) for f in (dorm_frame, gate_frame))},
    'roads': ' '.join(path(p) for p in [main_road, gate_road] + branches),
    'cable': path(cable),
    'towers': [{'n': i + 1, 'p': [round(v, 1) for v in to_map(*t['p'])]} for i, t in enumerate(towers)],
    'stations': [[round(v, 1) for v in to_map(*st['p'])] for st in site['stations']],
    'headframe': path(site['headframe']['corners'], closed=True),
    'points': {k: pt(k) for k in ('start', 'retake', 'guardhouse', 'gate', 'door', 'dorm', 'coal', 'lower', 'motor', 'upper', 'summit', 'lookout')},
    # Heights above the plant gate, in metres.
    'rise': {'gate': 0, 'lower': round(lower_y - gate_y), 'upper': round(upper_y - gate_y), 'lookout': round(look_y - gate_y)},
}
OUT.write_text(json.dumps(out, ensure_ascii=False), encoding='utf-8')
print('written', OUT, OUT.stat().st_size, 'bytes', out['points'], out['rise'])
