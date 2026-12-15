import { GENERAL_MAP } from '../data/generals.js';
import { BOSSES } from '../data/maps.js';
import { STORY_BOSSES } from '../data/storyBosses.js';
import { t } from '../data/i18n.js';

function _getBossInfo(bossId, lang) {
  const sb = STORY_BOSSES[bossId];
  const rawName = sb?.name?.[lang] || sb?.name?.zh || t(lang, `bosses.${bossId}.name`);
  const rawTitle = sb?.title?.[lang] || sb?.title?.zh || t(lang, `bosses.${bossId}.title`);
  const rawQuote = sb?.lines?.intro?.[lang] || sb?.lines?.intro?.zh || t(lang, `bosses.${bossId}.quote`);
  return {
    name: (rawName && !String(rawName).startsWith('bosses.')) ? rawName : (lang === 'ja' ? '敵将' : '敌将'),
    title: (rawTitle && !String(rawTitle).startsWith('bosses.')) ? rawTitle : '',
    quote: (rawQuote && !String(rawQuote).startsWith('bosses.')) ? rawQuote : '',
  };
}

export class FXManager {
  constructor() {
    this.effects = [];
    this.damageTexts = []; // { x, y, text, color, scale, life, maxLife }
    this.banners = []; // { text, sub, color, life, maxLife, kind }
    this.shakeTime = 0;
    this.shakeAmp = 0;
    this.darkenTime = 0;
    this.darkenMax = 0;
    this.bossIntro = null; // { bossId, timer, maxTimer }
    this.dmgBatchMap = new Map(); // enemyId -> { amount, x, y, kind, timer }
  }

  getIntensityScale(vfxSetting) {
    if (vfxSetting === 'low') return 0.25;
    if (vfxSetting === 'med') return 0.60;
    return 1.0;
  }

  handleEvent(type, payload, engine) {
    const vfx = engine.metaSave.settings.vfx;
    const scale = this.getIntensityScale(vfx);
    const lang = engine.metaSave.language;

    if (type === 'atk_fx') {
      this.effects.push({ ...payload, life: 0, maxLife: payload.kind === 'cannon_hit' ? 0.40 : 0.20 });
    } else if (type === 'dmg_text') {
      if (payload.kind === 'block' || payload.kind === 'dodge') {
        this.damageTexts.push({
          x: payload.x, y: payload.y - 0.3,
          text: payload.kind === 'block' ? '挡' : '閃',
          color: payload.kind === 'block' ? '#F4F1E8' : '#8C8279',
          scale: 0.9, life: 0, maxLife: 0.55,
        });
      } else {
        // Merge damage numbers on same enemy within 0.1s (Section 8.11.1)
        const existing = this.dmgBatchMap.get(payload.enemyId);
        if (existing) {
          existing.amount += payload.amount;
          existing.x = payload.x;
          existing.y = payload.y;
          if (payload.kind === 'ult') existing.kind = 'ult';
          else if (payload.kind === 'crit' && existing.kind === 'normal') existing.kind = 'crit';
        } else {
          this.dmgBatchMap.set(payload.enemyId, {
            amount: payload.amount, x: payload.x, y: payload.y,
            kind: payload.kind, timer: 0.1,
          });
        }
      }
    } else if (type === 'form_general') {
      const gen = GENERAL_MAP[payload.formed.generalId];
      this.effects.push({ kind: 'form_circle', cells: payload.formed.cells, color: '#1A1714', life: 0, maxLife: 0.5 });
      this.banners.push({
        kind: 'calligraphy',
        text: gen.glyphs.join(''),
        color: '#1A1714',
        goldBorder: true,
        life: 0,
        maxLife: vfx === 'low' ? 0.5 : 0.85,
      });
    } else if (type === 'exp_levelup' || type === 'feed') {
      this.effects.push({ kind: 'levelup', cells: payload.cells, life: 0, maxLife: 0.6 });
      const cx = payload.cells.reduce((s, p) => s + p[0] + 0.5, 0) / payload.cells.length;
      const cy = payload.cells.reduce((s, p) => s + p[1], 0) / payload.cells.length;
      this.damageTexts.push({ x: cx, y: cy, text: `升 Lv.${payload.newLv}`, color: '#E7C35A', scale: 1.25, life: 0, maxLife: 0.7 });
    } else if (type === 'ult_cast') {
      const ultName = t(lang, `generals.${payload.generalId}.ultName`);
      if (!payload.isWeak) {
        this.banners.push({
          kind: 'ult',
          text: ultName,
          sub: payload.famed ? (lang === 'ja' ? '✦ 名器解放 ✦' : '✦ 名器解放 ✦') : null,
          famed: !!payload.famed,
          color: payload.color || '#B3262A',
          life: 0,
          maxLife: vfx === 'low' ? 0.55 : (payload.famed ? 1.25 : 0.95),
        });
      }
      if (payload.ultId === 'liubei') {
        const count = Math.round((payload.famed ? 110 : 75) * scale);
        this.effects.push({ kind: 'petals', count, famed: !!payload.famed, life: 0, maxLife: 1.1 });
      } else if (payload.ultId === 'simayi') {
        if (vfx !== 'low') {
          this.darkenTime = 2.0;
          this.darkenMax = 2.0;
        }
        this.effects.push({ kind: 'wolf_eyes', famed: !!payload.famed, life: 0, maxLife: 1.2 });
      } else if (payload.ultId === 'zhugeliang') {
        this.effects.push({ kind: 'east_wind', count: Math.round((payload.famed ? 36 : 24) * scale), famed: !!payload.famed, life: 0, maxLife: 1.1 });
      }
    } else if (type === 'ult_fx') {
      if (payload.shake && engine.metaSave.settings.shake) {
        this.shakeTime = 0.3;
        this.shakeAmp = payload.famed ? 8 : 6;
      }
      this.effects.push({
        kind: `ult_${payload.ultId}`,
        ...payload,
        life: 0,
        maxLife: payload.famed ? 1.05 : 0.85,
      });
    } else if (type === 'enemy_die') {
      const count = Math.max(2, Math.round(8 * scale));
      this.effects.push({ kind: 'ink_splat', x: payload.x, y: payload.y, count, life: 0, maxLife: 0.45 });
    } else if (type === 'boss_spawn' || type === 'midboss_spawn') {
      const isMid = type === 'midboss_spawn';
      const info = _getBossInfo(payload.bossId, lang);
      const bName = info.name;
      const bTitle = info.title;
      const sub = lang === 'ja'
        ? (isMid ? '【中ボス襲来】' : '【大ボス襲来】')
        : (isMid ? '【小BOSS来袭】' : '【大BOSS来袭】');
      const dur = isMid ? 1.2 : (vfx === 'low' ? 1.2 : 1.5);
      if (engine.metaSave.settings.shake && vfx !== 'low') {
        this.shakeTime = 0.22;
        this.shakeAmp = isMid ? 3.5 : 5;
      }
      const head = bTitle ? `${bTitle} ${bName}` : bName;
      this.bossIntro = {
        bossId: payload.bossId,
        isMidBoss: isMid,
        sub: info.quote ? `${sub} · 「${info.quote}」` : sub,
        text: lang === 'ja' ? `${head} 襲来！` : `${head} 来袭！`,
        timer: dur,
        maxTimer: dur,
      };
    } else if (type === 'boss_defeat') {
      const { name: bName } = _getBossInfo(payload.bossId, lang);
      const suffix = payload.defeatAnim === 'retreat'
        ? (lang === 'ja' ? '敗走！' : '败走！')
        : (lang === 'ja' ? '撃破！' : '阵斩！');
      this.effects.push({ kind: 'ink_splat', x: payload.x, y: payload.y, count: 16, life: 0, maxLife: 0.7 });
      this.banners.push({
        kind: 'calligraphy',
        text: `${bName} ${suffix}`,
        color: '#8A1F1F',
        goldBorder: true,
        life: 0,
        maxLife: 1.0,
      });
    } else if (type === 'boss_phase_quote') {
      const { name: bName } = _getBossInfo(payload.bossId, lang);
      this.banners.push({
        kind: 'calligraphy',
        text: `${bName} · ${lang === 'ja' ? '本気' : '怒涛阶段'}`,
        color: '#B3262A',
        goldBorder: true,
        life: 0,
        maxLife: 0.95,
      });
    } else if (type === 'hq_damage') {
      if (engine.metaSave.settings.shake) {
        this.shakeTime = 0.3;
        this.shakeAmp = 5;
      }
    } else if (type === 'bond_activate') {
      const bName = t(lang, `bonds.${payload.bond.id}.name`);
      const bEff = t(lang, `bonds.${payload.bond.id}.effect`);
      const prefix = lang === 'ja' ? '絆発動' : '羁绊发动';
      const points = (payload.members || [])
        .filter(m => m.cells && m.cells.length > 0)
        .map(m => ({
          x: m.cells.reduce((s, p) => s + p[0] + 0.5, 0) / m.cells.length,
          y: m.cells.reduce((s, p) => s + p[1] + 0.5, 0) / m.cells.length,
        }));
      this.effects.push({ kind: 'bond_burst', points, life: 0, maxLife: 1.35 });
      if (engine.metaSave.settings.shake && vfx !== 'low') {
        this.shakeTime = 0.22;
        this.shakeAmp = 4;
      }
      this.banners.push({
        kind: 'bond_banner',
        text: `✦ ${prefix} · ${bName} ✦`,
        sub: bEff,
        color: '#E7C35A',
        life: 0,
        maxLife: vfx === 'low' ? 1.0 : 1.65,
      });
    } else if (type === 'wuchao_burnt') {
      this.banners.push({ kind: 'bond', text: t(lang, 'battle.wuchaoBurnt'), color: '#E8742A', life: 0, maxLife: 1.2 });
    } else if (type === 'huarong') {
      this.banners.push({ kind: 'calligraphy', text: '華容道', color: '#2F7D5B', goldBorder: true, life: 0, maxLife: 0.9 });
    } else if (type === 'lubu_form') {
      const labels = ['', '方天画戟', '赤兎', '無双', '鬼神'];
      this.banners.push({ kind: 'calligraphy', text: labels[payload.form] || '呂布', color: '#8A1F1F', goldBorder: true, life: 0, maxLife: 0.9 });
    } else if (type === 'till_land') {
      this.effects.push({ kind: 'till_farmer', col: payload.col, row: payload.row, life: 0, maxLife: 1.05 });
    } else if (type === 'hoe_reward') {
      this.banners.push({ kind: 'bond', text: t(lang, 'battle.hoeWaveReward'), color: '#E7C35A', life: 0, maxLife: 1.3 });
    }
  }

  update(dt) {
    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
    if (this.darkenTime > 0) this.darkenTime = Math.max(0, this.darkenTime - dt);
    if (this.bossIntro) {
      this.bossIntro.timer -= dt;
      if (this.bossIntro.timer <= 0) this.bossIntro = null;
    }

    // Flush batched damage numbers
    for (const [eid, b] of this.dmgBatchMap.entries()) {
      b.timer -= dt;
      if (b.timer <= 0) {
        this.damageTexts.push({
          x: b.x + (Math.random() - 0.5) * 0.2,
          y: b.y - 0.35,
          text: b.kind === 'crit' ? `${b.amount}!` : String(b.amount),
          color: b.kind === 'ult' ? '#E7C35A' : (b.kind === 'crit' ? '#B3262A' : '#1A1714'),
          scale: b.kind === 'ult' ? 1.25 : (b.kind === 'crit' ? 1.15 : 0.92),
          life: 0,
          maxLife: 0.6,
        });
        this.dmgBatchMap.delete(eid);
      }
    }

    for (let i = this.effects.length - 1; i >= 0; i--) {
      this.effects[i].life += dt;
      if (this.effects[i].life >= this.effects[i].maxLife) this.effects.splice(i, 1);
    }
    for (let i = this.damageTexts.length - 1; i >= 0; i--) {
      this.damageTexts[i].life += dt;
      if (this.damageTexts[i].life >= this.damageTexts[i].maxLife) this.damageTexts.splice(i, 1);
    }
    for (let i = this.banners.length - 1; i >= 0; i--) {
      this.banners[i].life += dt;
      if (this.banners[i].life >= this.banners[i].maxLife) this.banners.splice(i, 1);
    }
  }

  getShakeOffset() {
    if (this.shakeTime <= 0) return { dx: 0, dy: 0 };
    return {
      dx: (Math.random() - 0.5) * 2 * this.shakeAmp,
      dy: (Math.random() - 0.5) * 2 * this.shakeAmp,
    };
  }

  renderBondLines(ctx, engine, layout) {
    const { cellSize, offsetX, offsetY } = layout;
    if (!engine.activeBonds.length) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(201, 162, 39, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 3]);
    for (const b of engine.activeBonds) {
      const centers = [];
      for (const mId of b.members) {
        const f = engine.formedGenerals.find(x => x.generalId === mId);
        if (f) {
          const cx = f.cells.reduce((s, p) => s + p[0] + 0.5, 0) / f.cells.length;
          const cy = f.cells.reduce((s, p) => s + p[1] + 0.5, 0) / f.cells.length;
          centers.push({ x: offsetX + cx * cellSize, y: offsetY + cy * cellSize });
        }
      }
      for (let i = 0; i < centers.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(centers[i].x, centers[i].y);
        ctx.lineTo(centers[i + 1].x, centers[i + 1].y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  renderProjectilesAndEffects(ctx, engine, layout) {
    const { cellSize, offsetX, offsetY, width, height } = layout;

    // 1. Projectiles
    for (const p of engine.projectiles) {
      const px = offsetX + p.x * cellSize;
      const py = offsetY + p.y * cellSize;
      ctx.save();
      if (p.famed) {
        ctx.strokeStyle = '#7A3AA0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px - 6, py);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
      if (p.kind === 'cannon') {
        const arc = Math.sin(p.progress * Math.PI) * 18;
        ctx.fillStyle = '#1A1714';
        ctx.beginPath();
        ctx.arc(px, py - arc, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'wind_blade') {
        ctx.strokeStyle = '#F4F1E8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 7, -0.8, 0.8);
        ctx.stroke();
      } else if (p.kind === 'fire_feather') {
        ctx.fillStyle = '#E8742A';
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'dark_blade') {
        ctx.strokeStyle = '#7A3AA0';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 7, -0.8, 0.8);
        ctx.stroke();
      } else {
        ctx.strokeStyle = p.color || '#1A1714';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px - 5, py);
        ctx.lineTo(px + 5, py);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Effects
    for (const fx of this.effects) {
      const tNorm = fx.life / fx.maxLife;
      const alpha = 1 - tNorm;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);

      if (fx.kind === 'blade') {
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.strokeStyle = fx.isCrit ? '#B3262A' : (fx.color || '#1A1714');
        ctx.lineWidth = (2.5 + (fx.level || 1) * 0.5) * (fx.isCrit ? 1.3 : 1);
        ctx.beginPath();
        ctx.arc(x2, y2, 18, ang - 0.9, ang + 0.9);
        ctx.stroke();
      } else if (fx.kind === 'spear' || fx.kind === 'matchlock' || fx.kind === 'twin_pistols') {
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = fx.famed ? '#7A3AA0' : (fx.kind === 'twin_pistols' ? '#4FA3FF' : (fx.color || '#1A1714'));
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      } else if (fx.kind === 'cannon_hit') {
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 1) * cellSize * (0.4 + 0.6 * tNorm);
        ctx.fillStyle = tNorm < 0.3 ? 'rgba(232, 116, 42, 0.5)' : 'rgba(26, 23, 20, 0.25)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ink_splat') {
        const cx = offsetX + fx.x * cellSize;
        const cy = offsetY + fx.y * cellSize;
        ctx.fillStyle = '#1A1714';
        for (let k = 0; k < fx.count; k++) {
          const a = (k / fx.count) * Math.PI * 2;
          const d = 18 * tNorm;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2.5 * (1 - tNorm * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'form_circle') {
        const minC = Math.min(...fx.cells.map(p => p[0]));
        const maxC = Math.max(...fx.cells.map(p => p[0]));
        const minR = Math.min(...fx.cells.map(p => p[1]));
        const maxR = Math.max(...fx.cells.map(p => p[1]));
        const cx = offsetX + ((minC + maxC + 1) / 2) * cellSize;
        const cy = offsetY + ((minR + maxR + 1) / 2) * cellSize;
        ctx.strokeStyle = '#1A1714';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, ((maxC - minC + 1) * cellSize) * 0.6, ((maxR - minR + 1) * cellSize) * 0.6, 0, 0, Math.PI * 2 * Math.min(1, tNorm * 2));
        ctx.stroke();
      } else if (fx.kind === 'till_farmer') {
        // Animated Straw-Hat Farmer (斗笠老农) swinging iron hoe onto the reclaimed farmland
        const cx = offsetX + (fx.col + 0.5) * cellSize;
        const cy = offsetY + (fx.row + 0.5) * cellSize;
        const swingCycle = (tNorm * 2.5) % 1;
        const chop = swingCycle < 0.5
          ? (-0.9 + 1.75 * (swingCycle / 0.5))
          : (0.85 - 1.75 * ((swingCycle - 0.5) / 0.5));
        const strike = swingCycle >= 0.40 && swingCycle <= 0.65;

        // Golden harvest ring pulse
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.28 + 0.45 * tNorm), 0, Math.PI * 2);
        ctx.stroke();

        // Soil clods flying on hoe impact
        if (strike || tNorm > 0.2) {
          ctx.fillStyle = '#7A5A36';
          for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + swingCycle * 2;
            const d = cellSize * (0.12 + 0.42 * swingCycle);
            const jump = Math.sin(swingCycle * Math.PI) * 10;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * d, cy + Math.sin(ang) * d - jump, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Farmer chibi sprite
        const s = cellSize / 52;
        ctx.save();
        ctx.translate(cx - 4 * s, cy + 2 * s);
        ctx.scale(s, s);
        ctx.strokeStyle = '#1A1714';
        ctx.lineWidth = 1.6;
        // Indigo hemp tunic body
        ctx.fillStyle = '#3B5368';
        ctx.fillRect(-5, -2, 10, 11);
        ctx.strokeRect(-5, -2, 10, 11);
        // Head
        ctx.fillStyle = '#E8C9A0';
        ctx.beginPath();
        ctx.arc(0, -6, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Woven straw hat (斗笠)
        ctx.fillStyle = '#D8B86A';
        ctx.beginPath();
        ctx.moveTo(-10, -7);
        ctx.lineTo(0, -15);
        ctx.lineTo(10, -7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Swinging hoe in hand
        ctx.translate(4, 1);
        ctx.rotate(chop);
        ctx.strokeStyle = '#6A4424';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(14, -4);
        ctx.stroke();
        // Iron hoe blade
        ctx.fillStyle = '#4A433C';
        ctx.strokeStyle = '#1A1714';
        ctx.lineWidth = 1.4;
        ctx.fillRect(12, -4, 3.5, 8);
        ctx.strokeRect(12, -4, 3.5, 8);
        ctx.restore();
      } else if (fx.kind === 'east_wind') {
        const isFamed = !!fx.famed;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#6FD1A8';
        ctx.lineWidth = isFamed ? 2.6 : 1.8;
        for (let k = 0; k < fx.count; k++) {
          const sx = ((k * 89 + tNorm * 420) % width);
          const sy = ((k * 53 + Math.sin(tNorm * 8 + k) * 18) % height);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(sx + 16, sy - 6, sx + 28, sy);
          ctx.stroke();
        }
      } else if (fx.kind === 'levelup') {
        const cx = offsetX + (fx.cells.reduce((s, p) => s + p[0] + 0.5, 0) / fx.cells.length) * cellSize;
        const cy = offsetY + (fx.cells.reduce((s, p) => s + p[1] + 0.5, 0) / fx.cells.length) * cellSize;
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.5 + tNorm * 0.8), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'bond_burst' && fx.points?.length > 0) {
        // Golden connecting energy beams between bond members
        if (fx.points.length >= 2) {
          ctx.lineCap = 'round';
          for (let i = 0; i < fx.points.length; i++) {
            for (let j = i + 1; j < fx.points.length; j++) {
              const p1 = fx.points[i];
              const p2 = fx.points[j];
              const x1 = offsetX + p1.x * cellSize;
              const y1 = offsetY + p1.y * cellSize;
              const x2 = offsetX + p2.x * cellSize;
              const y2 = offsetY + p2.y * cellSize;
              ctx.strokeStyle = 'rgba(231, 195, 90, 0.55)';
              ctx.lineWidth = 7 * (1 - tNorm * 0.5);
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
              ctx.strokeStyle = '#FFF6D6';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
            }
          }
        }
        // Expanding double shockwave rings + radial sparks around each member
        for (const pt of fx.points) {
          const px = offsetX + pt.x * cellSize;
          const py = offsetY + pt.y * cellSize;
          ctx.strokeStyle = '#E7C35A';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(px, py, cellSize * (0.4 + 1.4 * tNorm), 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#FFF4C2';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(px, py, cellSize * (0.2 + 0.9 * tNorm), 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#FFE27A';
          for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2 + tNorm * 1.6;
            const rad = cellSize * (0.35 + 1.15 * tNorm);
            ctx.beginPath();
            ctx.arc(px + Math.cos(ang) * rad, py + Math.sin(ang) * rad, 3 * (1 - tNorm * 0.4), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (fx.kind === 'petals') {
        ctx.fillStyle = '#F2A7B8';
        for (let k = 0; k < fx.count; k++) {
          const px = ((k * 71 + tNorm * 320) % width);
          const py = ((k * 43 + tNorm * 220) % height);
          ctx.beginPath();
          ctx.ellipse(px, py, 4, 2, k, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_liubei') {
        const isFamed = !!fx.famed;
        const fMult = isFamed ? 1.35 : 1.0;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        const r = cellSize * (1.2 + 2.2 * tNorm) * fMult;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 4 : 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        // Dual Swords X-slash
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tNorm * (isFamed ? Math.PI * 1.4 : 0.6));
        ctx.strokeStyle = isFamed ? '#FFE27A' : '#FFF4D2';
        ctx.lineWidth = isFamed ? 4.5 : 3.2;
        const len = cellSize * 0.95 * fMult;
        ctx.beginPath();
        ctx.moveTo(-len, -len); ctx.lineTo(len, len);
        ctx.moveTo(len, -len); ctx.lineTo(-len, len);
        ctx.stroke();
        ctx.restore();
      } else if (fx.kind === 'ult_guanyu') {
        const isFamed = !!fx.famed;
        const fMult = isFamed ? 1.25 : 1.0;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 2.2) * cellSize * fMult;
        // Giant crescent Guandao sweep
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#2F7D5B';
        ctx.lineWidth = isFamed ? 12 : 8;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.45 + 0.55 * tNorm), -2.2 + tNorm * 1.6, 0.4 + tNorm * 1.6);
        ctx.stroke();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.35 + 0.55 * tNorm), -2.0 + tNorm * 1.6, 0.2 + tNorm * 1.6);
        ctx.stroke();
      } else if (fx.kind === 'ult_zhangfei') {
        const isFamed = !!fx.famed;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 3) * cellSize * (isFamed ? 1.2 : 1.0);
        // Shockwave rings + zigzag serpent spear strike
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#B3262A';
        ctx.lineWidth = isFamed ? 5 : 3.5;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.25 + 0.75 * tNorm), 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = isFamed ? '#FFE27A' : '#1A1714';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x - 16, y - r * 0.6);
        ctx.lineTo(x + 12, y - r * 0.2);
        ctx.lineTo(x - 10, y + r * 0.15);
        ctx.lineTo(x + 4, y + r * 0.5);
        ctx.stroke();
      } else if (fx.kind === 'ult_zhaoyun' || fx.kind === 'ult_machao') {
        const isFamed = !!fx.famed;
        const isZy = fx.kind === 'ult_zhaoyun';
        ctx.strokeStyle = isFamed ? '#C07BFF' : (isZy ? '#E9F2FA' : '#FFE27A');
        ctx.lineWidth = isFamed ? 6 : 4;
        ctx.lineCap = 'round';
        for (const rPts of (fx.routes || [])) {
          if (rPts.length < 2) continue;
          ctx.beginPath();
          ctx.moveTo(offsetX + (rPts[0][0] + 0.5) * cellSize, offsetY + (rPts[0][1] + 0.5) * cellSize);
          for (let i = 1; i < rPts.length; i++) {
            ctx.lineTo(offsetX + (rPts[i][0] + 0.5) * cellSize, offsetY + (rPts[i][1] + 0.5) * cellSize);
          }
          ctx.stroke();
        }
        // Streaking silver-gold spearheads along mid-route
        const pt = fx.routes?.[0]?.[Math.min(fx.routes[0].length - 1, Math.floor(tNorm * fx.routes[0].length))];
        if (pt) {
          ctx.fillStyle = isFamed ? '#FFE27A' : '#FFFFFF';
          ctx.beginPath();
          ctx.arc(offsetX + (pt[0] + 0.5) * cellSize, offsetY + (pt[1] + 0.5) * cellSize, isFamed ? 9 : 6, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_huangzhong') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 7 : 4.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6D6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.fillStyle = isFamed ? '#FFE27A' : '#E8742A';
        ctx.beginPath();
        ctx.arc(x2, y2, (12 + 12 * tNorm) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_zhugeliang') {
        const isFamed = !!fx.famed;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // White Feather Fan sweeping gusts & Bagua ring
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#6FD1A8';
        ctx.lineWidth = isFamed ? 4 : 2.8;
        const r = cellSize * (1.0 + 3.2 * tNorm) * (isFamed ? 1.3 : 1);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        if (isFamed) {
          ctx.strokeStyle = '#FFE27A';
          ctx.strokeRect(cx - r * 0.5, cy - r * 0.5, r, r);
        }
      } else if (fx.kind === 'ult_zhouyu') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        // 5 vibrating Guqin musical fire strings to target
        for (let s = -2; s <= 2; s++) {
          ctx.strokeStyle = (isFamed && s % 2 === 0) ? '#C07BFF' : '#E8742A';
          ctx.lineWidth = isFamed ? 2.4 : 1.6;
          ctx.beginPath();
          ctx.moveTo(x1, y1 + s * 3);
          const wave = Math.sin(tNorm * Math.PI * 6 + s) * 14;
          ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 + wave + s * 4, x2, y2 + s * 3);
          ctx.stroke();
        }
        ctx.fillStyle = isFamed ? 'rgba(192, 123, 255, 0.35)' : 'rgba(232, 116, 42, 0.38)';
        ctx.beginPath();
        ctx.arc(x2, y2, cellSize * (0.8 + 1.4 * tNorm) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_simayi') {
        const isFamed = !!fx.famed;
        const cx = width * 0.5;
        const cy = height * 0.45;
        // Black Feather Fan dark eclipse seal + radiating purple shadow chains
        ctx.strokeStyle = isFamed ? '#FFE27A' : '#7A3AA0';
        ctx.lineWidth = isFamed ? 4 : 2.8;
        for (let k = 0; k < 8; k++) {
          const ang = (k / 8) * Math.PI * 2 + tNorm * 0.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(ang) * width * 0.55, cy + Math.sin(ang) * height * 0.45);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (1.2 + tNorm * 2.2) * (isFamed ? 1.25 : 1), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'ult_nobunaga') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const y1 = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // 3-stage matchlock musket volley tracers across battlefield
        for (let k = 0; k < 7; k++) {
          const tx = offsetX + ((k + 0.5) / 7) * 7 * cellSize;
          const ty = offsetY + (((k * 3 + (fx.round || 0) * 2) % 9) + 0.5) * cellSize;
          ctx.strokeStyle = isFamed ? '#C07BFF' : '#E8742A';
          ctx.lineWidth = isFamed ? 4.2 : 2.6;
          ctx.beginPath();
          ctx.moveTo(x1, y1); ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.fillStyle = isFamed ? '#FFE27A' : '#FFAD5A';
          ctx.beginPath();
          ctx.arc(tx, ty, 7 * (1 - tNorm * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_shingen') {
        const isFamed = !!fx.famed;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // Gunbai war fan shockwave sweeping upward across enemy lines
        const sweepY = offsetY + (9 - tNorm * 9) * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#B3262A';
        ctx.lineWidth = isFamed ? 8 : 5;
        ctx.beginPath();
        ctx.moveTo(offsetX, sweepY);
        ctx.lineTo(offsetX + 7 * cellSize, sweepY);
        ctx.stroke();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.8 + tNorm * 2.5) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'ult_kenshin') {
        const isFamed = !!fx.famed;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        const r = (fx.radius || 2.5) * cellSize * (isFamed ? 1.25 : 1);
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#8EC5E8';
        ctx.lineWidth = isFamed ? 4.5 : 3.2;
        ctx.beginPath();
        ctx.arc(x, y, r * (0.4 + 0.6 * tNorm), 0, Math.PI * 2);
        ctx.stroke();
        // Spinning katana star-slashes
        const rays = isFamed ? 7 : 4;
        for (let k = 0; k < rays; k++) {
          const a = (k / rays) * Math.PI + tNorm * 2.5;
          ctx.strokeStyle = k % 2 === 0 ? '#FFFFFF' : (isFamed ? '#FFE27A' : '#8EC5E8');
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(a) * r * 0.7, y - Math.sin(a) * r * 0.7);
          ctx.lineTo(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_yukimura') {
        const isFamed = !!fx.famed;
        const x1 = offsetX + fx.fromX * cellSize;
        const y1 = offsetY + fx.fromY * cellSize;
        const x2 = offsetX + fx.toX * cellSize;
        const y2 = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#C22A22';
        ctx.lineWidth = isFamed ? 7 : 4.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.stroke();
        // Cross-spear (十文字枪) flare at target
        ctx.strokeStyle = '#FFE27A';
        ctx.lineWidth = 3;
        const arm = 16 * (isFamed ? 1.35 : 1);
        ctx.beginPath();
        ctx.moveTo(x2 - arm, y2 - arm); ctx.lineTo(x2 + arm, y2 + arm);
        ctx.moveTo(x2 + arm, y2 - arm); ctx.lineTo(x2 - arm, y2 + arm);
        ctx.stroke();
      } else if (fx.kind === 'ult_masamune' && fx.points?.length > 1) {
        const isFamed = !!fx.famed;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#4FA3FF';
        ctx.lineWidth = isFamed ? 5 : 3.2;
        ctx.beginPath();
        ctx.moveTo(offsetX + fx.points[0].x * cellSize, offsetY + fx.points[0].y * cellSize);
        for (let i = 1; i < fx.points.length; i++) {
          ctx.lineTo(offsetX + fx.points[i].x * cellSize, offsetY + fx.points[i].y * cellSize);
        }
        ctx.stroke();
        ctx.strokeStyle = '#FFF6D6';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (fx.kind === 'ult_tadakatsu') {
        const isFamed = !!fx.famed;
        ctx.fillStyle = isFamed ? 'rgba(192, 123, 255, 0.35)' : 'rgba(201, 162, 39, 0.35)';
        if (fx.isRow) {
          const ry = offsetY + (fx.index + 0.5) * cellSize;
          ctx.fillRect(offsetX, offsetY + fx.index * cellSize, 7 * cellSize, cellSize);
          ctx.strokeStyle = '#FFE27A';
          ctx.lineWidth = isFamed ? 6 : 4;
          ctx.beginPath();
          ctx.moveTo(offsetX, ry); ctx.lineTo(offsetX + 7 * cellSize, ry);
          ctx.stroke();
        } else {
          const rx = offsetX + (fx.index + 0.5) * cellSize;
          ctx.fillRect(offsetX + fx.index * cellSize, offsetY, cellSize, 10 * cellSize);
          ctx.strokeStyle = '#FFE27A';
          ctx.lineWidth = isFamed ? 6 : 4;
          ctx.beginPath();
          ctx.moveTo(rx, offsetY); ctx.lineTo(rx, offsetY + 10 * cellSize);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_hideyoshi') {
        const isFamed = !!fx.famed;
        const cx = offsetX + (fx.fromX ?? 3.5) * cellSize;
        const cy = offsetY + (fx.fromY ?? 5.0) * cellSize;
        // Golden Sunburst & One-Night Castle rising shockwave
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 4 : 3;
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * cellSize * (1.2 + tNorm), cy + Math.sin(a) * cellSize * (1.2 + tNorm));
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_ieyasu') {
        const isFamed = !!fx.famed;
        // Tokugawa Aoi sacred barrier dome over HQ & board
        const cx = width * 0.5;
        const cy = offsetY + 9 * cellSize;
        ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
        ctx.lineWidth = isFamed ? 5 : 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (1.5 + tNorm * 2.5) * (isFamed ? 1.25 : 1), Math.PI, 0);
        ctx.stroke();
      } else if (fx.kind === 'ult_yoshihiro') {
        const isFamed = !!fx.famed;
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        if (fx.phase === 'pull') {
          ctx.strokeStyle = isFamed ? '#C07BFF' : '#E7C35A';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(x, y, cellSize * 2.4 * (1 - tNorm * 0.7), 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = isFamed ? 'rgba(192, 123, 255, 0.42)' : 'rgba(232, 116, 42, 0.45)';
          ctx.beginPath();
          ctx.arc(x, y, cellSize * (0.8 + 1.8 * tNorm) * (isFamed ? 1.3 : 1), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (fx.kind === 'ult_weiyan') {
        for (const pt of (fx.targets || [])) {
          const x = offsetX + pt.x * cellSize;
          const y = offsetY + pt.y * cellSize;
          ctx.strokeStyle = '#6E3B3B';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(x - 18, y - 18);
          ctx.lineTo(x + 18, y + 18);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_jiangwei') {
        const fxX = offsetX + fx.fromX * cellSize;
        const fxY = offsetY + fx.fromY * cellSize;
        const tx = offsetX + fx.toX * cellSize;
        const ty = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = '#3E9B8E';
        ctx.lineWidth = 3;
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.moveTo(fxX + k * 6, fxY + k * 6);
          ctx.lineTo(tx + k * 8, ty + k * 8);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_pangtong') {
        const pts = fx.targets || [];
        ctx.strokeStyle = '#2B2622';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < pts.length - 1; i++) {
          ctx.beginPath();
          ctx.moveTo(offsetX + pts[i].x * cellSize, offsetY + pts[i].y * cellSize);
          ctx.lineTo(offsetX + pts[i + 1].x * cellSize, offsetY + pts[i + 1].y * cellSize);
          ctx.stroke();
        }
      } else if (fx.kind === 'ult_katsuie' || fx.kind === 'ult_zhangliao') {
        const cx = offsetX + fx.fromX * cellSize;
        const cy = offsetY + fx.fromY * cellSize;
        ctx.strokeStyle = fx.kind === 'ult_katsuie' ? '#B3262A' : '#3B6EA5';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (1.0 + tNorm * 2.2), 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === 'ult_toshiie') {
        const fxX = offsetX + fx.fromX * cellSize;
        const fxY = offsetY + fx.fromY * cellSize;
        const tx = offsetX + fx.toX * cellSize;
        const ty = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = '#C23A2B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(fxX, fxY);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      } else if (fx.kind === 'ult_nagahide') {
        const cx = offsetX + fx.fromX * cellSize;
        const cy = offsetY + fx.fromY * cellSize;
        ctx.fillStyle = 'rgba(201, 162, 39, 0.45)';
        ctx.beginPath();
        ctx.arc(cx, cy, cellSize * (0.6 + tNorm * 1.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_yoshitaka') {
        const x = offsetX + fx.x * cellSize;
        const y = offsetY + fx.y * cellSize;
        ctx.fillStyle = 'rgba(59, 110, 165, 0.42)';
        ctx.beginPath();
        ctx.arc(x, y, cellSize * (0.8 + tNorm * 1.8), 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.kind === 'ult_kazumasu') {
        const fxX = offsetX + fx.fromX * cellSize;
        const fxY = offsetY + fx.fromY * cellSize;
        const tx = offsetX + fx.toX * cellSize;
        const ty = offsetY + fx.toY * cellSize;
        ctx.strokeStyle = '#E8742A';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(fxX, fxY);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      } else if (fx.kind === 'wolf_eyes') {
        ctx.fillStyle = '#E7C35A';
        ctx.beginPath();
        ctx.ellipse(width * 0.42, height * 0.25, 14, 5, -0.2, 0, Math.PI * 2);
        ctx.ellipse(width * 0.58, height * 0.25, 14, 5, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // 3. Damage Texts
    for (const d of this.damageTexts) {
      const tNorm = d.life / d.maxLife;
      const px = offsetX + d.x * cellSize;
      const py = offsetY + d.y * cellSize - tNorm * 22;
      ctx.save();
      ctx.globalAlpha = 1 - tNorm;
      ctx.font = `bold ${Math.round(13 * d.scale)}px "LXGW WenKai", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#EFE4CC';
      ctx.strokeText(d.text, px, py);
      ctx.fillStyle = d.color;
      ctx.fillText(d.text, px, py);
      ctx.restore();
    }

    // 4. Sima Yi screen darken
    if (this.darkenTime > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(26, 23, 20, 0.38)';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // 5. Low HP red vignette pulse
    if (engine.hp === 1 && engine.mode !== 'training') {
      const pulse = 0.12 + 0.12 * Math.sin(engine.battleTime * 5);
      ctx.save();
      ctx.strokeStyle = `rgba(179, 38, 42, ${pulse})`;
      ctx.lineWidth = 14;
      ctx.strokeRect(0, 0, width, height);
      ctx.restore();
    }

    // 6. Calligraphy & Bond Banners (<= 1s)
    for (const b of this.banners) {
      const tNorm = b.life / b.maxLife;
      const alpha = tNorm < 0.15 ? tNorm / 0.15 : (tNorm > 0.78 ? (1 - tNorm) / 0.22 : 1);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      if (b.kind === 'bond_banner') {
        const bw = width * 0.84;
        const bh = 60;
        const bx = (width - bw) * 0.5;
        const by = height * 0.22;
        const glow = ctx.createRadialGradient(width * 0.5, by + bh * 0.5, 10, width * 0.5, by + bh * 0.5, bw * 0.6);
        glow.addColorStop(0, 'rgba(231, 195, 90, 0.35)');
        glow.addColorStop(1, 'rgba(231, 195, 90, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, by - 24, width, bh + 48);

        ctx.fillStyle = 'rgba(26, 20, 15, 0.92)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = '#C9A227';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(bx, by, bw, bh);
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 3, by + 3, bw - 6, bh - 6);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F7D76A';
        ctx.font = 'bold 19px "Yuji Syuku", serif';
        ctx.fillText(b.text, width * 0.5, by + 22);
        if (b.sub) {
          ctx.fillStyle = '#F7EFE0';
          ctx.font = '12px "LXGW WenKai", sans-serif';
          ctx.fillText(b.sub, width * 0.5, by + 44);
        }
      } else if (b.kind === 'calligraphy' || b.kind === 'ult') {
        if (b.famed) {
          ctx.fillStyle = 'rgba(50, 22, 71, 0.92)';
          ctx.fillRect(width * 0.14, height * 0.17, width * 0.72, 56);
          ctx.strokeStyle = '#E7C35A';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(width * 0.14, height * 0.17, width * 0.72, 56);
          ctx.strokeStyle = '#C07BFF';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(width * 0.14 + 3, height * 0.17 + 3, width * 0.72 - 6, 50);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#FFE27A';
          ctx.font = 'bold 24px "Yuji Syuku", serif';
          ctx.fillText(b.text, width * 0.5, height * 0.17 + 22);
          ctx.fillStyle = '#E5B8FF';
          ctx.font = 'bold 11px "LXGW WenKai", sans-serif';
          ctx.fillText(b.sub || '✦ 名器解放 ✦', width * 0.5, height * 0.17 + 43);
        } else {
          ctx.fillStyle = 'rgba(239, 228, 204, 0.85)';
          ctx.strokeStyle = '#C9A227';
          ctx.lineWidth = 2;
          ctx.fillRect(width * 0.18, height * 0.18, width * 0.64, 46);
          ctx.strokeRect(width * 0.18, height * 0.18, width * 0.64, 46);
          ctx.font = `bold 26px "Yuji Syuku", serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = b.color;
          ctx.fillText(b.text, width * 0.5, height * 0.18 + 23);
        }
      } else {
        ctx.fillStyle = 'rgba(43, 38, 34, 0.9)';
        ctx.fillRect(width * 0.12, height * 0.10, width * 0.76, 30);
        ctx.strokeStyle = '#C9A227';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(width * 0.12, height * 0.10, width * 0.76, 30);
        ctx.fillStyle = '#E7C35A';
        ctx.font = 'bold 14px "LXGW WenKai", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.text, width * 0.5, height * 0.10 + 15);
      }
      ctx.restore();
    }

    // 7. Non-blocking Animated Center Boss Warning Ribbon + Shockwaves
    if (this.bossIntro) {
      const bi = this.bossIntro;
      const p = Math.max(0, Math.min(1, 1 - bi.timer / bi.maxTimer));
      const alpha = p < 0.14 ? p / 0.14 : (p > 0.78 ? (1 - p) / 0.22 : 1);
      const pop = p < 0.16 ? (1.28 - 0.28 * (p / 0.16)) : 1.0;
      const cx = width * 0.5;
      const cy = height * 0.46;
      const bh = 68;

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);

      // Expanding crimson/gold shockwave rings
      ctx.strokeStyle = bi.isMidBoss ? 'rgba(231, 195, 90, 0.75)' : 'rgba(214, 59, 47, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 30 + p * width * 0.42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 226, 122, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 + p * width * 0.28, 0, Math.PI * 2);
      ctx.stroke();

      // Tapered center ink-crimson gradient ribbon (does NOT cover full screen)
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, 'rgba(26, 18, 14, 0)');
      grad.addColorStop(0.16, 'rgba(26, 18, 14, 0.88)');
      grad.addColorStop(0.84, 'rgba(26, 18, 14, 0.88)');
      grad.addColorStop(1, 'rgba(26, 18, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, cy - bh * 0.5, width, bh);

      // Top & bottom glowing warning borders
      const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      lineGrad.addColorStop(0, 'rgba(201, 162, 39, 0)');
      lineGrad.addColorStop(0.2, bi.isMidBoss ? '#C9A227' : '#D63B2F');
      lineGrad.addColorStop(0.5, '#FFE27A');
      lineGrad.addColorStop(0.8, bi.isMidBoss ? '#C9A227' : '#D63B2F');
      lineGrad.addColorStop(1, 'rgba(201, 162, 39, 0)');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, cy - bh * 0.5); ctx.lineTo(width, cy - bh * 0.5);
      ctx.moveTo(0, cy + bh * 0.5); ctx.lineTo(width, cy + bh * 0.5);
      ctx.stroke();

      // Animated horizontal speed streaks
      for (let k = 0; k < 6; k++) {
        const dir = k % 2 === 0 ? 1 : -1;
        const sx = ((k * 0.23 + p * 1.4 * dir + 2) % 1) * width;
        const sy = cy - bh * 0.36 + (k / 5) * bh * 0.72;
        ctx.strokeStyle = k % 2 === 0 ? 'rgba(231, 195, 90, 0.42)' : 'rgba(214, 59, 47, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx - 24, sy);
        ctx.lineTo(sx + 24, sy);
        ctx.stroke();
      }

      // Pop-in Warning Text
      ctx.translate(cx, cy);
      ctx.scale(pop, pop);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillStyle = bi.isMidBoss ? '#FFE27A' : '#FF7666';
      ctx.font = 'bold 12px "LXGW WenKai", sans-serif';
      ctx.fillText(bi.sub, 0, -16);

      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#1A1714';
      ctx.font = 'bold 22px "Yuji Syuku", serif';
      ctx.strokeText(bi.text, 0, 10);
      ctx.fillStyle = '#FFE27A';
      ctx.fillText(bi.text, 0, 10);

      ctx.restore();
    }
  }
}
