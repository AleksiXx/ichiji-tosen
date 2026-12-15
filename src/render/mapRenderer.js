import { CONSTANTS } from '../data/constants.js';
import { GENERAL_MAP } from '../data/generals.js';
import { canPlaceTile } from '../engine/formation.js';
import { getMapArt } from './assets.js';
import { t } from '../data/i18n.js';

export function renderMapAndGrid(ctx, engine, layout, uiState) {
  const { cellSize, offsetX, offsetY, width, height } = layout;
  const map = engine.map;
  const time = engine.battleTime;
  const clearGrid = engine.metaSave.settings.grid === 'clear';

  // 1. Painted Sumi-e x Ukiyo-e battlefield backdrop (with fallback fill)
  ctx.save();
  ctx.fillStyle = map.groundColor || '#EFE4CC';
  ctx.fillRect(0, 0, width, height);

  const bgImg = getMapArt(map.id);
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
    const cvsRatio = width / height;
    let dw = width, dh = height, dx = 0, dy = 0;
    if (cvsRatio > imgRatio) {
      dh = width / imgRatio;
      dy = (height - dh) / 2;
    } else {
      dw = height * imgRatio;
      dx = (width - dw) / 2;
    }
    ctx.drawImage(bgImg, dx, dy, dw, dh);
    // Soft parchment glaze so tiles & ink lines pop cleanly
    ctx.fillStyle = 'rgba(239, 228, 204, 0.16)';
    ctx.fillRect(0, 0, width, height);
  }

  // 2. Cells (Water, Road, Obstacles, Wuchao, S, Z)
  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      const ch = map.grid[r][c];
      const x = offsetX + c * cellSize;
      const y = offsetY + r * cellSize;

      if (ch === '~') {
        // Chibi river waves
        ctx.fillStyle = 'rgba(36, 64, 110, 0.62)';
        ctx.fillRect(x, y, cellSize, cellSize);
        ctx.strokeStyle = 'rgba(244, 241, 232, 0.30)';
        ctx.lineWidth = 1.4;
        for (let w = 0; w < 3; w++) {
          const wy = y + 10 + w * 14;
          const shift = Math.sin(time * 1.8 + w + c) * 4;
          ctx.beginPath();
          ctx.arc(x + cellSize * 0.3 + shift, wy, 7, 0.1 * Math.PI, 0.9 * Math.PI);
          ctx.arc(x + cellSize * 0.7 + shift, wy, 7, 0.1 * Math.PI, 0.9 * Math.PI);
          ctx.stroke();
        }
      } else if (ch === '#' || ch === 'S' || ch === 'Z') {
        // Cool slate-stone flagstone highway (or dark timber pontoon deck on Chibi) for high contrast
        const isChibi = map.id === '03_sekiheki';
        ctx.save();
        ctx.fillStyle = isChibi ? 'rgba(72, 54, 38, 0.88)' : 'rgba(58, 63, 70, 0.86)';
        ctx.fillRect(x, y, cellSize, cellSize);

        // Staggered flagstone / wooden deck seams
        if (isChibi) {
          ctx.strokeStyle = 'rgba(20, 14, 10, 0.42)';
          ctx.lineWidth = 1.4;
          for (let k = 1; k <= 3; k++) {
            const py = y + (cellSize * k) / 4;
            ctx.beginPath();
            ctx.moveTo(x + 2, py);
            ctx.lineTo(x + cellSize - 2, py);
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = 'rgba(20, 22, 26, 0.34)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x, y + cellSize * 0.5);
          ctx.lineTo(x + cellSize, y + cellSize * 0.5);
          ctx.moveTo(x + cellSize * 0.5, y);
          ctx.lineTo(x + cellSize * 0.5, y + cellSize * 0.5);
          ctx.moveTo(x + cellSize * 0.25, y + cellSize * 0.5);
          ctx.lineTo(x + cellSize * 0.25, y + cellSize);
          ctx.moveTo(x + cellSize * 0.75, y + cellSize * 0.5);
          ctx.lineTo(x + cellSize * 0.75, y + cellSize);
          ctx.stroke();

          ctx.fillStyle = 'rgba(220, 224, 228, 0.16)';
          ctx.fillRect(x + 3, y + 3, cellSize * 0.4, 2.5);
          ctx.fillRect(x + cellSize * 0.35, y + cellSize * 0.5 + 3, cellSize * 0.32, 2.5);
        }

        // Crisp outer stone curbs along non-road neighbors so path silhouette pops cleanly
        const isRoadCell = (cc, rr) => {
          const v = map.grid[rr]?.[cc];
          return v === '#' || v === 'S' || v === 'Z';
        };
        const curbs = [
          { adj: !isRoadCell(c, r - 1), x1: x, y1: y + 1.2, x2: x + cellSize, y2: y + 1.2, ix: 0, iy: 2 },
          { adj: !isRoadCell(c, r + 1), x1: x, y1: y + cellSize - 1.2, x2: x + cellSize, y2: y + cellSize - 1.2, ix: 0, iy: -2 },
          { adj: !isRoadCell(c - 1, r), x1: x + 1.2, y1: y, x2: x + 1.2, y2: y + cellSize, ix: 2, iy: 0 },
          { adj: !isRoadCell(c + 1, r), x1: x + cellSize - 1.2, y1: y, x2: x + cellSize - 1.2, y2: y + cellSize, ix: -2, iy: 0 },
        ];
        for (const cb of curbs) {
          if (!cb.adj) continue;
          ctx.strokeStyle = '#181512';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cb.x1, cb.y1);
          ctx.lineTo(cb.x2, cb.y2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(235, 228, 212, 0.45)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cb.x1 + cb.ix, cb.y1 + cb.iy);
          ctx.lineTo(cb.x2 + cb.ix, cb.y2 + cb.iy);
          ctx.stroke();
        }
        ctx.restore();

        if (ch === 'S') _drawSpawnGate(ctx, x, y, cellSize, map.enemyColor);
        if (ch === 'Z') _drawHQ(ctx, x, y, cellSize, engine);
      } else if (ch === 'W') {
        // Guandu Wuchao granary
        _drawWuchao(ctx, x, y, cellSize, engine);
      } else if (ch === 'x') {
        // Decorative obstacle (rock/tree/cliff)
        _drawObstacle(ctx, x, y, cellSize, map, c, r);
      } else if (ch === '.') {
        if (engine.isCellReclaimed(c, r)) {
          // Reclaimed buildable cell: translucent warm glaze + crisp golden-ink L-brackets
          ctx.fillStyle = bgImg ? 'rgba(247, 239, 224, 0.22)' : 'rgba(247, 239, 224, 0.30)';
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

          const baseAlpha = clearGrid ? 0.90 : 0.78;
          ctx.strokeStyle = `rgba(201, 162, 39, ${baseAlpha})`;
          ctx.lineWidth = 1.6;
          ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);

          // Corner L-brackets in dark ink
          ctx.strokeStyle = `rgba(26, 23, 20, ${clearGrid ? 0.85 : 0.68})`;
          ctx.lineWidth = 2;
          const arm = Math.max(5, Math.round(cellSize * 0.16));
          const x0 = x + 2, y0 = y + 2, x1 = x + cellSize - 2, y1 = y + cellSize - 2;
          ctx.beginPath();
          ctx.moveTo(x0, y0 + arm); ctx.lineTo(x0, y0); ctx.lineTo(x0 + arm, y0);
          ctx.moveTo(x1 - arm, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + arm);
          ctx.moveTo(x0, y1 - arm); ctx.lineTo(x0, y1); ctx.lineTo(x0 + arm, y1);
          ctx.moveTo(x1 - arm, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1, y1 - arm);
          ctx.stroke();

          // Highlight valid placement cell when a bench tile is tap-selected
          if (uiState.selectedBenchIdx !== null && uiState.selectedBenchIdx !== undefined) {
            const selTile = engine.bench[uiState.selectedBenchIdx];
            if (selTile) {
              const dst = engine.board[r]?.[c];
              const formed = engine.getFormedAt(c, r);
              const isEmptyReclaimed = !dst;
              const canFeed = formed && selTile.kind === 'name' && GENERAL_MAP[formed.generalId]?.glyphs.includes(selTile.char);
              const canMerge = dst && !formed && dst.char === selTile.char && dst.level === selTile.level && dst.hasLevel && selTile.hasLevel && dst.level < CONSTANTS.MAX_LEVEL;
              if (isEmptyReclaimed || canFeed || canMerge) {
                const gp = 0.55 + 0.45 * Math.sin(time * 6.5);
                ctx.save();
                ctx.fillStyle = `rgba(231, 195, 90, ${0.22 * gp})`;
                ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                ctx.strokeStyle = `rgba(231, 195, 90, ${0.95 * gp})`;
                ctx.lineWidth = 2.4;
                ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
                ctx.restore();
              }
            }
          }
        } else {
          // Untilled authentic farmland plot (grassy olive-earth, furrows, weeds & pebbles)
          ctx.save();
          ctx.fillStyle = 'rgba(104, 116, 70, 0.66)';
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

          // Earthen bund / ridge frame
          ctx.strokeStyle = '#4B5630';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 1.5, y + 1.5, cellSize - 3, cellSize - 3);
          ctx.strokeStyle = 'rgba(190, 200, 146, 0.40)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + 3, y + cellSize - 3);
          ctx.lineTo(x + 3, y + 3);
          ctx.lineTo(x + cellSize - 3, y + 3);
          ctx.stroke();

          // Horizontal soil furrows (垄沟)
          for (let f = 1; f <= 3; f++) {
            const fy = y + (cellSize * f) / 4;
            ctx.strokeStyle = 'rgba(84, 68, 42, 0.48)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(x + 5, fy);
            ctx.lineTo(x + cellSize - 5, fy);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(176, 168, 120, 0.35)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x + 5, fy + 1.8);
            ctx.lineTo(x + cellSize - 5, fy + 1.8);
            ctx.stroke();
          }

          // Wild rice stalks & weed tufts waiting to be cleared
          ctx.strokeStyle = '#4C6B34';
          ctx.lineWidth = 1.5;
          const gx1 = x + cellSize * 0.28, gy1 = y + cellSize * 0.76;
          ctx.beginPath();
          ctx.moveTo(gx1, gy1); ctx.lineTo(gx1 - 3, gy1 - 8);
          ctx.moveTo(gx1 + 2, gy1); ctx.lineTo(gx1 + 3, gy1 - 10);
          ctx.moveTo(gx1 + 4, gy1); ctx.lineTo(gx1 + 8, gy1 - 7);
          ctx.stroke();

          ctx.strokeStyle = '#6E8542';
          const gx2 = x + cellSize * 0.72, gy2 = y + cellSize * 0.34;
          ctx.beginPath();
          ctx.moveTo(gx2, gy2); ctx.lineTo(gx2 - 2, gy2 - 6);
          ctx.moveTo(gx2 + 2, gy2); ctx.lineTo(gx2 + 3, gy2 - 7);
          ctx.stroke();

          // Small field pebbles
          ctx.fillStyle = '#9E8F78';
          ctx.beginPath();
          ctx.ellipse(x + cellSize * 0.70, y + cellSize * 0.74, 3.2, 2, 0.2, 0, Math.PI * 2);
          ctx.ellipse(x + cellSize * 0.30, y + cellSize * 0.30, 2.2, 1.5, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Hoe target highlight
          if (uiState.placingHoe) {
            const hp = 0.6 + 0.4 * Math.sin(time * 7);
            ctx.save();
            ctx.strokeStyle = `rgba(231, 195, 90, ${hp})`;
            ctx.lineWidth = 2.4;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(x + 2.5, y + 2.5, cellSize - 5, cellSize - 5);
            ctx.fillStyle = `rgba(26, 20, 14, ${0.55 * hp})`;
            ctx.beginPath();
            ctx.arc(x + cellSize * 0.5, y + cellSize * 0.48, cellSize * 0.22, 0, Math.PI * 2);
            ctx.fill();
            // Vector hoe icon
            const hx = x + cellSize * 0.5;
            const hy = y + cellSize * 0.48;
            const hs = Math.max(10, cellSize * 0.26);
            ctx.strokeStyle = `rgba(255, 232, 140, ${0.95 * hp})`;
            ctx.fillStyle = `rgba(255, 232, 140, ${0.9 * hp})`;
            ctx.lineWidth = Math.max(1.6, hs * 0.16);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            // Handle
            ctx.beginPath();
            ctx.moveTo(hx - hs * 0.45, hy + hs * 0.45);
            ctx.lineTo(hx + hs * 0.35, hy - hs * 0.35);
            ctx.stroke();
            // Hoe blade
            ctx.beginPath();
            ctx.moveTo(hx + hs * 0.05, hy - hs * 0.5);
            ctx.lineTo(hx + hs * 0.55, hy);
            ctx.lineTo(hx + hs * 0.36, hy + hs * 0.12);
            ctx.lineTo(hx - hs * 0.05, hy - hs * 0.3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }
  }

  // 2.5 Flowing route direction chevrons (shows enemy march direction S -> Z)
  _drawRouteDirectionChevrons(ctx, map, offsetX, offsetY, cellSize, time);

  // 3. Nagashino fences & fence placement hints
  if (map.gimmick === 'fence') {
    if (uiState.placingFence) {
      for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
        for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
          if (map.grid[r][c] === '#' && !engine.gimmick.fences.some(f => f.c === c && f.r === r)) {
            const x = offsetX + c * cellSize;
            const y = offsetY + r * cellSize;
            ctx.save();
            ctx.strokeStyle = '#C9A227';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(x + 3, y + 3, cellSize - 6, cellSize - 6);
            ctx.restore();
          }
        }
      }
    }
    for (const fence of engine.gimmick.fences) {
      _drawFence(ctx, offsetX + fence.c * cellSize, offsetY + fence.r * cellSize, cellSize, fence);
    }
  }

  // 4. Dragging highlights (Section 8.8.2)
  if (uiState.dragState) {
    const pulse = 0.65 + 0.35 * Math.sin((time * Math.PI * 2) / 0.8);
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (!engine.canPlaceAt(c, r)) continue;
        const x = offsetX + c * cellSize;
        const y = offsetY + r * cellSize;
        ctx.strokeStyle = `rgba(201, 162, 39, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      }
    }
    // Highlight merge/feed targets
    if (uiState.dragMergeTargets) {
      for (const t of uiState.dragMergeTargets) {
        if (t.type !== 'board') continue;
        const x = offsetX + t.col * cellSize;
        const y = offsetY + t.row * cellSize;
        ctx.save();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#E7C35A';
        ctx.shadowBlur = 8;
        ctx.strokeRect(x + 1.5, y + 1.5, cellSize - 3, cellSize - 3);
        ctx.restore();
      }
    }
  }

  // 5. Range Circle for selected unit (Section 8.8.2)
  if (uiState.selectedUnit) {
    _drawSelectionRange(ctx, engine, layout, uiState.selectedUnit);
  }

  // 6. Ground effects: Zhou Yu fire zones, Hideyoshi walls, Katsuyori charge warn, Boss lightning warn
  for (const fz of engine.fireZones) {
    const rData = engine.routeDatas[fz.routeIdx];
    if (!rData) continue;
    const steps = 8;
    ctx.save();
    for (let i = -steps; i <= steps; i++) {
      const d = fz.centerDist + (i / steps) * fz.halfLen;
      if (d < 0 || d > rData.totalLen) continue;
      // sample along route
      let px = 0, py = 0;
      for (const s of rData.segs) {
        if (d <= s.startDist + s.len) {
          const t = s.len > 0 ? (d - s.startDist) / s.len : 0;
          px = s.x1 + (s.x2 - s.x1) * t;
          py = s.y1 + (s.y2 - s.y1) * t;
          break;
        }
      }
      const sx = offsetX + px * cellSize;
      const sy = offsetY + py * cellSize;
      const flick = Math.sin(time * 12 + i) * 3;
      ctx.fillStyle = 'rgba(232, 116, 42, 0.55)';
      ctx.beginPath();
      ctx.arc(sx, sy + flick, cellSize * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(241, 196, 90, 0.7)';
      ctx.beginPath();
      ctx.arc(sx, sy - 3 + flick, cellSize * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (const w of engine.walls) {
    const rData = engine.routeDatas[w.routeIdx];
    if (!rData) continue;
    let px = 0, py = 0, ang = 0;
    for (const s of rData.segs) {
      if (w.dist <= s.startDist + s.len) {
        const t = s.len > 0 ? (w.dist - s.startDist) / s.len : 0;
        px = s.x1 + (s.x2 - s.x1) * t;
        py = s.y1 + (s.y2 - s.y1) * t;
        ang = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
        break;
      }
    }
    ctx.save();
    ctx.translate(offsetX + px * cellSize, offsetY + py * cellSize);
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = '#C8BFAF';
    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 2;
    ctx.fillRect(-cellSize * 0.42, -8, cellSize * 0.84, 16);
    ctx.strokeRect(-cellSize * 0.42, -8, cellSize * 0.84, 16);
    ctx.fillStyle = '#2B2622';
    ctx.fillRect(-cellSize * 0.44, -10, cellSize * 0.88, 5);
    ctx.restore();
  }

  for (const pl of engine.pendingLightning) {
    const x = offsetX + pl.c * cellSize;
    const y = offsetY + pl.r * cellSize;
    const blink = 0.4 + 0.6 * Math.abs(Math.sin(time * 10));
    ctx.save();
    ctx.fillStyle = `rgba(224, 54, 44, ${0.25 * blink})`;
    ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
    ctx.strokeStyle = `rgba(224, 54, 44, ${0.85 * blink})`;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
    ctx.restore();
  }

  if (engine.pendingCharge) {
    const boss = engine.enemies.find(e => e.id === engine.pendingCharge.bossEnemyId);
    if (boss) {
      const bx = offsetX + boss.x * cellSize;
      const by = offsetY + boss.y * cellSize;
      ctx.save();
      ctx.fillStyle = 'rgba(224, 54, 44, 0.25)';
      ctx.strokeStyle = 'rgba(224, 54, 44, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, cellSize * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Ieyasu HQ shield indicator
  if (engine.ieyasuShieldCharges > 0) {
    for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
      for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
        if (map.grid[r][c] === 'Z') {
          const zx = offsetX + (c + 0.5) * cellSize;
          const zy = offsetY + (r + 0.5) * cellSize;
          ctx.save();
          ctx.strokeStyle = '#D8B04A';
          ctx.fillStyle = 'rgba(109, 190, 122, 0.25)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(zx, zy, cellSize * 0.48, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  ctx.restore();
}

function _drawSpawnGate(ctx, x, y, s, color) {
  ctx.save();
  const cx = x + s * 0.5;
  // Ground ink shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.28)';
  ctx.beginPath();
  ctx.ellipse(cx, y + s - 4, s * 0.44, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spiked wooden palisades flanking the gate
  ctx.fillStyle = '#4A321C';
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 1.4;
  for (const px of [x + 4, x + 8, x + s - 12, x + s - 8]) {
    ctx.beginPath();
    ctx.moveTo(px, y + s - 5);
    ctx.lineTo(px + 2, y + 12);
    ctx.lineTo(px + 4, y + s - 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Dark fortress gatehouse body & iron-studded double doors
  ctx.fillStyle = '#2B231D';
  ctx.fillRect(x + 9, y + 13, s - 18, s - 18);
  ctx.strokeRect(x + 9, y + 13, s - 18, s - 18);
  ctx.fillStyle = '#3D2418';
  ctx.fillRect(cx - 8, y + s * 0.42, 16, s * 0.46);
  ctx.strokeRect(cx - 8, y + s * 0.42, 16, s * 0.46);
  ctx.beginPath();
  ctx.moveTo(cx, y + s * 0.42);
  ctx.lineTo(cx, y + s * 0.88);
  ctx.stroke();

  // Horned upturned dark tiled watchtower roof
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 16);
  ctx.quadraticCurveTo(cx, y + 12, x + s - 2, y + 16);
  ctx.lineTo(x + s - 7, y + 7);
  ctx.lineTo(cx, y + 2);
  ctx.lineTo(x + 7, y + 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Twin flickering ember braziers
  for (const bx of [x + 7, x + s - 7]) {
    ctx.fillStyle = '#E8742A';
    ctx.beginPath();
    ctx.arc(bx, y + s - 8, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F1C45A';
    ctx.beginPath();
    ctx.arc(bx, y + s - 9, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crest badge
  ctx.fillStyle = '#EFE4CC';
  ctx.font = `bold ${Math.round(s * 0.28)}px "Yuji Syuku", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('敵', cx, y + s * 0.62);
  ctx.restore();
}

function _getHQEntryDirs(routes, zCol, zRow) {
  const dirs = new Set();
  for (const rt of routes || []) {
    if (!rt || rt.length < 2) continue;
    const [pc, pr] = rt[rt.length - 2];
    const [ec, er] = rt[rt.length - 1];
    if (ec !== zCol || er !== zRow) continue;
    const dx = ec - pc;
    const dy = er - pr;
    if (Math.abs(dx) >= Math.abs(dy)) {
      dirs.add(dx > 0 ? 'left' : 'right');
    } else {
      dirs.add(dy > 0 ? 'top' : 'bottom');
    }
  }
  return dirs;
}

function _drawRouteDirectionChevrons(ctx, map, offsetX, offsetY, cellSize, time) {
  if (!map.routes || !map.routes.length) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const spacing = 2.0;
  const phase = (time * 0.65) % spacing;

  for (const rt of map.routes) {
    if (!rt || rt.length < 2) continue;
    let total = 0;
    const segs = [];
    for (let i = 0; i < rt.length - 1; i++) {
      const [c1, r1] = rt[i];
      const [c2, r2] = rt[i + 1];
      const len = Math.hypot(c2 - c1, r2 - r1);
      if (len > 0) segs.push({ c1, r1, c2, r2, len, start: total });
      total += len;
    }
    for (let d = 0.6 + phase; d < total - 0.55; d += spacing) {
      const seg = segs.find(s => d >= s.start && d <= s.start + s.len);
      if (!seg) continue;
      const tPos = (d - seg.start) / seg.len;
      const gc = seg.c1 + (seg.c2 - seg.c1) * tPos;
      const gr = seg.r1 + (seg.r2 - seg.r1) * tPos;
      const px = offsetX + (gc + 0.5) * cellSize;
      const py = offsetY + (gr + 0.5) * cellSize;
      const ang = Math.atan2(seg.r2 - seg.r1, seg.c2 - seg.c1);
      const sz = Math.max(4.5, cellSize * 0.13);

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.strokeStyle = 'rgba(24, 21, 18, 0.72)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-sz * 0.55, -sz * 0.75);
      ctx.lineTo(sz * 0.55, 0);
      ctx.lineTo(-sz * 0.55, sz * 0.75);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(244, 232, 200, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function _drawHQ(ctx, x, y, s, engine) {
  ctx.save();
  const cx = x + s * 0.5;
  const factionColor = engine.map.faction === 'sg' ? '#2F6F5E' : (engine.map.faction === 'sk' ? '#1F2A44' : '#8A1F1F');

  // Stone parapet walls on non-entry sides & stone entry steps on route entry side(s)
  let zCol = -1, zRow = -1;
  for (let r = 0; r < engine.map.grid.length; r++) {
    const c = engine.map.grid[r].indexOf('Z');
    if (c >= 0) { zCol = c; zRow = r; break; }
  }
  const entryDirs = _getHQEntryDirs(engine.map.routes, zCol, zRow);
  if (entryDirs.size > 0) {
    const sides = [
      { dir: 'top', x1: x + 1, y1: y + 2, x2: x + s - 1, y2: y + 2, nx: 0, ny: 1 },
      { dir: 'bottom', x1: x + 1, y1: y + s - 2, x2: x + s - 1, y2: y + s - 2, nx: 0, ny: -1 },
      { dir: 'left', x1: x + 2, y1: y + 1, x2: x + 2, y2: y + s - 1, nx: 1, ny: 0 },
      { dir: 'right', x1: x + s - 2, y1: y + 1, x2: x + s - 2, y2: y + s - 1, nx: -1, ny: 0 },
    ];
    for (const sd of sides) {
      if (entryDirs.has(sd.dir)) {
        // Stone entry steps / gate threshold on incoming route edge
        const mx = (sd.x1 + sd.x2) / 2;
        const my = (sd.y1 + sd.y2) / 2;
        ctx.fillStyle = '#D7CCB4';
        ctx.strokeStyle = '#2B2622';
        ctx.lineWidth = 1.4;
        for (let k = 0; k < 2; k++) {
          const off = k * 4;
          if (sd.dir === 'left' || sd.dir === 'right') {
            ctx.fillRect(mx + sd.nx * off - 2, my - s * 0.26, 4, s * 0.52);
            ctx.strokeRect(mx + sd.nx * off - 2, my - s * 0.26, 4, s * 0.52);
          } else {
            ctx.fillRect(mx - s * 0.26, my + sd.ny * off - 2, s * 0.52, 4);
            ctx.strokeRect(mx - s * 0.26, my + sd.ny * off - 2, s * 0.52, 4);
          }
        }
      } else {
        // Sturdy castle parapet wall sealing off non-entry edges
        ctx.strokeStyle = '#1E1A16';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(sd.x1, sd.y1);
        ctx.lineTo(sd.x2, sd.y2);
        ctx.stroke();
        ctx.strokeStyle = '#B8AF9B';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  // Ground shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.25)';
  ctx.beginPath();
  ctx.ellipse(cx, y + s - 4, s * 0.44, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stone platform base
  ctx.fillStyle = '#C8BFAF';
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 1.5;
  ctx.fillRect(x + 5, y + s - 10, s - 10, 6);
  ctx.strokeRect(x + 5, y + s - 10, s - 10, 6);

  // Pavilion pillars & Xuan parchment screen
  ctx.fillStyle = '#EFE4CC';
  ctx.fillRect(x + 8, y + 14, s - 16, s - 24);
  ctx.strokeRect(x + 8, y + 14, s - 16, s - 24);
  ctx.fillStyle = '#B3262A';
  ctx.fillRect(x + 8, y + 14, 3, s - 24);
  ctx.fillRect(x + s - 11, y + 14, 3, s - 24);

  // Silk war curtain drapery along top
  ctx.fillStyle = factionColor;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 14);
  ctx.lineTo(x + s - 8, y + 14);
  ctx.lineTo(x + s - 8, y + 23);
  ctx.quadraticCurveTo(x + s * 0.72, y + 19, cx, y + 23);
  ctx.quadraticCurveTo(x + s * 0.28, y + 19, x + 8, y + 23);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gilded curved commander pavilion roof with finial
  ctx.fillStyle = '#C9A227';
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 16);
  ctx.quadraticCurveTo(cx, y + 12, x + s - 2, y + 16);
  ctx.lineTo(x + s - 9, y + 6);
  ctx.lineTo(cx, y + 2);
  ctx.lineTo(x + 9, y + 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E7C35A';
  ctx.beginPath();
  ctx.arc(cx, y + 3, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Twin warm lanterns
  for (const lx of [x + 6, x + s - 6]) {
    ctx.fillStyle = '#E8742A';
    ctx.beginPath();
    ctx.arc(lx, y + 22, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vermilion historical target seal
  const isStory = engine.mode === 'story' && engine.chapter;
  const badge = (isStory && engine.chapter.protectBadge)
    ? engine.chapter.protectBadge
    : (isStory ? (engine.chapter.line === 'oda' ? '織' : '蜀') : (engine.map.protectBadge || '主'));
  ctx.fillStyle = '#B3262A';
  ctx.font = `bold ${Math.round(s * 0.34)}px "Yuji Syuku", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge, cx, y + s * 0.56);

  // Compact historical nameplate at platform base
  const lang = engine.metaSave?.language || 'zh';
  const protectName = (isStory && engine.chapter.protectName)
    ? (engine.chapter.protectName[lang] || engine.chapter.protectName.zh)
    : t(lang, `maps.${engine.map.id}.protectName`);
  if (protectName) {
    ctx.font = `bold ${Math.max(8, Math.round(s * 0.19))}px "LXGW WenKai", sans-serif`;
    const padW = Math.min(s + 10, Math.max(s - 4, ctx.measureText(protectName).width + 8));
    const plateH = Math.max(11, Math.round(s * 0.24));
    const py = y + s - plateH + 2;
    ctx.fillStyle = 'rgba(26, 23, 20, 0.88)';
    ctx.fillRect(cx - padW / 2, py, padW, plateH);
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - padW / 2, py, padW, plateH);
    ctx.fillStyle = '#F7EFE0';
    ctx.textBaseline = 'middle';
    ctx.fillText(protectName, cx, py + plateH / 2 + 0.5);
  }
  ctx.restore();
}

function _drawWuchao(ctx, x, y, s, engine) {
  ctx.save();
  const burnt = engine.gimmick.wuchaoBurnt;
  ctx.fillStyle = burnt ? '#3A322D' : '#C49A5A';
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 2;
  ctx.fillRect(x + 6, y + 12, s - 12, s - 16);
  ctx.strokeRect(x + 6, y + 12, s - 12, s - 16);
  ctx.fillStyle = burnt ? '#1A1714' : '#7A4A22';
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 14);
  ctx.lineTo(x + s * 0.5, y + 4);
  ctx.lineTo(x + s - 3, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (!burnt) {
    const pct = Math.max(0, engine.gimmick.wuchaoHp / engine.map.wuchaoHp);
    ctx.fillStyle = 'rgba(26, 23, 20, 0.7)';
    ctx.fillRect(x + 6, y + s - 7, s - 12, 4);
    ctx.fillStyle = '#E8742A';
    ctx.fillRect(x + 6, y + s - 7, (s - 12) * pct, 4);
  } else {
    ctx.fillStyle = '#E8742A';
    ctx.font = `bold ${Math.round(s * 0.3)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('焚', x + s * 0.5, y + s * 0.65);
  }
  ctx.restore();
}

function _drawObstacle(ctx, x, y, s, map, c, r) {
  ctx.save();
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 1.6;
  const cx = x + s * 0.5;
  const variant = (c * 3 + r * 5) % 4;

  // Soft ink ground shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.16)';
  ctx.beginPath();
  ctx.ellipse(cx, y + s - 5, s * 0.36, s * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();

  if (variant === 0) {
    // Weathered Taihu scholar rock with ink shading & moss dots
    ctx.fillStyle = '#8C857B';
    ctx.beginPath();
    ctx.moveTo(x + 7, y + s - 6);
    ctx.quadraticCurveTo(x + 8, y + 14, x + 18, y + 10);
    ctx.quadraticCurveTo(cx + 4, y + 4, x + s - 11, y + 16);
    ctx.quadraticCurveTo(x + s - 6, y + s - 12, x + s - 7, y + s - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner dry-brush shadow ridge & moss accents
    ctx.fillStyle = '#5E5850';
    ctx.beginPath();
    ctx.moveTo(cx, y + s - 6);
    ctx.lineTo(cx + 3, y + 14);
    ctx.lineTo(x + s - 9, y + s - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#526E45';
    ctx.beginPath();
    ctx.arc(x + 15, y + s - 11, 2.5, 0, Math.PI * 2);
    ctx.arc(cx + 6, y + s - 9, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 1) {
    // Gnarled Japanese Black Pine / Ancient Tree with layered foliage pads
    ctx.strokeStyle = '#4A2F18';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 2, y + s - 6);
    ctx.quadraticCurveTo(cx + 5, y + s * 0.58, cx - 3, y + s * 0.36);
    ctx.stroke();

    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 1.5;
    const leafCol = map.id === '01_kokin' ? '#8B794B' : (map.id === '07_ranse' ? '#5A3A3A' : '#355E42');
    const leafHi = map.id === '01_kokin' ? '#A8945F' : (map.id === '07_ranse' ? '#7D4E4E' : '#4E7D5C');
    for (const [lx, ly, lr] of [[cx + 7, y + s * 0.44, s * 0.17], [cx - 8, y + s * 0.40, s * 0.18], [cx, y + s * 0.25, s * 0.22]]) {
      ctx.fillStyle = leafCol;
      ctx.beginPath();
      ctx.ellipse(lx, ly, lr * 1.15, lr * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = leafHi;
      ctx.beginPath();
      ctx.ellipse(lx - 2, ly - 2, lr * 0.65, lr * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 2) {
    // Segmented Ink Bamboo Grove (or Camp Palisade)
    ctx.strokeStyle = '#3B5E3A';
    ctx.lineWidth = 2.6;
    for (const [bx, lean] of [[cx - 7, -2], [cx, 1], [cx + 7, 3]]) {
      ctx.beginPath();
      ctx.moveTo(bx, y + s - 6);
      ctx.lineTo(bx + lean, y + 9);
      ctx.stroke();
      // Bamboo nodes & leaves
      ctx.fillStyle = '#4B7A4A';
      ctx.beginPath();
      ctx.ellipse(bx + lean - 4, y + 13, 4.5, 1.8, -0.4, 0, Math.PI * 2);
      ctx.ellipse(bx + lean + 4, y + 17, 4.5, 1.8, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Ruined Han Earthen Wall / Wooden Camp Watch-barrier
    ctx.fillStyle = '#A89472';
    ctx.fillRect(x + 8, y + s * 0.44, s - 16, s * 0.42);
    ctx.strokeRect(x + 8, y + s * 0.44, s - 16, s * 0.42);
    ctx.fillStyle = '#7A684C';
    ctx.fillRect(x + 11, y + s * 0.30, 8, s * 0.14);
    ctx.strokeRect(x + 11, y + s * 0.30, 8, s * 0.14);
    ctx.fillRect(x + s - 19, y + s * 0.34, 8, s * 0.10);
    ctx.strokeRect(x + s - 19, y + s * 0.34, 8, s * 0.10);
  }
  ctx.restore();
}

function _drawFence(ctx, x, y, s, fence) {
  ctx.save();
  ctx.strokeStyle = '#5A3A1A';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const ox = x + 10 + i * 12;
    ctx.beginPath();
    ctx.moveTo(ox - 5, y + s - 10);
    ctx.lineTo(ox + 6, y + 10);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x + 6, y + s * 0.5);
  ctx.lineTo(x + s - 6, y + s * 0.5);
  ctx.stroke();
  const pct = Math.max(0, fence.hp / fence.maxHp);
  ctx.fillStyle = '#1A1714';
  ctx.fillRect(x + 6, y + s - 6, s - 12, 3);
  ctx.fillStyle = '#6DBE7A';
  ctx.fillRect(x + 6, y + s - 6, (s - 12) * pct, 3);
  ctx.restore();
}

function _drawSelectionRange(ctx, engine, layout, sel) {
  const { cellSize, offsetX, offsetY } = layout;
  let cells = [];
  let range = 1.5;
  let color = '#2F6F5E';

  if (sel.kind === 'formed') {
    const formed = engine.formedGenerals.find(f => f.key === sel.key);
    if (!formed) return;
    cells = formed.cells;
    range = engine._getUnitStats(formed).range;
    const gen = GENERAL_MAP[formed.generalId];
    color = gen.faction === 'sg' ? '#2F6F5E' : '#1F2A44';
  } else if (sel.kind === 'troop') {
    const tile = engine.board[sel.row]?.[sel.col];
    if (!tile || tile.kind !== 'troop') return;
    cells = [[sel.col, sel.row]];
    range = engine._getTroopStats(tile, sel.col, sel.row).range;
    color = '#4A433C';
  } else {
    return;
  }

  const cx = cells.reduce((s, p) => s + p[0] + 0.5, 0) / cells.length;
  const cy = cells.reduce((s, p) => s + p[1] + 0.5, 0) / cells.length;
  const px = offsetX + cx * cellSize;
  const py = offsetY + cy * cellSize;
  const rPx = range * cellSize;

  ctx.save();
  ctx.fillStyle = color === '#2F6F5E'
    ? 'rgba(47, 111, 94, 0.15)'
    : (color === '#1F2A44' ? 'rgba(31, 42, 68, 0.15)' : 'rgba(74, 67, 60, 0.14)');
  ctx.beginPath();
  ctx.arc(px, py, rPx, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.restore();
}

export function renderWeatherForeground(ctx, engine, layout) {
  const { width, height, cellSize, offsetX, offsetY } = layout;
  const time = engine.battleTime;

  // Chibi SE Wind
  if (engine._isWindActive()) {
    ctx.save();
    ctx.fillStyle = 'rgba(232, 116, 42, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(244, 241, 232, 0.55)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      const prog = ((time * 1.6 + i * 0.23) % 1);
      const sx = width * (1.1 - prog * 1.3);
      const sy = height * (0.95 - prog * 0.8 + ((i % 4) - 1.5) * 0.22);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - 48, sy - 28);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Okehazama Rain
  if (engine._isRainActive()) {
    ctx.save();
    ctx.fillStyle = 'rgba(26, 23, 20, 0.14)';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(142, 197, 232, 0.45)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 36; i++) {
      const rx = ((i * 53 + time * 180) % (width + 60)) - 30;
      const ry = ((i * 89 + time * 420) % (height + 40)) - 20;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 8, ry + 20);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Sekigahara Morning Mist
  if (engine._isMistActive()) {
    const alpha = Math.min(0.32, (engine.gimmick.mistTimer / 10) * 0.32);
    ctx.save();
    ctx.fillStyle = `rgba(230, 226, 214, ${alpha})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // Yellow Turban Fog & Lightning stun overlays on affected cells
  for (const fc of engine.gimmick.fogCells) {
    const x = offsetX + fc.c * cellSize;
    const y = offsetY + fc.r * cellSize;
    ctx.save();
    ctx.fillStyle = fc.isLightning ? 'rgba(43, 38, 34, 0.55)' : 'rgba(217, 177, 58, 0.40)';
    ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
    ctx.fillStyle = '#EFE4CC';
    ctx.font = `bold 12px "Yuji Syuku", serif`;
    ctx.textAlign = 'center';
    ctx.fillText(fc.isLightning ? `雷 ${Math.ceil(fc.remaining)}s` : `霧 ${Math.ceil(fc.remaining)}s`, x + cellSize * 0.5, y + cellSize * 0.24);
    ctx.restore();
  }

  // Story mode overlays: night darkness, highland/ironclad markers, 1.5s red telegraphs, siege gate, escort convoy
  const ss = engine.storyState;
  if (ss) {
    if (ss.nightDarkness) {
      ctx.save();
      ctx.fillStyle = 'rgba(18, 16, 24, 0.34)';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    for (const key of (ss.highlandCells || [])) {
      const [c, r] = key.split(',').map(Number);
      const x = offsetX + c * cellSize;
      const y = offsetY + r * cellSize;
      ctx.save();
      ctx.strokeStyle = 'rgba(201, 162, 39, 0.75)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('高', x + 8, y + 12);
      ctx.restore();
    }

    for (const key of (ss.ironcladCells || [])) {
      const [c, r] = key.split(',').map(Number);
      const x = offsetX + c * cellSize;
      const y = offsetY + r * cellSize;
      ctx.save();
      ctx.strokeStyle = 'rgba(110, 145, 180, 0.85)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      ctx.fillStyle = '#4A6FA5';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('鉄', x + 8, y + 12);
      ctx.restore();
    }

    for (const tg of (ss.telegraphs || [])) {
      const pulse = 0.45 + 0.35 * Math.sin(time * 14);
      ctx.save();
      if (tg.cells && tg.cells.length > 0) {
        for (const [c, r] of tg.cells) {
          const x = offsetX + c * cellSize;
          const y = offsetY + r * cellSize;
          ctx.fillStyle = `rgba(210, 38, 42, ${pulse * 0.55})`;
          ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
          ctx.strokeStyle = `rgba(235, 45, 45, ${0.7 + pulse * 0.3})`;
          ctx.lineWidth = 2.5;
          ctx.strokeRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
        }
      } else {
        const px = offsetX + tg.x * cellSize;
        const py = offsetY + tg.y * cellSize;
        ctx.strokeStyle = `rgba(235, 45, 45, ${0.7 + pulse * 0.3})`;
        ctx.fillStyle = `rgba(210, 38, 42, ${pulse * 0.3})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, cellSize * 0.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    if (ss.siegeGate?.active && !ss.siegeGate.destroyed) {
      const sg = ss.siegeGate;
      const gx = offsetX + sg.x * cellSize;
      const gy = offsetY + sg.y * cellSize;
      ctx.save();
      ctx.fillStyle = sg.vulnerable ? '#B3262A' : '#4A433D';
      ctx.strokeStyle = sg.vulnerable ? '#F2C94C' : '#1A1714';
      ctx.lineWidth = 2.5;
      ctx.fillRect(gx - cellSize * 0.38, gy - cellSize * 0.38, cellSize * 0.76, cellSize * 0.52);
      ctx.strokeRect(gx - cellSize * 0.38, gy - cellSize * 0.38, cellSize * 0.76, cellSize * 0.52);
      ctx.fillStyle = '#F7EFE0';
      ctx.font = `bold ${Math.round(cellSize * 0.3)}px "Yuji Syuku", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('城', gx, gy - cellSize * 0.12);
      const pct = Math.max(0, sg.hp / Math.max(1, sg.maxHp));
      ctx.fillStyle = '#1A1714';
      ctx.fillRect(gx - 18, gy + 10, 36, 5);
      ctx.fillStyle = sg.vulnerable ? '#E8742A' : '#8A7E72';
      ctx.fillRect(gx - 18, gy + 10, 36 * pct, 5);
      ctx.restore();
    }

    if (ss.convoy?.active) {
      const cv = ss.convoy;
      const cx = offsetX + cv.x * cellSize;
      const cy = offsetY + cv.y * cellSize;
      ctx.save();
      ctx.fillStyle = '#C9A227';
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, cellSize * 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1A1714';
      ctx.font = `bold ${Math.round(cellSize * 0.28)}px "Yuji Syuku", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('車', cx, cy);
      ctx.restore();
    }
  }
}
