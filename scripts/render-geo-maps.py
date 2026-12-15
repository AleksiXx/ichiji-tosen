import json
import math
import os
import urllib.request
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = Path(__file__).resolve().parent / '.geo_cache'
ASSETS_DIR = ROOT / 'assets'
FONT_PATH = Path(r'C:\Windows\Fonts\kaiu.ttf')

URLS = {
    'land10': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',
    'rivers10': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson',
    'lakes10': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_lakes.geojson',
    'land50': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson',
    'rivers50': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_rivers_lake_centerlines.geojson',
    'lakes50': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_lakes.geojson',
}

# Exact bounds matching src/data/geoData.js
MAP_SPECS = [
    # Story Shu (5:6 portrait -> 750x900)
    ('map_geo_shu_all', 750, 900, {'lonMin': 100.5, 'lonMax': 123.5, 'latMin': 25.0, 'latMax': 42.5}, 'cn'),
    ('map_geo_shu_v1',  750, 900, {'lonMin': 110.5, 'lonMax': 121.0, 'latMin': 32.0, 'latMax': 41.5}, 'cn'),
    ('map_geo_shu_v2',  750, 900, {'lonMin': 109.5, 'lonMax': 116.5, 'latMin': 26.5, 'latMax': 35.0}, 'cn'),
    ('map_geo_shu_v3',  750, 900, {'lonMin': 102.5, 'lonMax': 109.0, 'latMin': 29.2, 'latMax': 35.2}, 'cn'),
    ('map_geo_shu_v4',  750, 900, {'lonMin': 103.5, 'lonMax': 114.2, 'latMin': 28.5, 'latMax': 37.2}, 'cn'),
    # Story Oda (5:6 portrait -> 750x900)
    ('map_geo_oda_all', 750, 900, {'lonMin': 134.4, 'lonMax': 139.8, 'latMin': 33.8, 'latMax': 37.4}, 'jp'),
    ('map_geo_oda_v1',  750, 900, {'lonMin': 135.95, 'lonMax': 137.65, 'latMin': 34.45, 'latMax': 35.75}, 'jp'),
    ('map_geo_oda_v2',  750, 900, {'lonMin': 135.45, 'lonMax': 137.45, 'latMin': 34.70, 'latMax': 36.15}, 'jp'),
    ('map_geo_oda_v3',  750, 900, {'lonMin': 135.60, 'lonMax': 138.45, 'latMin': 34.25, 'latMax': 36.10}, 'jp'),
    ('map_geo_oda_v4',  750, 900, {'lonMin': 134.60, 'lonMax': 139.60, 'latMin': 33.90, 'latMax': 37.20}, 'jp'),
    # Campaign split maps (750x520)
    ('map_geo_campaign_cn', 750, 520, {'lonMin': 106.0, 'lonMax': 122.5, 'latMin': 26.5, 'latMax': 41.0}, 'cn'),
    ('map_geo_campaign_jp', 750, 520, {'lonMin': 135.0, 'lonMax': 138.8, 'latMin': 34.2, 'latMax': 36.4}, 'jp'),
]

# Geographic mountain ranges (lon, lat, radius_deg, intensity)
MTN_BELTS_CN = [
    (113.5, 38.0, 2.2, 0.9), (113.0, 36.2, 1.8, 0.85),  # Taihang
    (108.5, 34.0, 2.6, 1.0), (110.5, 33.7, 2.0, 0.95),  # Qinling
    (106.5, 32.5, 2.2, 0.9), (109.2, 31.8, 2.0, 0.9),   # Daba / Micang
    (103.5, 31.5, 2.5, 1.0), (102.5, 29.8, 2.2, 0.95),  # Qionglai / West Sichuan
    (110.5, 29.5, 2.0, 0.85), (115.5, 31.2, 1.8, 0.8),  # Wuling / Dabie
    (118.0, 36.5, 1.4, 0.75), (118.5, 29.8, 1.6, 0.75), # Taishan / Huangshan
]

MTN_BELTS_JP = [
    (137.6, 36.3, 0.9, 1.0), (138.1, 35.7, 0.8, 0.95),  # Japan Alps
    (136.6, 36.1, 0.6, 0.85), (136.4, 35.4, 0.45, 0.8), # Hakusan / Ibuki
    (136.4, 34.9, 0.45, 0.75), (135.8, 34.2, 0.8, 0.85),# Suzuka / Kii
    (138.7, 35.4, 0.6, 0.85), (137.3, 35.3, 0.5, 0.75), # Fuji-Koshu / Mino-Mikawa
]

# Calligraphic map labels (lon, lat, text, kind: 'region'|'water'|'river')
LABELS_CN = [
    (119.5, 39.0, '渤海', 'water'),
    (121.2, 35.0, '黄海', 'water'),
    (122.0, 29.2, '东海', 'water'),
    (112.0, 35.0, '黄河', 'river'),
    (114.6, 30.2, '长江', 'river'),
    (112.2, 31.8, '汉水', 'river'),
    (112.9, 29.1, '洞庭湖', 'water'),
    (116.2, 29.1, '鄱阳湖', 'water'),
    (114.8, 38.2, '幽冀', 'region'),
    (113.0, 34.2, '中原', 'region'),
    (108.5, 34.5, '关中', 'region'),
    (107.1, 33.1, '汉中', 'region'),
    (104.2, 30.4, '巴蜀', 'region'),
    (112.5, 30.5, '荆襄', 'region'),
    (118.2, 32.0, '江东', 'region'),
]

LABELS_JP = [
    (136.0, 36.8, '日本海', 'water'),
    (136.75, 34.82, '伊势湾', 'water'),
    (136.12, 35.28, '琵琶湖', 'water'),
    (137.8, 34.45, '远州滩', 'water'),
    (136.85, 35.14, '尾张', 'region'),
    (136.90, 35.55, '美浓', 'region'),
    (136.18, 35.10, '近江', 'region'),
    (137.32, 34.95, '三河', 'region'),
    (137.88, 34.88, '远江', 'region'),
    (138.45, 35.05, '骏河', 'region'),
    (138.65, 35.62, '甲斐', 'region'),
    (135.72, 35.05, '山城', 'region'),
    (136.55, 36.25, '越前加贺', 'region'),
]


def load_geo(name):
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    p = CACHE_DIR / f'{name}.geojson'
    if not p.exists():
        print(f'Downloading {name}...')
        urllib.request.urlretrieve(URLS[name], p)
    with open(p, 'r', encoding='utf-8') as f:
        return json.load(f)


def lat_to_merc_y(lat):
    rad = math.radians(max(-85.0, min(85.0, lat)))
    return math.log(math.tan(math.pi / 4.0 + rad / 2.0))


def project_pt(lon, lat, bounds, w, h):
    x = ((lon - bounds['lonMin']) / (bounds['lonMax'] - bounds['lonMin'])) * w
    y_min = lat_to_merc_y(bounds['latMin'])
    y_max = lat_to_merc_y(bounds['latMax'])
    y = (1.0 - (lat_to_merc_y(lat) - y_min) / (y_max - y_min)) * h
    return (x, y)


def extract_paper_grain():
    # Seamless procedural Xuan paper fiber & subtle tea-stain grain (no tile seams)
    return None


def generate_paper_texture(h, w, seed=101):
    rng = np.random.default_rng(seed)
    fine = rng.normal(0.0, 4.2, (h, w)).astype(np.float32)
    # Horizontal & vertical paper fibers
    h_fib = rng.normal(0.0, 2.5, (h, max(4, w // 12))).astype(np.float32)
    h_fib = np.array(Image.fromarray(np.clip(h_fib + 128, 0, 255).astype(np.uint8)).resize((w, h), Image.Resampling.BILINEAR), dtype=np.float32) - 128.0
    mottle = (fbm_noise(h, w, seed=seed + 7) - 0.5) * 18.0
    tex = fine + h_fib * 0.55 + mottle
    return tex[:, :, None]


def fbm_noise(h, w, seed=42):
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    for scale, weight in [(64, 0.50), (24, 0.30), (8, 0.20)]:
        gh = max(2, h // scale)
        gw = max(2, w // scale)
        grid = rng.uniform(0.0, 1.0, (gh, gw)).astype(np.float32)
        up = np.array(Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC), dtype=np.float32) / 255.0
        acc += up * weight
    return acc


def draw_qinghai_waves(draw, sea_mask_np, w, h, seed=7):
    rng = np.random.default_rng(seed)
    step_y = int(h * 0.085)
    step_x = int(w * 0.13)
    for gy in range(step_y // 2, h - step_y // 2, step_y):
        for gx in range(step_x // 2, w - step_x // 2, step_x):
            jx = gx + int(rng.integers(-step_x // 4, step_x // 4))
            jy = gy + int(rng.integers(-step_y // 4, step_y // 4))
            if not (0 <= jx < w and 0 <= jy < h):
                continue
            # Ensure well inside ocean (check 18px radius)
            y0, y1 = max(0, jy - 24), min(h, jy + 24)
            x0, x1 = max(0, jx - 30), min(w, jx + 30)
            if sea_mask_np[y0:y1, x0:x1].mean() < 0.92:
                continue
            kind = rng.random()
            if kind < 0.48:
                # Gentle rippled water lines
                for k in range(3):
                    ry = jy + k * 7
                    pts = []
                    for t in range(-28, 29, 6):
                        pts.append((jx + t, ry + math.sin(t * 0.14 + k) * 2.5))
                    draw.line(pts, fill=(44, 64, 78, 130), width=2)
            elif kind < 0.85:
                # Concentric Qinghai wave arcs (青海波)
                for r in (14, 22, 30):
                    bbox = [jx - r, jy - r * 0.7, jx + r, jy + r * 0.7]
                    draw.arc(bbox, start=200, end=340, fill=(38, 56, 68, 145), width=2)
                    draw.arc([bbox[0], bbox[1] - 2, bbox[2], bbox[3] - 2], start=210, end=330, fill=(238, 230, 210, 120), width=2)
            else:
                # Curling Hokusai-style Sumi-e wave crest
                pts = [(jx - 32, jy + 10), (jx - 14, jy - 8), (jx + 4, jy - 14), (jx + 16, jy - 6), (jx + 10, jy + 4)]
                draw.line(pts, fill=(35, 52, 64, 175), width=3)
                draw.line([(jx - 26, jy + 13), (jx - 6, jy - 4), (jx + 10, jy - 8)], fill=(242, 234, 216, 165), width=2)


def draw_mountain_strokes(draw, land_mask_np, mtn_field, w, h, seed=19):
    rng = np.random.default_rng(seed)
    step = int(min(w, h) * 0.045)
    for y in range(step, h - step, step):
        for x in range(step, w - step, step):
            if land_mask_np[y, x] < 0.9 or mtn_field[y, x] < 0.36:
                continue
            if rng.random() > 0.58:
                continue
            jx = x + int(rng.integers(-step // 3, step // 3))
            jy = y + int(rng.integers(-step // 3, step // 3))
            if not (15 < jx < w - 15 and 15 < jy < h - 15) or land_mask_np[jy, jx] < 0.9:
                continue
            mw = int(rng.integers(22, 42))
            mh = int(mw * rng.uniform(0.38, 0.58))
            # Soft malachite-ink ridge peak
            ridge = [(jx - mw, jy + mh * 0.4), (jx - mw * 0.35, jy - mh * 0.3), (jx, jy - mh), (jx + mw * 0.35, jy - mh * 0.25), (jx + mw, jy + mh * 0.45)]
            draw.line(ridge, fill=(74, 70, 54, 105), width=3)
            # Shading stroke (皴法) on right slope
            draw.line([(jx, jy - mh), (jx + mw * 0.45, jy + mh * 0.2)], fill=(86, 102, 74, 80), width=4)


def draw_clouds(overlay, w, h, seed=31):
    rng = np.random.default_rng(seed)
    cloud_layer = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    cdraw = ImageDraw.Draw(cloud_layer, 'RGBA')
    anchors = [(0.11, 0.12), (0.87, 0.14), (0.12, 0.88), (0.86, 0.86)]
    for ax, ay in anchors:
        if rng.random() < 0.25:
            continue
        cx = int(ax * w + rng.integers(-int(w * 0.03), int(w * 0.03)))
        cy = int(ay * h + rng.integers(-int(h * 0.025), int(h * 0.025)))
        cw = int(w * rng.uniform(0.14, 0.20))
        ch = int(cw * 0.22)
        # Soft wispy Sumi-e mist ribbon
        pts = []
        for i in range(16):
            ang = (i / 16.0) * math.pi * 2
            lobe = 1.0 + 0.28 * math.sin(ang * 3.0) + 0.14 * math.cos(ang * 5.0)
            pts.append((cx + math.cos(ang) * cw * 0.62 * lobe, cy + math.sin(ang) * ch * 0.55 * lobe))
        cdraw.polygon(pts, fill=(244, 236, 218, 125))
        cdraw.line(pts + [pts[0]], fill=(108, 98, 84, 72), width=2)
    cloud_layer = cloud_layer.filter(ImageFilter.GaussianBlur(1.5))
    overlay.alpha_composite(cloud_layer)


def render_one_map(name, out_w, out_h, bounds, region_kind, land_geo, rivers_geo, lakes_geo, grain_tile):
    # 2x supersampling
    w, h = out_w * 2, out_h * 2

    # 1. Land mask (supersampled)
    land_mask = Image.new('L', (w, h), 0)
    lm_draw = ImageDraw.Draw(land_mask)
    land_polys_px = []
    for feat in land_geo['features']:
        geom = feat.get('geometry')
        if not geom:
            continue
        polys = [geom['coordinates']] if geom['type'] == 'Polygon' else (geom['coordinates'] if geom['type'] == 'MultiPolygon' else [])
        for poly in polys:
            outer = poly[0]
            lons = [p[0] for p in outer]
            lats = [p[1] for p in outer]
            if max(lons) < bounds['lonMin'] - 2 or min(lons) > bounds['lonMax'] + 2 or max(lats) < bounds['latMin'] - 2 or min(lats) > bounds['latMax'] + 2:
                continue
            pts = [project_pt(lon, lat, bounds, w, h) for lon, lat in outer]
            if len(pts) >= 3:
                lm_draw.polygon(pts, fill=255)
                land_polys_px.append(pts)

    land_np = np.array(land_mask, dtype=np.float32) / 255.0
    sea_np = 1.0 - land_np

    # Shoreline gradient for watercolor pooling
    shore_blur = np.array(land_mask.filter(ImageFilter.GaussianBlur(18)), dtype=np.float32) / 255.0
    sea_shore = np.clip(shore_blur * sea_np * 2.2, 0.0, 1.0)
    land_shore = np.clip((1.0 - shore_blur) * land_np * 2.2, 0.0, 1.0)

    # 2. Procedural fBm + mountain field
    noise = fbm_noise(h, w, seed=abs(hash(name)) % 10000)
    mtn_field = np.zeros((h, w), dtype=np.float32)
    belts = MTN_BELTS_CN if region_kind == 'cn' else MTN_BELTS_JP
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    for mlon, mlat, rad_deg, inten in belts:
        mx, my = project_pt(mlon, mlat, bounds, w, h)
        mx2, _ = project_pt(mlon + rad_deg, mlat, bounds, w, h)
        rad_px = max(40.0, abs(mx2 - mx))
        dist2 = ((xx - mx) ** 2 + (yy - my) ** 2) / (rad_px ** 2)
        mtn_field += np.exp(-dist2 * 1.4) * inten
    mtn_field = np.clip(mtn_field * (0.55 + 0.75 * noise), 0.0, 1.0)

    # 3. Base colors matching assets/ui_worldmap.jpg
    # Land: warm Xuan paper (#E8DCBF) -> ochre foothills (#CBB993) -> malachite green (#839772) -> ink shadow (#5F624D)
    land_rgb = np.zeros((h, w, 3), dtype=np.float32)
    land_rgb[:, :, 0] = 234 - 24 * noise - 85 * np.clip(mtn_field - 0.25, 0, 1) - 18 * land_shore
    land_rgb[:, :, 1] = 222 - 20 * noise - 58 * np.clip(mtn_field - 0.25, 0, 1) - 16 * land_shore
    land_rgb[:, :, 2] = 192 - 24 * noise - 82 * np.clip(mtn_field - 0.25, 0, 1) - 20 * land_shore
    # Extra blue-green mineral wash on mountain peaks
    peak = np.clip((mtn_field - 0.42) * 1.6, 0, 1)
    land_rgb[:, :, 0] = land_rgb[:, :, 0] * (1 - peak * 0.35) + 104 * peak * 0.35
    land_rgb[:, :, 1] = land_rgb[:, :, 1] * (1 - peak * 0.35) + 126 * peak * 0.35
    land_rgb[:, :, 2] = land_rgb[:, :, 2] * (1 - peak * 0.35) + 96 * peak * 0.35

    # Ocean: slate-indigo watercolor (#5A7788) with deeper offshore (#4A6576) & lighter coastal wash (#7895A2)
    sea_rgb = np.zeros((h, w, 3), dtype=np.float32)
    sea_rgb[:, :, 0] = 78 + 26 * noise + 22 * sea_shore
    sea_rgb[:, :, 1] = 107 + 26 * noise + 24 * sea_shore
    sea_rgb[:, :, 2] = 124 + 24 * noise + 20 * sea_shore

    base = land_rgb * land_np[:, :, None] + sea_rgb * sea_np[:, :, None]

    # 4. Seamless Xuan paper grain & tea-stain wash
    paper_tex = generate_paper_texture(h, w, seed=abs(hash(name + 'p')) % 9973)
    base = np.clip(base + paper_tex, 0, 255).astype(np.uint8)

    img = Image.fromarray(base, mode='RGB').convert('RGBA')
    overlay = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay, 'RGBA')

    # 5. Qinghai waves in sea + mountain ink strokes on land
    draw_qinghai_waves(odraw, sea_np, w, h, seed=abs(hash(name)) % 997)
    draw_mountain_strokes(odraw, land_np, mtn_field, w, h, seed=abs(hash(name + 'm')) % 997)

    # 6. Rivers & Lakes from Natural Earth
    for feat in rivers_geo['features']:
        geom = feat.get('geometry')
        if not geom:
            continue
        lines = [geom['coordinates']] if geom['type'] == 'LineString' else (geom['coordinates'] if geom['type'] == 'MultiLineString' else [])
        for line in lines:
            lons = [p[0] for p in line]
            lats = [p[1] for p in line]
            if max(lons) < bounds['lonMin'] - 1 or min(lons) > bounds['lonMax'] + 1 or max(lats) < bounds['latMin'] - 1 or min(lats) > bounds['latMax'] + 1:
                continue
            pts = [project_pt(lon, lat, bounds, w, h) for lon, lat in line]
            if len(pts) >= 2:
                odraw.line(pts, fill=(66, 102, 118, 195), width=4)
                odraw.line(pts, fill=(116, 152, 166, 150), width=2)

    for feat in lakes_geo['features']:
        geom = feat.get('geometry')
        if not geom:
            continue
        polys = [geom['coordinates']] if geom['type'] == 'Polygon' else (geom['coordinates'] if geom['type'] == 'MultiPolygon' else [])
        for poly in polys:
            outer = poly[0]
            lons = [p[0] for p in outer]
            lats = [p[1] for p in outer]
            if max(lons) < bounds['lonMin'] - 1 or min(lons) > bounds['lonMax'] + 1 or max(lats) < bounds['latMin'] - 1 or min(lats) > bounds['latMax'] + 1:
                continue
            pts = [project_pt(lon, lat, bounds, w, h) for lon, lat in outer]
            if len(pts) >= 3:
                odraw.polygon(pts, fill=(134, 166, 178, 225), outline=(56, 76, 86, 210))

    # 7. Crisp dark-ink coastlines
    for pts in land_polys_px:
        odraw.line(pts + [pts[0]], fill=(44, 38, 30, 230), width=3)

    # 8. Subtle clouds in corners
    draw_clouds(overlay, w, h, seed=abs(hash(name + 'c')) % 997)

    # 9. Calligraphic geographic labels (毛笔题地名)
    labels = LABELS_CN if region_kind == 'cn' else LABELS_JP
    font_reg = ImageFont.truetype(str(FONT_PATH), 34)
    font_wat = ImageFont.truetype(str(FONT_PATH), 28)
    for lon, lat, text, kind in labels:
        if not (bounds['lonMin'] + 0.3 < lon < bounds['lonMax'] - 0.3 and bounds['latMin'] + 0.25 < lat < bounds['latMax'] - 0.25):
            continue
        lx, ly = project_pt(lon, lat, bounds, w, h)
        font = font_reg if kind == 'region' else font_wat
        col = (54, 42, 30, 175) if kind == 'region' else (30, 48, 60, 170)
        halo = (242, 233, 213, 150) if kind == 'region' else (188, 208, 216, 135)
        for dx, dy in [(-2, 0), (2, 0), (0, -2), (0, 2)]:
            odraw.text((lx + dx, ly + dy), text, font=font, fill=halo, anchor='mm')
        odraw.text((lx, ly), text, font=font, fill=col, anchor='mm')

    # Composite + gentle edge vignette
    combined = Image.alpha_composite(img, overlay).convert('RGB')
    vig_x = np.linspace(-1, 1, w)[None, :]
    vig_y = np.linspace(-1, 1, h)[:, None]
    vig = 1.0 - 0.14 * np.clip((vig_x ** 2 + vig_y ** 2) * 0.65, 0, 1)
    arr_final = np.clip(np.array(combined, dtype=np.float32) * vig[:, :, None], 0, 255).astype(np.uint8)
    out_img = Image.fromarray(arr_final, mode='RGB').resize((out_w, out_h), Image.Resampling.LANCZOS)

    out_path = ASSETS_DIR / f'{name}.jpg'
    out_img.save(out_path, format='JPEG', quality=80, optimize=True, progressive=True)
    size_kb = out_path.stat().st_size / 1024
    print(f'  Rendered {out_path.name} ({out_w}x{out_h}) -> {size_kb:.1f} KB')


def main():
    land10 = load_geo('land10')
    rivers10 = load_geo('rivers10')
    lakes10 = load_geo('lakes10')
    grain = extract_paper_grain()
    for name, w, h, bounds, kind in MAP_SPECS:
        render_one_map(name, w, h, bounds, kind, land10, rivers10, lakes10, grain)
    print('All 12 Sumi-e basemaps rendered!')


if __name__ == '__main__':
    main()
