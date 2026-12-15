import { GEO_SHU, GEO_ODA, projectLatLng } from '../data/geoData.js';
import { STORY_VOLUMES, STORY_CHAPTERS } from '../data/storyChapters.js';
import { t } from '../data/i18n.js';
import { isStoryChapterUnlocked, getStoryLineStars } from '../engine/save.js';
import { audio } from '../audio/audio.js';
import { icon, svgLockGlyph } from './icons.js';

const SVG_W = 1000;
const SVG_H = 750;

function shortChapterName(ch, lang) {
  const full = ch.title[lang] || ch.title.zh;
  const parts = full.split(/[·・]/);
  return (parts[1] || full).trim();
}

/**
 * Compute camera { tx, ty, scale } in SVG coordinates (transform: translate(tx, ty) scale(scale))
 * so that the given points fit comfortably inside the SVG viewport [0..1000, 0..750].
 */
function computeFitCamera(points, minScale = 1.0, maxScale = 4.2) {
  if (!points.length) return { tx: 0, ty: 0, scale: 1 };
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  const spanX = Math.max(80, maxX - minX);
  const spanY = Math.max(80, maxY - minY);
  const padX = spanX * 0.45 + 100;
  const padY = spanY * 0.45 + 80;
  // On 375px portrait with preserveAspectRatio="xMidYMid slice", visible SVG width is ~620px
  const visibleW = 620;
  const scale = Math.max(minScale, Math.min(maxScale, Math.min(visibleW / (spanX + padX), SVG_H / (spanY + padY))));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const tx = SVG_W / 2 - cx * scale;
  const ty = SVG_H / 2 - cy * scale;
  return { tx, ty, scale };
}

/**
 * Iterative repulsion solver in SVG-scaled screen space so chapter flag badges never overlap,
 * returning displaced badge center { bx, by } in SVG coordinates for each node.
 */
function resolveLabelPositions(nodes, scale) {
  const boxW = 92 / scale;
  const boxH = 34 / scale;
  const minDx = boxW * 1.05;
  const minDy = boxH * 1.08;

  const items = nodes.map((n, i) => ({
    x: n.x,
    y: n.y - 22 / scale,
    ax: n.x,
    ay: n.y,
    idx: i,
  }));

  for (let iter = 0; iter < 36; iter++) {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = minDx - Math.abs(dx);
        const oy = minDy - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) {
            const push = (ox * 0.52) * (dx >= 0 ? 1 : -1);
            a.x -= push;
            b.x += push;
          } else {
            const push = (oy * 0.52) * (dy >= 0 ? 1 : -1);
            a.y -= push;
            b.y += push;
          }
        }
      }
      // Gentle pull toward anchor so leader lines stay short
      items[i].x += (items[i].ax - items[i].x) * 0.06;
      items[i].y += ((items[i].ay - 22 / scale) - items[i].y) * 0.06;
      // Keep inside SVG bounds
      items[i].x = Math.max(48 / scale, Math.min(SVG_W - 48 / scale, items[i].x));
      items[i].y = Math.max(28 / scale, Math.min(SVG_H - 28 / scale, items[i].y));
    }
  }
  return items;
}

export function renderStoryMapView(container, app, params = {}) {
  const save = app.save;
  const lang = save.language;
  const storyLine = params.storyLine || 'shu';
  const region = storyLine === 'shu' ? GEO_SHU : GEO_ODA;
  const lineChapters = STORY_CHAPTERS.filter(c => c.line === storyLine);
  const vols = STORY_VOLUMES.filter(v => v.line === storyLine);

  // Determine current active chapter (first unlocked & uncleared, else last cleared)
  let currentCh = lineChapters[0];
  for (const ch of lineChapters) {
    if (isStoryChapterUnlocked(save, ch.id) && !save.storyProgress?.[ch.id]?.cleared) {
      currentCh = ch;
      break;
    }
    if (save.storyProgress?.[ch.id]?.cleared) currentCh = ch;
  }

  const activeVol = params.storyVol !== undefined ? params.storyVol : currentCh.volume;

  // Project all chapter coordinates
  const projectedNodes = lineChapters.map(ch => {
    const pt = projectLatLng(ch.lat, ch.lng, region);
    return { ch, x: pt.x, y: pt.y };
  });

  const getCamForVol = (vol) => {
    if (vol === 'all') return computeFitCamera(projectedNodes, 0.68, 1.0);
    const pts = projectedNodes.filter(n => n.ch.volume === vol);
    return computeFitCamera(pts, 0.85, storyLine === 'oda' ? 3.5 : 3.0);
  };

  let cam = getCamForVol(activeVol);
  let selectedChId = null;

  const shuStars = getStoryLineStars(save, 'shu');
  const odaStars = getStoryLineStars(save, 'oda');

  container.innerHTML = `
    <div class="story-map-shell">
      <div class="story-line-switch">
        <button class="story-line-btn ${storyLine === 'shu' ? 'active shu' : ''}" data-story-line="shu">
          <span class="story-line-name">${t(lang, 'story.shuLine')}</span>
          <span class="story-line-stars">★ ${shuStars.total}/${shuStars.max}</span>
        </button>
        <button class="story-line-btn ${storyLine === 'oda' ? 'active oda' : ''}" data-story-line="oda">
          <span class="story-line-name">${t(lang, 'story.odaLine')}</span>
          <span class="story-line-stars">★ ${odaStars.total}/${odaStars.max}</span>
        </button>
      </div>

      <div class="story-vol-bar">
        <button class="vol-pill ${activeVol === 'all' ? 'active' : ''}" data-vol="all">${lang === 'ja' ? '全図' : '总览'}</button>
        ${vols.map(v => `
          <button class="vol-pill ${activeVol === v.volume ? 'active' : ''}" data-vol="${v.volume}">
            ${(v.title[lang] || v.title.zh).split(/[·・]/)[0].trim()}
          </button>
        `).join('')}
      </div>

      <div class="story-svg-viewport scroll-unfold" id="story-map-vp">
        <svg class="story-geo-svg" id="story-geo-svg" viewBox="0 0 ${SVG_W} ${SVG_H}" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ink-vig" cx="50%" cy="50%" r="70%">
              <stop offset="65%" stop-color="rgba(239,228,204,0)" />
              <stop offset="100%" stop-color="rgba(43,38,34,0.22)" />
            </radialGradient>
          </defs>
          <rect width="${SVG_W}" height="${SVG_H}" fill="#C8D3D5" />
          <g id="story-cam-group" class="story-cam-group">
            <g class="geo-land-layer">
              ${region.landPaths.map(d => `<path d="${d}" fill="#EFE4CC" stroke="#2B2622" stroke-width="1.6" stroke-linejoin="round" />`).join('')}
            </g>
            <g class="geo-lake-layer">
              ${region.lakePaths.map(d => `<path d="${d}" fill="#A7BFC4" stroke="#4A656E" stroke-width="1" />`).join('')}
            </g>
            <g class="geo-river-layer">
              ${region.riverPaths.map(d => `<path d="${d}" fill="none" stroke="#5B7D8C" stroke-width="1.4" stroke-linecap="round" opacity="0.82" />`).join('')}
            </g>
            <g id="story-routes-layer"></g>
            <g id="story-nodes-layer"></g>
          </g>
          <rect width="${SVG_W}" height="${SVG_H}" fill="url(#ink-vig)" pointer-events="none" />
        </svg>

        <div class="map-zoom-controls">
          <button class="zoom-btn" id="btn-zoom-in" title="+">+</button>
          <button class="zoom-btn" id="btn-zoom-out" title="-">−</button>
          <button class="zoom-btn" id="btn-zoom-reset" title="Reset">⟲</button>
        </div>
      </div>

      <div id="story-detail-sheet-slot"></div>
    </div>
  `;

  const svgEl = container.querySelector('#story-geo-svg');
  const camGroup = container.querySelector('#story-cam-group');
  const routesLayer = container.querySelector('#story-routes-layer');
  const nodesLayer = container.querySelector('#story-nodes-layer');
  const sheetSlot = container.querySelector('#story-detail-sheet-slot');

  const renderNodesAndRoutes = () => {
    const s = cam.scale;
    const inv = 1 / s;

    // 1. Routes between consecutive chapters
    let routeSvg = '';
    for (let i = 0; i < projectedNodes.length - 1; i++) {
      const a = projectedNodes[i];
      const b = projectedNodes[i + 1];
      const cleared = Boolean(save.storyProgress?.[a.ch.id]?.cleared);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - 12 * inv;
      const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
      routeSvg += `<path d="${d}" fill="none" stroke="${cleared ? '#2B2622' : 'rgba(43,38,34,0.38)'}" stroke-width="${(cleared ? 2.4 : 1.6) * inv}" ${cleared ? '' : `stroke-dasharray="${5 * inv},${4 * inv}"`} stroke-linecap="round" />`;
    }
    routesLayer.innerHTML = routeSvg;

    // 2. Collision-free label badges
    const labels = resolveLabelPositions(projectedNodes, s);
    const flagCol = storyLine === 'shu' ? '#2F6F5E' : '#B3262A';

    let nodesSvg = '';
    for (let i = 0; i < projectedNodes.length; i++) {
      const n = projectedNodes[i];
      const lbl = labels[i];
      const ch = n.ch;
      const unlocked = isStoryChapterUnlocked(save, ch.id);
      const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0, ifCleared: false };
      const isCurrent = ch.id === currentCh.id;
      const nameStr = shortChapterName(ch, lang);
      const starsStr = prog.cleared ? '★'.repeat(prog.stars || 0) : '';

      const bw = 82 * inv;
      const bh = 28 * inv;
      const bx = lbl.x - bw / 2;
      const by = lbl.y - bh / 2;

      nodesSvg += `
        <g class="story-geo-node ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'is-current' : ''}" data-ch-id="${ch.id}">
          <line x1="${n.x}" y1="${n.y}" x2="${lbl.x}" y2="${lbl.y}" stroke="${unlocked ? '#2B2622' : '#7A746C'}" stroke-width="${1.2 * inv}" opacity="0.75" />
          ${isCurrent ? `<circle cx="${n.x}" cy="${n.y}" r="${11 * inv}" fill="none" stroke="${flagCol}" stroke-width="${2.2 * inv}" class="geo-pulse-ring" />` : ''}
          <circle cx="${n.x}" cy="${n.y}" r="${4.8 * inv}" fill="${unlocked ? flagCol : '#7A746C'}" stroke="#EFE4CC" stroke-width="${1.6 * inv}" />
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${5 * inv}" fill="${unlocked ? (prog.cleared ? '#F6EFE0' : flagCol) : '#D5CFC3'}" stroke="#2B2622" stroke-width="${1.4 * inv}" />
          ${!unlocked ? svgLockGlyph(bx + 11 * inv, lbl.y - (starsStr ? 3 * inv : 0), 10 * inv) : ''}
          <text x="${unlocked ? lbl.x : lbl.x + 5 * inv}" y="${lbl.y - (starsStr ? 3 * inv : -1 * inv)}" text-anchor="middle" dominant-baseline="middle" font-size="${11 * inv}" font-weight="700" fill="${unlocked ? (prog.cleared ? '#1A1714' : '#F7EFE0') : '#55504A'}">${nameStr}</text>
          ${starsStr ? `<text x="${lbl.x}" y="${lbl.y + 8 * inv}" text-anchor="middle" dominant-baseline="middle" font-size="${9 * inv}" fill="#C9A227">${starsStr}</text>` : ''}
        </g>
      `;
    }
    nodesLayer.innerHTML = nodesSvg;

    nodesLayer.querySelectorAll('[data-ch-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (didDrag) return;
        audio.playSfx('click');
        openDetailSheet(el.dataset.chId);
      });
    });
  };

  const applyCamera = (animate = true) => {
    camGroup.style.transition = animate ? 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    camGroup.setAttribute('transform', `translate(${cam.tx.toFixed(1)}, ${cam.ty.toFixed(1)}) scale(${cam.scale.toFixed(3)})`);
    renderNodesAndRoutes();
  };

  const openDetailSheet = (chId) => {
    selectedChId = chId;
    const ch = lineChapters.find(c => c.id === chId);
    if (!ch) return;
    const unlocked = isStoryChapterUnlocked(save, ch.id);
    const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0, ifCleared: false, firstClearClaimed: false };
    const reward = ch.firstClearReward;
    const starsHtml = [1, 2, 3].map(s => `<span class="${s <= (prog.stars || 0) ? 'star-on' : 'star-off'}">★</span>`).join('');

    sheetSlot.innerHTML = `
      <div class="story-bottom-sheet">
        <button class="modal-close" id="close-story-sheet">✕</button>
        <div class="sheet-eraloc">${ch.eraLoc[lang] || ch.eraLoc.zh} · ${t(lang, 'story.wavesCount', { n: ch.maxWaves })}</div>
        <div class="sheet-title-row">
          <h3>${ch.title[lang] || ch.title.zh}</h3>
          <div class="story-ch-stars">${starsHtml}</div>
        </div>
        <p class="sheet-obj">${ch.objective.desc[lang] || ch.objective.desc.zh}</p>
        <div class="sheet-tags-row">
          ${ch.mandatoryLoss ? `<span class="story-tag loss">${t(lang, 'story.mandatoryLossTag')}</span>` : ''}
          ${prog.ifCleared ? `<span class="story-tag if-tag">${t(lang, 'story.ifClearedBadge')}</span>` : ''}
          ${!prog.firstClearClaimed && reward ? `<span class="story-reward-tag">${t(lang, 'story.firstClearReward', { iron: reward.iron, frag: reward.fragments })}${reward.famedPick ? t(lang, 'story.famedPickBonus') : ''}</span>` : ''}
        </div>
        ${unlocked
          ? `<button class="btn-primary btn-full" id="btn-story-sortie">${icon('swords')} ${t(lang, 'campaign.startSortie')}</button>`
          : `<div class="sheet-locked-msg">${icon('lock')} ${t(lang, 'story.lockedHint')}</div>`}
      </div>
    `;
    sheetSlot.querySelector('#close-story-sheet')?.addEventListener('click', () => {
      selectedChId = null;
      sheetSlot.innerHTML = '';
    });
    sheetSlot.querySelector('#btn-story-sortie')?.addEventListener('click', () => {
      audio.playSfx('sortie');
      app.startBattle({ mapId: ch.mapId, mode: 'story', chapterId: ch.id, difficulty: 'normal' });
    });
  };

  // Line switchers
  container.querySelectorAll('[data-story-line]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.playSfx('click');
      renderStoryMapView(container, app, { storyLine: btn.dataset.storyLine });
    });
  });

  // Volume pills
  container.querySelectorAll('[data-vol]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.playSfx('click');
      container.querySelectorAll('[data-vol]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const v = btn.dataset.vol;
      cam = getCamForVol(v === 'all' ? 'all' : parseInt(v, 10));
      applyCamera(true);
    });
  });

  // Zoom buttons
  const zoomBy = (factor) => {
    const nextScale = Math.max(0.9, Math.min(5.0, cam.scale * factor));
    const ratio = nextScale / cam.scale;
    cam.tx = SVG_W / 2 - (SVG_W / 2 - cam.tx) * ratio;
    cam.ty = SVG_H / 2 - (SVG_H / 2 - cam.ty) * ratio;
    cam.scale = nextScale;
    applyCamera(true);
  };
  container.querySelector('#btn-zoom-in')?.addEventListener('click', () => zoomBy(1.35));
  container.querySelector('#btn-zoom-out')?.addEventListener('click', () => zoomBy(0.74));
  container.querySelector('#btn-zoom-reset')?.addEventListener('click', () => {
    cam = getCamForVol('all');
    container.querySelectorAll('[data-vol]').forEach(b => b.classList.toggle('active', b.dataset.vol === 'all'));
    applyCamera(true);
  });

  // Pointer drag-to-pan + wheel zoom
  let dragging = false;
  let didDrag = false;
  let startX = 0, startY = 0, startTx = 0, startTy = 0;

  svgEl.addEventListener('pointerdown', (e) => {
    dragging = true;
    didDrag = false;
    startX = e.clientX;
    startY = e.clientY;
    startTx = cam.tx;
    startTy = cam.ty;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 5) didDrag = true;
    if (!didDrag) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = SVG_W / Math.max(1, rect.width);
    const scaleY = SVG_H / Math.max(1, rect.height);
    cam.tx = startTx + dx * scaleX;
    cam.ty = startTy + dy * scaleY;
    applyCamera(false);
  });
  window.addEventListener('pointerup', () => {
    dragging = false;
    setTimeout(() => { didDrag = false; }, 20);
  });
  svgEl.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1.15 : 0.87);
  }, { passive: false });

  applyCamera(false);
}
