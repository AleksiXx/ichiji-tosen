import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'geoData.js');

const URLS = {
  land50: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson',
  rivers50: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_rivers_lake_centerlines.geojson',
  lakes50: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_lakes.geojson',
  land10: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',
  rivers10: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson',
  lakes10: 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_lakes.geojson',
};

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchJson(res.headers.location));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

// Web Mercator projection helpers
function latToMercY(lat) {
  const rad = (Math.max(-85, Math.min(85, lat)) * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

function projectPt(lon, lat, bounds, w, h) {
  const xMin = bounds.lonMin;
  const xMax = bounds.lonMax;
  const yMin = latToMercY(bounds.latMin);
  const yMax = latToMercY(bounds.latMax);
  const x = ((lon - xMin) / (xMax - xMin)) * w;
  const y = (1 - (latToMercY(lat) - yMin) / (yMax - yMin)) * h;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Douglas-Peucker simplification in projected pixel space
function perpDist(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function simplifyDP(pts, eps) {
  if (pts.length <= 2) return pts;
  let maxD = 0;
  let idx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = perpDist(pts[i], pts[0], pts[pts.length - 1]);
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD > eps) {
    const left = simplifyDP(pts.slice(0, idx + 1), eps);
    const right = simplifyDP(pts.slice(idx), eps);
    return [...left.slice(0, -1), ...right];
  }
  return [pts[0], pts[pts.length - 1]];
}

// Sutherland-Hodgman polygon clipping to [0..w, 0..h]
function clipPolygonToBox(ring, w, h) {
  const edges = [
    { inside: p => p[0] >= -20, intersect: (a, b) => { const t = (-20 - a[0]) / (b[0] - a[0]); return [-20, a[1] + t * (b[1] - a[1])]; } },
    { inside: p => p[0] <= w + 20, intersect: (a, b) => { const t = (w + 20 - a[0]) / (b[0] - a[0]); return [w + 20, a[1] + t * (b[1] - a[1])]; } },
    { inside: p => p[1] >= -20, intersect: (a, b) => { const t = (-20 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), -20]; } },
    { inside: p => p[1] <= h + 20, intersect: (a, b) => { const t = (h + 20 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), h + 20]; } },
  ];
  let out = ring;
  for (const edge of edges) {
    const inp = out;
    out = [];
    if (inp.length === 0) break;
    let s = inp[inp.length - 1];
    for (const e of inp) {
      if (edge.inside(e)) {
        if (!edge.inside(s)) out.push(edge.intersect(s, e));
        out.push(e);
      } else if (edge.inside(s)) {
        out.push(edge.intersect(s, e));
      }
      s = e;
    }
  }
  return out;
}

function ringBBox(ring) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of ring) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY };
}

function ptsToPath(pts, close = false) {
  if (pts.length < 2) return '';
  const parts = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`);
  if (close) parts.push('Z');
  return parts.join('');
}

function buildRegion(name, bounds, w, h, landGeo, riversGeo, lakesGeo, eps = 1.6) {
  const landPaths = [];
  const riverPaths = [];
  const lakePaths = [];

  for (const feat of landGeo.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    const polys = geom.type === 'Polygon' ? [geom.coordinates] : (geom.type === 'MultiPolygon' ? geom.coordinates : []);
    for (const poly of polys) {
      const outer = poly[0];
      const bb = ringBBox(outer);
      if (bb.maxX < bounds.lonMin - 2 || bb.minX > bounds.lonMax + 2 || bb.maxY < bounds.latMin - 2 || bb.minY > bounds.latMax + 2) continue;
      const proj = outer.map(([lon, lat]) => projectPt(lon, lat, bounds, w, h));
      const clipped = clipPolygonToBox(proj, w, h);
      if (clipped.length < 3) continue;
      const simp = simplifyDP(clipped, eps);
      if (simp.length >= 3) landPaths.push(ptsToPath(simp, true));
    }
  }

  for (const feat of riversGeo.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    const lines = geom.type === 'LineString' ? [geom.coordinates] : (geom.type === 'MultiLineString' ? geom.coordinates : []);
    for (const line of lines) {
      const bb = ringBBox(line);
      if (bb.maxX < bounds.lonMin - 1 || bb.minX > bounds.lonMax + 1 || bb.maxY < bounds.latMin - 1 || bb.minY > bounds.latMax + 1) continue;
      const proj = line.map(([lon, lat]) => projectPt(lon, lat, bounds, w, h));
      const simp = simplifyDP(proj, eps);
      if (simp.length >= 2) riverPaths.push(ptsToPath(simp, false));
    }
  }

  for (const feat of lakesGeo.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    const polys = geom.type === 'Polygon' ? [geom.coordinates] : (geom.type === 'MultiPolygon' ? geom.coordinates : []);
    for (const poly of polys) {
      const outer = poly[0];
      const bb = ringBBox(outer);
      if (bb.maxX < bounds.lonMin || bb.minX > bounds.lonMax || bb.maxY < bounds.latMin || bb.minY > bounds.latMax) continue;
      const proj = outer.map(([lon, lat]) => projectPt(lon, lat, bounds, w, h));
      const clipped = clipPolygonToBox(proj, w, h);
      if (clipped.length >= 3) {
        const simp = simplifyDP(clipped, eps * 0.7);
        if (simp.length >= 3) lakePaths.push(ptsToPath(simp, true));
      }
    }
  }

  console.log(`Region ${name}: ${landPaths.length} land, ${riverPaths.length} rivers, ${lakePaths.length} lakes`);
  return { bounds, width: w, height: h, landPaths, riverPaths, lakePaths };
}

async function main() {
  console.log('Downloading Natural Earth GeoJSON...');
  const [land50, rivers50, lakes50, land10, rivers10, lakes10] = await Promise.all([
    fetchJson(URLS.land50),
    fetchJson(URLS.rivers50),
    fetchJson(URLS.lakes50),
    fetchJson(URLS.land10),
    fetchJson(URLS.rivers10),
    fetchJson(URLS.lakes10),
  ]);

  const W = 1000;
  const H = 750;

  const GEO_SHU = buildRegion('GEO_SHU', { lonMin: 101.0, lonMax: 123.0, latMin: 25.0, latMax: 42.0 }, W, H, land50, rivers50, lakes50, 1.8);
  const GEO_ODA = buildRegion('GEO_ODA', { lonMin: 134.2, lonMax: 140.0, latMin: 33.8, latMax: 37.4 }, W, H, land10, rivers10, lakes10, 1.5);
  const GEO_CAMPAIGN = buildRegion('GEO_CAMPAIGN', { lonMin: 108.0, lonMax: 141.0, latMin: 26.0, latMax: 41.5 }, W, H, land50, rivers50, lakes50, 2.0);

  const out = `// Auto-generated from Natural Earth public domain vector data via scripts/fetch-geo.mjs
// Exact Web Mercator projection shared between coastlines, rivers, lakes, and stage nodes.

export function latToMercY(lat) {
  const rad = (Math.max(-85, Math.min(85, lat)) * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

export function projectLatLng(lat, lng, region) {
  const { bounds, width, height } = region;
  const yMin = latToMercY(bounds.latMin);
  const yMax = latToMercY(bounds.latMax);
  const x = ((lng - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * width;
  const y = (1 - (latToMercY(lat) - yMin) / (yMax - yMin)) * height;
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

export const GEO_SHU = ${JSON.stringify(GEO_SHU)};

export const GEO_ODA = ${JSON.stringify(GEO_ODA)};

export const GEO_CAMPAIGN = ${JSON.stringify(GEO_CAMPAIGN)};
`;

  fs.writeFileSync(OUT_FILE, out, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, OUT_FILE)} (${Math.round(fs.statSync(OUT_FILE).size / 1024)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
