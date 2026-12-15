import { drawGeneralChibi, drawBossPortrait } from '../render/unitRenderer.js';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function hydrateCanvasPortraits(rootEl) {
  const dpr = Math.max(2, Math.min(3, (typeof window !== 'undefined' && window.devicePixelRatio) || 2));
  const prepHiDpi = (cv) => {
    const logicalW = parseInt(cv.dataset.logicalW || cv.getAttribute('width') || cv.width || 64, 10);
    const logicalH = parseInt(cv.dataset.logicalH || cv.getAttribute('height') || cv.height || 64, 10);
    cv.dataset.logicalW = String(logicalW);
    cv.dataset.logicalH = String(logicalH);
    cv.style.width = `${logicalW}px`;
    cv.style.height = `${logicalH}px`;
    const targetW = Math.round(logicalW * dpr);
    const targetH = Math.round(logicalH * dpr);
    if (cv.width !== targetW) cv.width = targetW;
    if (cv.height !== targetH) cv.height = targetH;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, logicalW, logicalH);
    return { ctx, w: logicalW, h: logicalH };
  };

  const genCanvases = rootEl.querySelectorAll('canvas[data-gen-id]');
  for (const cv of genCanvases) {
    const id = cv.dataset.genId;
    const sil = cv.dataset.silhouette === '1';
    const scale = parseFloat(cv.dataset.scale || '1');
    const { ctx, w, h } = prepHiDpi(cv);
    drawGeneralChibi(ctx, id, w / 2, h * 0.58, scale, { static: true, silhouette: sil, noShadow: true });
  }
  const bossCanvases = rootEl.querySelectorAll('canvas[data-boss-id]');
  for (const cv of bossCanvases) {
    const id = cv.dataset.bossId;
    const scale = parseFloat(cv.dataset.scale || '1');
    const { ctx, w, h } = prepHiDpi(cv);
    drawBossPortrait(ctx, id, w / 2, h * 0.58, scale);
  }
}

export function showToast(msg) {
  let el = document.getElementById('toast-container');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast-container';
    document.body.appendChild(el);
  }
  const item = document.createElement('div');
  item.className = 'toast-item';
  item.textContent = msg;
  el.appendChild(item);
  setTimeout(() => {
    item.classList.add('fade-out');
    setTimeout(() => item.remove(), 300);
  }, 2000);
}
