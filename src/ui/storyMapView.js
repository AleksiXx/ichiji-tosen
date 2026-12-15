import { GEO_MAPS, projectLatLngPct, resolveNodeLayout } from '../data/geoData.js';
import { STORY_VOLUMES, STORY_CHAPTERS } from '../data/storyChapters.js';
import { t } from '../data/i18n.js';
import { isStoryChapterUnlocked, getStoryLineStars } from '../engine/save.js';
import { audio } from '../audio/audio.js';
import { icon } from './icons.js';

function shortChapterName(ch, lang) {
  const full = ch.title[lang] || ch.title.zh;
  const parts = full.split(/[·・]/);
  return (parts[1] || full).trim();
}

export function renderStoryMapView(container, app, params = {}) {
  const save = app.save;
  const lang = save.language;
  const storyLine = params.storyLine || 'shu';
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

  let activeVol = params.storyVol !== undefined ? params.storyVol : currentCh.volume;
  const shuStars = getStoryLineStars(save, 'shu');
  const odaStars = getStoryLineStars(save, 'oda');
  const flagCls = storyLine === 'shu' ? 'shu' : 'oda';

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

      <div class="geo-map-frame scroll-unfold" id="story-map-frame">
        <img class="geo-basemap-img" id="story-basemap-img" alt="" draggable="false" />
        <svg class="geo-overlay-svg" id="story-overlay-svg" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
        <div class="geo-nodes-layer" id="story-nodes-layer"></div>
        <button class="swipe-nav-btn prev" id="btn-vol-prev" aria-label="Previous volume">‹</button>
        <button class="swipe-nav-btn next" id="btn-vol-next" aria-label="Next volume">›</button>
        <div class="vol-caption-badge" id="vol-caption-badge"></div>
      </div>

      <div id="story-detail-sheet-slot"></div>
    </div>
  `;

  const frameEl = container.querySelector('#story-map-frame');
  const imgEl = container.querySelector('#story-basemap-img');
  const svgEl = container.querySelector('#story-overlay-svg');
  const nodesEl = container.querySelector('#story-nodes-layer');
  const prevBtn = container.querySelector('#btn-vol-prev');
  const nextBtn = container.querySelector('#btn-vol-next');
  const captionEl = container.querySelector('#vol-caption-badge');
  const sheetSlot = container.querySelector('#story-detail-sheet-slot');

  const openDetailSheet = (chId) => {
    const ch = lineChapters.find(c => c.id === chId);
    if (!ch) return;
    const unlocked = isStoryChapterUnlocked(save, ch.id);
    const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0, ifCleared: false, firstClearClaimed: false };
    const reward = ch.firstClearReward;
    const starsHtml = [1, 2, 3].map(s => `<span class="${s <= (prog.stars || 0) ? 'star-on' : 'star-off'}">★</span>`).join('');

    sheetSlot.innerHTML = `
      <div class="story-sheet-backdrop" id="story-sheet-backdrop">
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
      </div>
    `;
    sheetSlot.querySelector('#close-story-sheet')?.addEventListener('click', () => {
      sheetSlot.innerHTML = '';
    });
    sheetSlot.querySelector('#story-sheet-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'story-sheet-backdrop') sheetSlot.innerHTML = '';
    });
    sheetSlot.querySelector('#btn-story-sortie')?.addEventListener('click', () => {
      audio.playSfx('sortie');
      app.startBattle({ mapId: ch.mapId, mode: 'story', chapterId: ch.id, difficulty: 'normal' });
    });
  };

  const renderVol = () => {
    sheetSlot.innerHTML = '';
    container.querySelectorAll('[data-vol]').forEach(b => {
      const bv = b.dataset.vol === 'all' ? 'all' : parseInt(b.dataset.vol, 10);
      b.classList.toggle('active', bv === activeVol);
    });

    const mapKey = activeVol === 'all' ? `${storyLine}_all` : `${storyLine}_v${activeVol}`;
    const mapMeta = GEO_MAPS[mapKey];
    imgEl.src = mapMeta.img;

    const frameW = Math.max(320, frameEl.clientWidth || 351);
    const frameH = Math.round(frameW * (mapMeta.height / mapMeta.width));

    if (activeVol === 'all') {
      // Overview: ONLY 4 volume region plaques
      captionEl.textContent = storyLine === 'shu'
        ? (lang === 'ja' ? '蜀漢全図 · 四巻' : '蜀汉全图 · 点击分卷')
        : (lang === 'ja' ? '織田全図 · 四巻' : '织田全图 · 点击分卷');
      prevBtn.style.display = 'none';
      nextBtn.style.display = '';

      const volPts = vols.map(v => {
        const chs = lineChapters.filter(c => c.volume === v.volume);
        const avgLat = chs.reduce((s, c) => s + c.lat, 0) / chs.length;
        const avgLng = chs.reduce((s, c) => s + c.lng, 0) / chs.length;
        const pt = projectLatLngPct(avgLat, avgLng, mapMeta);
        return { v, chs, px: pt.x, py: pt.y };
      });

      const layout = resolveNodeLayout(volPts, frameW, frameH, 134, 62);
      let svgHtml = '';
      // Connect volume centroids in order
      for (let i = 0; i < volPts.length - 1; i++) {
        const a = volPts[i];
        const b = volPts[i + 1];
        const unlockedNext = isStoryChapterUnlocked(save, volPts[i + 1].chs[0].id);
        svgHtml += `<path d="M ${a.px.toFixed(2)} ${a.py.toFixed(2)} L ${b.px.toFixed(2)} ${b.py.toFixed(2)}" fill="none" stroke="${unlockedNext ? '#2B2622' : 'rgba(43,38,34,0.4)'}" stroke-width="0.65" ${unlockedNext ? '' : 'stroke-dasharray="1.6,1.2"'} />`;
      }
      for (let i = 0; i < layout.length; i++) {
        const l = layout[i];
        if (l.displaced) {
          svgHtml += `<line x1="${l.px.toFixed(2)}" y1="${l.py.toFixed(2)}" x2="${l.bx.toFixed(2)}" y2="${l.by.toFixed(2)}" stroke="#2B2622" stroke-width="0.45" />`;
        }
        svgHtml += `<circle cx="${l.px.toFixed(2)}" cy="${l.py.toFixed(2)}" r="1.2" fill="#2B2622" stroke="#EFE4CC" stroke-width="0.4" />`;
      }
      svgEl.innerHTML = svgHtml;

      nodesEl.innerHTML = layout.map((l, i) => {
        const { v, chs } = volPts[i];
        const vUnlocked = isStoryChapterUnlocked(save, chs[0].id);
        const vStars = chs.reduce((s, c) => s + (save.storyProgress?.[c.id]?.stars || 0), 0);
        const isCurrentVol = v.volume === currentCh.volume;
        const vTitle = v.title[lang] || v.title.zh;
        return `
          <button class="vol-region-plaque ${flagCls} ${vUnlocked ? 'unlocked' : 'locked'} ${isCurrentVol ? 'is-current' : ''}"
            style="left:${l.bx.toFixed(2)}%; top:${l.by.toFixed(2)}%"
            data-open-vol="${v.volume}">
            <div class="vrp-title">${vUnlocked ? '' : icon('lock')} ${vTitle}</div>
            <div class="vrp-meta">★ ${vStars}/${chs.length * 3}</div>
          </button>
        `;
      }).join('');

      nodesEl.querySelectorAll('[data-open-vol]').forEach(btn => {
        btn.addEventListener('click', () => {
          audio.playSfx('click');
          activeVol = parseInt(btn.dataset.openVol, 10);
          renderVol();
        });
      });
    } else {
      // Volume fixed camera: ONLY this volume's 4 chapters + 3 connecting routes
      const volObj = vols.find(v => v.volume === activeVol);
      captionEl.textContent = volObj ? (volObj.title[lang] || volObj.title.zh) : '';
      prevBtn.style.display = '';
      nextBtn.style.display = activeVol < 4 ? '' : 'none';

      const chs = lineChapters.filter(c => c.volume === activeVol);
      const pts = chs.map(ch => {
        const pt = projectLatLngPct(ch.lat, ch.lng, mapMeta);
        return { ch, px: pt.x, py: pt.y };
      });
      const layout = resolveNodeLayout(pts, frameW, frameH, 98, 86);

      let svgHtml = '';
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const cleared = Boolean(save.storyProgress?.[a.ch.id]?.cleared);
        const mx = (a.px + b.px) / 2;
        const my = (a.py + b.py) / 2 - 4;
        svgHtml += `<path d="M ${a.px.toFixed(2)} ${a.py.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${b.px.toFixed(2)} ${b.py.toFixed(2)}" fill="none" stroke="${cleared ? '#2B2622' : 'rgba(43,38,34,0.48)'}" stroke-width="${cleared ? '0.8' : '0.6'}" ${cleared ? '' : 'stroke-dasharray="1.8,1.4"'} stroke-linecap="round" />`;
      }
      for (let i = 0; i < layout.length; i++) {
        const l = layout[i];
        if (l.displaced) {
          svgHtml += `<line x1="${l.px.toFixed(2)}" y1="${l.py.toFixed(2)}" x2="${l.bx.toFixed(2)}" y2="${l.by.toFixed(2)}" stroke="#2B2622" stroke-width="0.5" />`;
        }
        svgHtml += `<circle cx="${l.px.toFixed(2)}" cy="${l.py.toFixed(2)}" r="1.35" fill="${storyLine === 'shu' ? '#2B6A5A' : '#A8282A'}" stroke="#EFE4CC" stroke-width="0.45" />`;
      }
      svgEl.innerHTML = svgHtml;

      nodesEl.innerHTML = layout.map((l, i) => {
        const ch = pts[i].ch;
        const chNum = lineChapters.findIndex(c => c.id === ch.id) + 1;
        const unlocked = isStoryChapterUnlocked(save, ch.id);
        const prog = save.storyProgress?.[ch.id] || { cleared: false, stars: 0 };
        const isCurrent = ch.id === currentCh.id;
        const nameStr = shortChapterName(ch, lang);
        const starsHtml = prog.cleared
          ? `<div class="geo-node-stars">${[1, 2, 3].map(s => `<span class="${s <= (prog.stars || 0) ? 'star-on' : 'star-off'}">★</span>`).join('')}</div>`
          : '';

        return `
          <button class="geo-node-wrap ${flagCls} ${unlocked ? 'unlocked' : 'locked'} ${prog.cleared ? 'cleared' : ''} ${isCurrent ? 'is-current' : ''}"
            style="left:${l.bx.toFixed(2)}%; top:${l.by.toFixed(2)}%"
            data-ch-id="${ch.id}">
            <span class="geo-node-medallion">
              ${unlocked ? `<span class="geo-node-seq">${chNum}</span>` : icon('lock')}
            </span>
            <span class="geo-node-plaque">
              <span class="geo-node-name">${nameStr}</span>
              ${starsHtml}
            </span>
          </button>
        `;
      }).join('');

      nodesEl.querySelectorAll('[data-ch-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          audio.playSfx('click');
          openDetailSheet(btn.dataset.chId);
        });
      });
    }
  };

  // Line switchers
  container.querySelectorAll('[data-story-line]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.playSfx('click');
      renderStoryMapView(container, app, { storyLine: btn.dataset.storyLine });
    });
  });

  // Volume pill bar
  container.querySelectorAll('[data-vol]').forEach(btn => {
    btn.addEventListener('click', () => {
      audio.playSfx('click');
      const v = btn.dataset.vol;
      activeVol = v === 'all' ? 'all' : parseInt(v, 10);
      renderVol();
    });
  });

  const stepVol = (delta) => {
    const order = ['all', 1, 2, 3, 4];
    const idx = order.indexOf(activeVol);
    const nextIdx = Math.max(0, Math.min(order.length - 1, idx + delta));
    if (nextIdx !== idx) {
      audio.playSfx('click');
      activeVol = order[nextIdx];
      renderVol();
    }
  };

  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepVol(-1); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepVol(1); });

  // Horizontal swipe to switch volumes
  let swStartX = 0, swStartY = 0, swTracking = false;
  frameEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    swTracking = true;
    swStartX = e.clientX;
    swStartY = e.clientY;
  });
  frameEl.addEventListener('pointerup', (e) => {
    if (!swTracking) return;
    swTracking = false;
    const dx = e.clientX - swStartX;
    const dy = e.clientY - swStartY;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepVol(dx < 0 ? 1 : -1);
    }
  });
  frameEl.addEventListener('pointercancel', () => { swTracking = false; });

  renderVol();
}
