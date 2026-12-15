// Preloads Sumi-e x Ukiyo-e artwork assets from ./assets/
// Gracefully falls back if offline/not yet loaded; zero 404s.

const ASSET_BASE = './assets';

export const ASSETS = {
  maps: {},
  chars: {},
  bosses: {},
  ui: {},
  ready: false,
};

const MAP_FILES = {
  '01_kokin': 'map_01_kokin.jpg',
  '02_kanto': 'map_02_kanto.jpg',
  '03_sekiheki': 'map_03_sekiheki.jpg',
  '04_okehazama': 'map_04_okehazama.jpg',
  '05_nagashino': 'map_05_nagashino.jpg',
  '06_sekigahara': 'map_06_sekigahara.jpg',
  '07_ranse': 'map_07_ranse.jpg',
  '08_siege': 'map_08_siege.jpg',
  '09_escort': 'map_09_escort.jpg',
  '10_shu_mountain': 'map_10_shu_mountain.jpg',
  '11_shu_wuzhang': 'map_11_shu_wuzhang.jpg',
  '12_jp_castle': 'map_12_jp_castle.jpg',
  '13_jp_honnoji': 'map_13_jp_honnoji.jpg',
  '14_jp_river': 'map_14_jp_river.jpg',
  '15_jp_retreat': 'map_15_jp_retreat.jpg',
};

const UI_FILES = {
  menuBg: 'ui_menu_bg.jpg',
  worldMap: 'ui_worldmap.jpg',
  paperTex: 'ui_paper_tex.jpg',
  zhugeliang_if: 'portrait_zhugeliang_if.jpg',
  nobunaga_if: 'portrait_nobunaga_if.jpg',
};

function loadInto(bucket, key, filename) {
  if (typeof Image === 'undefined') return;
  const img = new Image();
  img.onload = () => {
    bucket[key] = img;
  };
  img.src = `${ASSET_BASE}/${filename}`;
}

export function initAssets() {
  if (ASSETS.ready) return;
  ASSETS.ready = true;
  for (const [k, f] of Object.entries(MAP_FILES)) loadInto(ASSETS.maps, k, f);
  for (const [k, f] of Object.entries(UI_FILES)) loadInto(ASSETS.ui, k, f);
}

export function getMapArt(mapId) {
  return ASSETS.maps[mapId] || null;
}

export function getMapArtUrl(mapId) {
  const f = MAP_FILES[mapId];
  return f ? `${ASSET_BASE}/${f}` : '';
}

export function getCharArt(generalId) {
  return ASSETS.chars[generalId] || null;
}

export function getBossArt(bossId) {
  return ASSETS.bosses[bossId] || null;
}
