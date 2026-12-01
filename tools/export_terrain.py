"""Export the four terrain stages of Coal Echoes for the website's 3D viewer.

Stages, all on one grid over the 6 km map:
  pieces    which survey piece (Center, A, B, C) owns each point
  raw       raw stitch: each point takes the height of its strongest piece (as in render_terrain_figures.py)
  poisson   the gradient (Poisson) solve, read back from Unity before the crease repair
  repaired  the same after the crease repair
Crease strength for poisson and repaired: the bend of the correction field (as in render_terrain_figures.py)
above its 50 m surroundings, counted only along the solver boundaries the crease repair worked on (line.npy and
line_core.npy), so it measures the same creases as the repair's own check and leaves the broad bends of the blend
bands out.
The solved band: where the Poisson solver recomputed the heights (NativeDEMOnly free.npy). The creases lie on its edges.

Also writes closeup.bin: before and after the repair at 4 m over one crease (201 x 301, x then z).

Run: python tools/export_terrain.py <Coal Echoes repo> public/coal-echoes/terrain
"""
import sys, os, json
from pathlib import Path
REPO = Path(sys.argv[1]).resolve(); OUT = Path(sys.argv[2]).resolve()
OUT.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(REPO / 'Library/GradientTerrainExampleTools/python-deps'))
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter, maximum_filter
from scipy.spatial import cKDTree

nd = REPO / 'TerrainReferences/NativeDEMOnly'
fo = REPO / 'TerrainReferences/FactoryOnlyProtection'
rep = REPO / 'TerrainReferences/BoundaryCreaseRepair'
site = json.loads((REPO / 'ArtSource/Portfolio/TerrainFigures/site_features.json').read_text(encoding='utf-8-sig'))

S, X0, Z0, N = 2.0, -4996.00049, -3986.0, 3073      # the 2 m source grid
G = 289                                               # web grid
MAP0X, MAP0Z, SIZE = -4924.0, -3914.0, 6000.0         # the 6 km map, without the 31.25 m margin
step = SIZE / (G - 1)
gxs = MAP0X + np.arange(G) * step; gzs = MAP0Z + np.arange(G) * step
GX, GZ = np.meshgrid(gxs, gzs)
fi = (GZ - Z0) / S; fj = (GX - X0) / S                # web points on the 2 m grid
smooth_px = step / S / 2.5

# Ownership on the 2 m grid: each point belongs to the piece with the largest weight where it has data.
best_w = np.full((N, N), -1.0, np.float32); owner = np.zeros((N, N), np.uint8)
for i in range(4):
    s = np.load(nd / f'source_{i}.npy', mmap_mode='r')
    w = np.where(np.isfinite(s), np.load(nd / f'weight_{i}.npy', mmap_mode='r'), -1).astype(np.float32)
    take = w > best_w
    owner[take] = i; best_w[take] = w[take]
owner_g = owner[np.clip(np.rint(fi).astype(int), 0, N - 1), np.clip(np.rint(fj).astype(int), 0, N - 1)]
del best_w, owner
# Raw stitch: each piece is filtered on its own (so no piece bleeds into its neighbour at the steps), then every
# web point takes the height of the piece that owns it.
from scipy.ndimage import distance_transform_edt
raw_g = np.zeros(GX.shape)
for i in range(4):
    s = np.load(nd / f'source_{i}.npy').astype(np.float64)
    gap = ~np.isfinite(s)
    if gap.any():
        s = s[tuple(distance_transform_edt(gap, return_distances=False, return_indices=True))]
    sampled = map_coordinates(gaussian_filter(s, smooth_px), [fi, fj], order=1, mode='nearest')
    raw_g[owner_g == i] = sampled[owner_g == i]
    del s
print('raw', raw_g.min(), raw_g.max(), 'owners', np.bincount(owner_g.ravel(), minlength=4))

# The solved heights, read back from Unity before and after the crease repair (0.977 m matrix).
src = json.loads((rep / 'before.json').read_text(encoding='utf-8-sig'))['source']
n = src['main']['size']; sp = src['size'] / (n - 1); ox, oz = src['origin']
native = np.load(fo / 'native.npy', mmap_mode='r').astype(np.float64)
xs2 = X0 + np.arange(N) * S; zs2 = Z0 + np.arange(N) * S
# The boundaries the crease repair worked on, and how far each repair reached: sharp creases on the solver
# boundaries were spread over 60 m, the rounded old core boundary (a ramp with a shoulder about 150 m either side)
# over 100 m.
from scipy.ndimage import distance_transform_edt as edt
near_lines = (edt(~np.load(rep / 'line.npy')) * S <= 120) | (edt(~np.load(rep / 'line_core.npy')) * S <= 250)
out = {}
for stage in ('Before', 'After'):
    m = np.fromfile(rep / stage / 'main_height.f32', np.float32).reshape(n, n).astype(np.float64) * 1100 - 710
    out[stage] = map_coordinates(gaussian_filter(m, step / sp / 2.5), [(GZ - oz) / sp, (GX - ox) / sp], order=1, mode='nearest')
    # Crease strength on the 2 m grid: bend of (terrain - blended survey), as in the portfolio figure.
    h2 = np.empty((N, N))
    for r in range(0, N, 256):
        zz, xx = np.meshgrid(zs2[r:r + 256], xs2, indexing='ij')
        h2[r:r + 256] = map_coordinates(m, [(zz - oz) / sp, (xx - ox) / sp], order=1, mode='nearest')
    del m
    c = gaussian_filter(h2 - native, 8 / S); del h2
    gz, gx = np.gradient(c, S); gzz, gzx = np.gradient(gz, S); _, gxx = np.gradient(gx, S)
    tr, det = gxx + gzz, gxx * gzz - gzx * gzx
    bend = np.degrees(np.arctan((np.abs(tr / 2) + np.sqrt(np.maximum(tr * tr / 4 - det, 0))) * 30))
    del c, gz, gx, gzz, gzx, gxx, tr, det
    # A crease is a thin line of bend standing above its surroundings; the broad bends of the blend bands are not.
    bend = np.maximum(bend - gaussian_filter(bend, 50 / S), 0) * near_lines
    pooled = maximum_filter(bend, size=int(round(step / S)) + 1)
    out[stage + '_crease'] = pooled[np.clip(np.rint(fi).astype(int), 0, N - 1), np.clip(np.rint(fj).astype(int), 0, N - 1)]
    del bend, pooled
    print(stage, out[stage].min(), out[stage].max())

# Roads, tunnel ground, station and tower pads and the plant are graded on purpose, so they are not creases.
roads = np.array(json.loads((rep / 'road-vertices.json').read_text(encoding='utf-8-sig'))['pts'])
graded = np.vstack([roads[:, [0, 2]]] + [np.array(s_['pts'])[:, :2] for s_ in site['splines']])
pads = np.array([t['p'] for t in site['towers']] + [st['p'] for st in site['stations']])
fac = json.loads((fo / 'factory.json').read_text())
pts = np.column_stack([GX.ravel(), GZ.ravel()])
keep = (cKDTree(graded).query(pts)[0] > 25 + step) & (cKDTree(pads).query(pts)[0] > 40 + step)
keep = keep.reshape(GX.shape) & (np.hypot(GX - fac['x'], GZ - fac['z']) > fac['radius'] + 120)
for stage in ('Before', 'After'):
    out[stage + '_crease'] = np.where(keep, out[stage + '_crease'], 0)
    print(stage, 'web points over 3 deg', int((out[stage + '_crease'] > 3).sum()))

# Share of each web cell inside the solved band, so its edge is drawn smooth.
from scipy.ndimage import uniform_filter
band = uniform_filter(np.load(nd / 'free.npy').astype(np.float32), size=int(round(step / S)) + 1)
band_g = map_coordinates(band, [fi, fj], order=1, mode='nearest')

LO, HI = -720.0, 320.0
def u16(h):
    assert h.min() > LO and h.max() < HI, (h.min(), h.max())
    return np.round((h - LO) / (HI - LO) * 65535).astype('<u2')
def u8deg(d):
    return np.clip(np.round(d * 10), 0, 255).astype(np.uint8)
blob = b''.join([u16(raw_g).tobytes(), u16(out['Before']).tobytes(), u16(out['After']).tobytes(),
                 owner_g.astype(np.uint8).tobytes(), u8deg(out['Before_crease']).tobytes(), u8deg(out['After_crease']).tobytes(),
                 np.clip(np.round(band_g * 255), 0, 255).astype(np.uint8).tobytes()])
(OUT / 'terrain.bin').write_bytes(blob)
print('written', len(blob), 'bytes')

# Close-up of one crease, the same window as panel 3 of the portfolio's terrain figure (east of the plant, the
# Tile 2,0 line): before and after the repair at 4 m, fine enough to see the crease in the ground itself.
CX, CZ, CSTEP = (-1300, -500), (-1300, -100), 4.0
cxs = np.arange(CX[0], CX[1] + 1, CSTEP); czs = np.arange(CZ[0], CZ[1] + 1, CSTEP)
CGX, CGZ = np.meshgrid(cxs, czs)
CLO, CHI = -480.0, -220.0
close = []
for stage in ('Before', 'After'):
    m = np.fromfile(rep / stage / 'main_height.f32', np.float32).reshape(n, n)
    i0, i1 = int((CZ[0] - oz) / sp) - 20, int((CZ[1] - oz) / sp) + 20
    j0, j1 = int((CX[0] - ox) / sp) - 20, int((CX[1] - ox) / sp) + 20
    patch = gaussian_filter(m[i0:i1, j0:j1].astype(np.float64) * 1100 - 710, CSTEP / sp / 2.5)
    h = map_coordinates(patch, [(CGZ - oz) / sp - i0, (CGX - ox) / sp - j0], order=1)
    assert h.min() > CLO and h.max() < CHI, (h.min(), h.max())
    close.append(np.round((h - CLO) / (CHI - CLO) * 65535).astype('<u2'))
print('close-up', CGX.shape, 'largest change %.1f m' % np.abs((close[1].astype(float) - close[0]) / 65535 * (CHI - CLO)).max())
(OUT / 'closeup.bin').write_bytes(close[0].tobytes() + close[1].tobytes())
