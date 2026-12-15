import { CONSTANTS } from '../data/constants.js';
import { GENERAL_MAP } from '../data/generals.js';
import { TILE_SKIN_MAP } from '../data/weapons.js';

const TROOP_BG = {
  blade: '#E9D9C4',
  spear: '#DCE2DA',
  bow: '#E4DEC8',
  cannon: '#E9D2C4',
};

const LEVEL_KANJI = ['1', '2', '3', '4', '5'];

function getTileFactionColor(tile) {
  if (tile.kind !== 'name') return null;
  for (const g of Object.values(GENERAL_MAP)) {
    if (g.glyphs.includes(tile.char)) {
      return g.faction === 'sg' ? '#2F6F5E' : '#1F2A44';
    }
  }
  return null;
}

export function drawSingleTile(ctx, tile, x, y, size, opts = {}) {
  if (!tile) return;
  const skin = TILE_SKIN_MAP[opts.skinId || 'default'] || TILE_SKIN_MAP.default;
  const pad = opts.pad ?? 3;
  const tx = x + pad;
  const ty = y + pad;
  const ts = size - pad * 2;
  const rad = 6;
  const isLv5 = tile.hasLevel && tile.level >= 5;

  ctx.save();

  // Glow if bond missing 1 member
  if (opts.bondGlow) {
    const pulse = 0.55 + 0.45 * Math.sin((opts.time || 0) * Math.PI * 2 / 1.2);
    ctx.shadowColor = `rgba(201, 162, 39, ${pulse})`;
    ctx.shadowBlur = 10;
  }

  // Thick paper shadow bottom 4px
  ctx.fillStyle = '#D8C7A0';
  roundRectPath(ctx, tx, ty + 2, ts, ts, rad);
  ctx.fill();

  // Tile body
  let bg = skin.bg;
  if (opts.skinId === 'default' && tile.kind === 'troop') {
    bg = TROOP_BG[tile.troopType] || skin.bg;
  }
  ctx.fillStyle = bg;
  roundRectPath(ctx, tx, ty, ts, ts - 2, rad);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Skin subtle motif
  if (skin.motif === 'flame') {
    ctx.fillStyle = 'rgba(232, 116, 42, 0.18)';
    ctx.fillRect(tx + 2, ty + ts - 8, ts - 4, 5);
  } else if (skin.motif === 'wave') {
    ctx.strokeStyle = 'rgba(31, 63, 106, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(tx + ts * 0.5, ty + ts - 4, 10, Math.PI, 0);
    ctx.stroke();
  }

  // Border (2px ink or Lv5 gold)
  ctx.strokeStyle = isLv5 ? '#C9A227' : skin.border;
  ctx.lineWidth = isLv5 ? 2.4 : 2;
  roundRectPath(ctx, tx, ty, ts, ts - 2, rad);
  ctx.stroke();

  // Inner faction trim for name tiles
  if (tile.kind === 'name' && !isLv5) {
    const fCol = getTileFactionColor(tile);
    if (fCol) {
      ctx.strokeStyle = fCol;
      ctx.lineWidth = 1;
      roundRectPath(ctx, tx + 2.5, ty + 2.5, ts - 5, ts - 7, 4);
      ctx.stroke();
    }
  }

  // Disabled (fog/lightning) dim
  if (opts.disabled) {
    ctx.fillStyle = 'rgba(140, 130, 121, 0.55)';
    roundRectPath(ctx, tx, ty, ts, ts - 2, rad);
    ctx.fill();
  }

  // Kanji character (Yuji Syuku, 68% height) with pictographic attack animations for 刀, 槍, 弓, 砲
  const cx = tx + ts * 0.5;
  const cy = ty + ts * 0.49;
  const anim = opts.atkAnim;
  ctx.save();
  ctx.translate(cx, cy);

  if (anim && tile.kind === 'troop') {
    const p = Math.max(0, Math.min(1, anim.progress));
    const ang = anim.angle || 0;
    const dx = Math.cos(ang);
    const dy = Math.sin(ang);

    if (anim.type === 'bow') {
      // Pictographic bow: draw back string & bend the '弓' glyph elastically, then snap forward
      const pull = p < 0.65 ? (p / 0.65) : Math.max(0, 1 - (p - 0.65) / 0.35);
      ctx.rotate(ang);
      ctx.scale(1 - pull * 0.24, 1 + pull * 0.26);
      // Taut bowstring & arrow notch
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-2, -ts * 0.28);
      ctx.lineTo(-2 - pull * 9, 0);
      ctx.lineTo(-2, ts * 0.28);
      ctx.stroke();
      // Arrow shaft
      ctx.strokeStyle = '#B3262A';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-2 - pull * 9, 0);
      ctx.lineTo(ts * 0.36 - pull * 6, 0);
      ctx.stroke();
      ctx.rotate(-ang);
    } else if (anim.type === 'blade') {
      // Pictographic blade: wind back and slash sharply toward target
      const lunge = Math.sin(p * Math.PI) * 5;
      const swing = p < 0.3 ? (-0.55 * (p / 0.3)) : (-0.55 + 1.35 * ((p - 0.3) / 0.7));
      ctx.translate(dx * lunge, dy * lunge);
      ctx.rotate(swing * (dx >= 0 ? 1 : -1));
      if (p >= 0.28 && p <= 0.85) {
        ctx.strokeStyle = 'rgba(179, 38, 42, 0.75)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, ts * 0.36, ang - 0.7, ang + 0.7);
        ctx.stroke();
      }
    } else if (anim.type === 'spear') {
      // Pictographic spear: coil briefly then pierce forward along angle
      const thrust = p < 0.22 ? (-3 * (p / 0.22)) : (Math.sin(((p - 0.22) / 0.78) * Math.PI) * 9);
      ctx.translate(dx * thrust, dy * thrust);
      ctx.rotate(ang);
      ctx.scale(1 + Math.max(0, thrust) * 0.035, 1 - Math.max(0, thrust) * 0.015);
      ctx.rotate(-ang);
      if (p > 0.22 && p < 0.75) {
        ctx.strokeStyle = 'rgba(26, 23, 20, 0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(dx * 4, dy * 4);
        ctx.lineTo(dx * (ts * 0.45), dy * (ts * 0.45));
        ctx.stroke();
      }
    } else if (anim.type === 'cannon') {
      // Pictographic cannon: swell & orange muzzle flash, then recoil backward with smoke
      const recoil = p < 0.25 ? (p / 0.25) : Math.max(0, 1 - (p - 0.25) / 0.75);
      ctx.translate(-dx * recoil * 6, -dy * recoil * 6);
      const puff = 1 + recoil * 0.18;
      ctx.scale(puff, puff);
      if (p < 0.4) {
        ctx.fillStyle = `rgba(232, 116, 42, ${0.85 * (1 - p / 0.4)})`;
        ctx.beginPath();
        ctx.arc(dx * (ts * 0.34), dy * (ts * 0.34), 6 * (1 - p), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.fillStyle = isLv5 ? '#8A6A10' : skin.text;
  ctx.font = `bold ${Math.round(ts * 0.62)}px "Yuji Syuku", "LXGW WenKai", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tile.char, 0, 0);
  ctx.restore();

  // Top-left mini troop badge for troop tiles
  if (tile.kind === 'troop') {
    if (tile.troopType === 'spear') {
      const sz = Math.max(9, Math.round(ts * 0.22));
      const bx = tx + 3;
      const by = ty + 3;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#3E2E1E';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx, by + sz);
      ctx.lineTo(bx + sz * 0.72, by + sz * 0.28);
      ctx.stroke();

      // Crimson tassel below spearhead collar
      ctx.strokeStyle = '#B3262A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bx + sz * 0.68, by + sz * 0.32);
      ctx.lineTo(bx + sz * 0.56, by + sz * 0.58);
      ctx.moveTo(bx + sz * 0.68, by + sz * 0.32);
      ctx.lineTo(bx + sz * 0.84, by + sz * 0.46);
      ctx.stroke();

      // Pointed steel spearhead
      ctx.fillStyle = '#3A4654';
      ctx.beginPath();
      ctx.moveTo(bx + sz, by);
      ctx.lineTo(bx + sz * 0.62, by + sz * 0.20);
      ctx.lineTo(bx + sz * 0.72, by + sz * 0.28);
      ctx.lineTo(bx + sz * 0.80, by + sz * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      const bx = tx + 3;
      const by = ty + 3;
      const sz = Math.max(7, Math.round(ts * 0.19));
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (tile.troopType === 'blade') {
        // Ink katana / dao blade
        ctx.strokeStyle = '#5A4A3E';
        ctx.lineWidth = Math.max(1.3, sz * 0.17);
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.1, by + sz * 0.9);
        ctx.lineTo(bx + sz * 0.9, by + sz * 0.1);
        ctx.stroke();
        ctx.strokeStyle = '#B3262A';
        ctx.lineWidth = Math.max(1.2, sz * 0.16);
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.2, by + sz * 0.55);
        ctx.lineTo(bx + sz * 0.45, by + sz * 0.8);
        ctx.stroke();
      } else if (tile.troopType === 'bow') {
        // Ink bow arc + arrow
        ctx.strokeStyle = '#5A3A24';
        ctx.lineWidth = Math.max(1.3, sz * 0.16);
        ctx.beginPath();
        ctx.arc(bx + sz * 0.25, by + sz * 0.5, sz * 0.48, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.stroke();
        ctx.strokeStyle = '#3A322C';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.36, by + sz * 0.04);
        ctx.lineTo(bx + sz * 0.36, by + sz * 0.96);
        ctx.moveTo(bx + sz * 0.1, by + sz * 0.5);
        ctx.lineTo(bx + sz * 0.95, by + sz * 0.5);
        ctx.stroke();
      } else {
        // Dark ink cannonball + spark
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.arc(bx + sz * 0.42, by + sz * 0.62, sz * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B3262A';
        ctx.lineWidth = Math.max(1.2, sz * 0.15);
        ctx.beginPath();
        ctx.moveTo(bx + sz * 0.62, by + sz * 0.38);
        ctx.lineTo(bx + sz * 0.88, by + sz * 0.12);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Top-center switchable overlap mark
  if (opts.switchable) {
    ctx.fillStyle = '#B3262A';
    ctx.font = `bold ${Math.max(9, Math.round(ts * 0.22))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('⇄', tx + ts * 0.5, ty + 1);
  }

  // Bottom-right vermilion level seal (skip when part of a formed general frame)
  if (tile.hasLevel && !opts.hideLevelSeal) {
    const sealR = Math.max(6, Math.round(ts * 0.16));
    const sx = tx + ts - sealR - 2;
    const sy = ty + ts - sealR - 3;
    ctx.fillStyle = isLv5 ? '#C9A227' : '#B3262A';
    ctx.fillRect(sx - sealR, sy - sealR, sealR * 2, sealR * 2);
    ctx.fillStyle = '#EFE4CC';
    ctx.font = `bold ${Math.round(sealR * 1.45)}px "LXGW WenKai", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(LEVEL_KANJI[Math.min(4, tile.level - 1)], sx, sy + 0.5);
  }

  ctx.restore();
}

export function renderFormedGeneralFrames(ctx, engine, layout) {
  const { cellSize, offsetX, offsetY } = layout;

  for (const formed of engine.formedGenerals) {
    const gen = GENERAL_MAP[formed.generalId];
    const st = engine.unitStates[formed.key];
    if (!gen || !st) continue;

    let minC = 99, maxC = -1, minR = 99, maxR = -1;
    for (const [c, r] of formed.cells) {
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
    }

    const fx = offsetX + minC * cellSize + 1.5;
    const fy = offsetY + minR * cellSize + 1.5;
    const fw = (maxC - minC + 1) * cellSize - 3;
    const fh = (maxR - minR + 1) * cellSize - 3;
    const factionColor = gen.faction === 'sg' ? '#2F6F5E' : '#1F2A44';

    ctx.save();

    // Continuous 3px ink frame in faction color
    ctx.strokeStyle = factionColor;
    ctx.lineWidth = 3;
    roundRectPath(ctx, fx, fy, fw, fh, 7);
    ctx.stroke();

    // EXP bar above frame (3px height)
    const expObj = engine.generalExp[gen.id] || { exp: 0, level: formed.level };
    const isMax = formed.level >= CONSTANTS.MAX_LEVEL;
    if (isMax) {
      ctx.fillStyle = '#E7C35A';
      ctx.fillRect(fx, fy - 4, fw, 2.5);
      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 9px "Yuji Syuku", serif';
      ctx.textAlign = 'right';
      ctx.fillText('極', fx + fw, fy - 5);
    } else {
      const need = CONSTANTS.EXP_TO_NEXT[formed.level - 1] || 12;
      const pct = Math.min(1, expObj.exp / need);
      ctx.fillStyle = 'rgba(74, 67, 60, 0.30)';
      ctx.fillRect(fx, fy - 4, fw, 3);
      ctx.fillStyle = '#E7C35A';
      ctx.fillRect(fx, fy - 4, fw * pct, 3);
    }

    // Top-left Ult CD ring (only if main or Lv5 junior)
    if (gen.isMain || isMax) {
      const maxCd = formed.ultMaxCd || gen.ultCd;
      const ready = st.ultCd <= 0;
      const progress = ready ? 1 : Math.max(0, 1 - st.ultCd / maxCd);
      const rx = fx + 9;
      const ry = fy + 9;
      ctx.beginPath();
      ctx.arc(rx, ry, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(239, 228, 204, 0.9)';
      ctx.fill();
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.arc(rx, ry, 5.5, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = ready ? '#E7C35A' : factionColor;
      ctx.fill();
    }

    // Top-right Famed weapon badge
    if (formed.hasFamed) {
      ctx.fillStyle = '#7A3AA0';
      ctx.beginPath();
      ctx.arc(fx + fw - 8, fy + 8, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E7C35A';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#EFE4CC';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('名', fx + fw - 8, fy + 8.5);
    }

    // Bottom-right large vermilion general level seal
    ctx.fillStyle = isMax ? '#C9A227' : '#B3262A';
    ctx.fillRect(fx + fw - 15, fy + fh - 15, 15, 15);
    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 1;
    ctx.strokeRect(fx + fw - 15, fy + fh - 15, 15, 15);
    ctx.fillStyle = '#EFE4CC';
    ctx.font = 'bold 11px "LXGW WenKai", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(formed.level), fx + fw - 7.5, fy + fh - 7);

    // Heritage indicator
    if (formed.heritage) {
      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('★', fx + 3, fy + fh - 4);
    }

    ctx.restore();
  }
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}
