// Pre-rendered Sumi-e basemap metadata & exact Web Mercator projection + collision-free node layout

export const GEO_MAPS = {
  shu_all: { img: 'assets/map_geo_shu_all.jpg', width: 750, height: 900, bounds: { lonMin: 100.5, lonMax: 123.5, latMin: 25.0, latMax: 42.5 } },
  shu_v1:  { img: 'assets/map_geo_shu_v1.jpg',  width: 750, height: 900, bounds: { lonMin: 110.5, lonMax: 121.0, latMin: 32.0, latMax: 41.5 } },
  shu_v2:  { img: 'assets/map_geo_shu_v2.jpg',  width: 750, height: 900, bounds: { lonMin: 109.5, lonMax: 116.5, latMin: 26.5, latMax: 35.0 } },
  shu_v3:  { img: 'assets/map_geo_shu_v3.jpg',  width: 750, height: 900, bounds: { lonMin: 102.5, lonMax: 109.0, latMin: 29.2, latMax: 35.2 } },
  shu_v4:  { img: 'assets/map_geo_shu_v4.jpg',  width: 750, height: 900, bounds: { lonMin: 103.5, lonMax: 114.2, latMin: 28.5, latMax: 37.2 } },

  oda_all: { img: 'assets/map_geo_oda_all.jpg', width: 750, height: 900, bounds: { lonMin: 134.4, lonMax: 139.8, latMin: 33.8, latMax: 37.4 } },
  oda_v1:  { img: 'assets/map_geo_oda_v1.jpg',  width: 750, height: 900, bounds: { lonMin: 135.95, lonMax: 137.65, latMin: 34.45, latMax: 35.75 } },
  oda_v2:  { img: 'assets/map_geo_oda_v2.jpg',  width: 750, height: 900, bounds: { lonMin: 135.45, lonMax: 137.45, latMin: 34.70, latMax: 36.15 } },
  oda_v3:  { img: 'assets/map_geo_oda_v3.jpg',  width: 750, height: 900, bounds: { lonMin: 135.60, lonMax: 138.45, latMin: 34.25, latMax: 36.10 } },
  oda_v4:  { img: 'assets/map_geo_oda_v4.jpg',  width: 750, height: 900, bounds: { lonMin: 134.60, lonMax: 139.60, latMin: 33.90, latMax: 37.20 } },

  campaign_cn: { img: 'assets/map_geo_campaign_cn.jpg', width: 750, height: 520, bounds: { lonMin: 106.0, lonMax: 122.5, latMin: 26.5, latMax: 41.0 } },
  campaign_jp: { img: 'assets/map_geo_campaign_jp.jpg', width: 750, height: 520, bounds: { lonMin: 135.0, lonMax: 138.8, latMin: 34.2, latMax: 36.4 } },
};

function latToMercY(lat) {
  const rad = (Math.max(-85, Math.min(85, lat)) * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

export function projectLatLngPct(lat, lng, mapMeta) {
  const { bounds } = mapMeta;
  const x = ((lng - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * 100;
  const yMin = latToMercY(bounds.latMin);
  const yMax = latToMercY(bounds.latMax);
  const y = (1 - (latToMercY(lat) - yMin) / (yMax - yMin)) * 100;
  return { x, y };
}

/**
 * Deterministic screen-space collision solver for map nodes + plaques.
 * items: [{ px, py }] in percentage (0..100).
 * frameW, frameH: reference CSS pixel dimensions (e.g. 345 x 414).
 * boxW, boxH: minimum clear bounding box around each node+label in CSS px.
 * Returns [{ px, py, bx, by, displaced }] in percentage (0..100).
 */
export function resolveNodeLayout(items, frameW = 345, frameH = 414, boxW = 92, boxH = 84) {
  const padX = Math.max(boxW * 0.54, 48);
  const padYTop = 30;
  const padYBot = Math.max(boxH * 0.65, 52);

  const nodes = items.map((it, idx) => {
    const ax = (it.px / 100) * frameW;
    const ay = (it.py / 100) * frameH;
    return {
      idx,
      ax,
      ay,
      x: Math.max(padX, Math.min(frameW - padX, ax)),
      y: Math.max(padYTop, Math.min(frameH - padYBot, ay)),
    };
  });

  // Deterministic iterative repulsion
  for (let iter = 0; iter < 60; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
          // Break exact/near ties along a clean radial direction
          dx = (i % 2 === 0 ? -1 : 1) * 1.5;
          dy = -1.5;
        }
        const ox = boxW - Math.abs(dx);
        const oy = boxH - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) {
            const push = ox * 0.54 * (dx >= 0 ? 1 : -1);
            a.x -= push;
            b.x += push;
          } else {
            const push = oy * 0.54 * (dy >= 0 ? 1 : -1);
            a.y -= push;
            b.y += push;
          }
        }
      }
      // Gentle tether to true geographic pin
      nodes[i].x += (nodes[i].ax - nodes[i].x) * 0.04;
      nodes[i].y += (nodes[i].ay - nodes[i].y) * 0.04;
      // Clamp inside visible frame
      nodes[i].x = Math.max(padX, Math.min(frameW - padX, nodes[i].x));
      nodes[i].y = Math.max(padYTop, Math.min(frameH - padYBot, nodes[i].y));
    }
  }

  return nodes.map((n, i) => {
    const dist = Math.hypot(n.x - n.ax, n.y - n.ay);
    return {
      px: items[i].px,
      py: items[i].py,
      bx: (n.x / frameW) * 100,
      by: (n.y / frameH) * 100,
      displaced: dist > 10,
    };
  });
}
