import { GENERAL_MAP } from '../data/generals.js';
import { BOSSES, MID_BOSSES } from '../data/maps.js';
import { STORY_BOSSES } from '../data/storyBosses.js';
import { t } from '../data/i18n.js';

/**
 * Draw historical Japanese Kamon (家纹) centered at (cx, cy) with radius r.
 */
function _drawKamon(ctx, kamon, cx, cy, r = 4, color = '#E7C35A') {
  if (!kamon) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(0.8, r * 0.22);

  if (kamon === 'oda') {
    // 五木瓜 (Oda Mokko): 5-lobed flower ring + center dot
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48, r * 0.36, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
    ctx.fill();
  } else if (kamon === 'takeda') {
    // 武田菱: 4 interlocking diamond lozenges
    const pts = [[0, -0.52], [0.52, 0], [0, 0.52], [-0.52, 0]];
    for (const [ox, oy] of pts) {
      const px = ox * r, py = oy * r, s = r * 0.42;
      ctx.beginPath();
      ctx.moveTo(px, py - s);
      ctx.lineTo(px + s * 1.15, py);
      ctx.lineTo(px, py + s);
      ctx.lineTo(px - s * 1.15, py);
      ctx.closePath();
      ctx.fill();
    }
  } else if (kamon === 'uesugi') {
    // 竹雀纹简化版: ring + arched bamboo leaves + bird center
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, r * 0.15, r * 0.55, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (kamon === 'sanada') {
    // 六文钱: 6 coins (2 rows x 3 cols)
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const px = (col - 1) * r * 0.65;
        const py = (row === 0 ? -0.35 : 0.35) * r;
        ctx.beginPath();
        ctx.arc(px, py, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kamon === 'date') {
    // 三引両: circle with 3 crisp horizontal bars
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
    ctx.stroke();
    for (const oy of [-0.4, 0, 0.4]) {
      ctx.fillRect(-r * 0.62, oy * r - r * 0.1, r * 1.24, r * 0.2);
    }
  } else if (kamon === 'honda') {
    // 立葵: upright hollyhock crest
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.85);
    ctx.quadraticCurveTo(r * 0.9, -r * 0.1, 0, r * 0.85);
    ctx.quadraticCurveTo(-r * 0.9, -r * 0.1, 0, -r * 0.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.7);
    ctx.lineTo(0, r * 0.7);
    ctx.stroke();
  } else if (kamon === 'toyotomi') {
    // 五七桐: 3 upright paulownia spikes + 3-lobed leaf base
    ctx.fillRect(-r * 0.12, -r * 0.85, r * 0.24, r * 0.72);
    ctx.fillRect(-r * 0.56, -r * 0.58, r * 0.2, r * 0.5);
    ctx.fillRect(r * 0.36, -r * 0.58, r * 0.2, r * 0.5);
    ctx.beginPath();
    ctx.arc(-r * 0.45, r * 0.35, r * 0.28, 0, Math.PI * 2);
    ctx.arc(0, r * 0.42, r * 0.32, 0, Math.PI * 2);
    ctx.arc(r * 0.45, r * 0.35, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else if (kamon === 'tokugawa') {
    // 三叶葵: circle with 3 symmetrical inward hollyhock leaves
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kamon === 'shimazu') {
    // 丸十文字: circle + cross inside
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillRect(-r * 0.82, -r * 0.16, r * 1.64, r * 0.32);
    ctx.fillRect(-r * 0.16, -r * 0.82, r * 0.32, r * 1.64);
  } else if (kamon === 'kato') {
    // 蛇の目: bold ring bullseye
    ctx.lineWidth = Math.max(1.2, r * 0.42);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kamon === 'ii') {
    // 橘: citrus fruit flanked by twin leaves
    ctx.beginPath();
    ctx.arc(0, -r * 0.1, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-r * 0.55, r * 0.35, r * 0.35, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.ellipse(r * 0.55, r * 0.35, r * 0.35, r * 0.16, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Draw a distinct ink-wash Ukiyo-e chibi general at (cx, cy) with scale `s`
 * Used both on the battlefield and in Codex/Detail cards.
 */
export function drawGeneralChibi(ctx, generalId, cx, cy, s = 1, opts = {}) {
  const gen = GENERAL_MAP[generalId];
  if (!gen) return;
  const [c1, c2, c3] = gen.colors;
  const v = gen.visual || {};
  const time = opts.time || 0;
  const atkP = opts.atkProgress || 0; // 0 = idle, 0..1 = active attack animation
  const atkAng = opts.atkAngle || 0;
  const bob = opts.static ? 0 : (atkP > 0 ? 0 : Math.sin(time * 4 + cx) * 1.5);
  const lunge = atkP > 0 ? Math.sin(atkP * Math.PI) * 5.5 : 0;
  const atkX = Math.cos(atkAng) * lunge;
  const atkY = Math.sin(atkAng) * lunge * 0.6;
  const bulk = (v.bulk || 1) * (gen.isMain ? 1.04 : 0.85);

  ctx.save();
  ctx.translate(cx + atkX, cy + bob + atkY);
  ctx.scale(s * bulk, s * (gen.isMain ? 1.04 : 0.85));

  // Silhouette mode (for Codex unseen)
  const sil = !!opts.silhouette;
  const ink = '#1E1A16';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Subtle Sumi-e ink-wash aura behind active battlefield generals
  if (!opts.static && !sil) {
    const grad = ctx.createRadialGradient(0, -4, 3, 0, -4, 22);
    grad.addColorStop(0, 'rgba(244, 236, 216, 0.42)');
    grad.addColorStop(0.65, 'rgba(26, 23, 20, 0.14)');
    grad.addColorStop(1, 'rgba(26, 23, 20, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -4, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Faction medallion halo in portrait/UI card mode (Gold double ring for 将军, muted single ring for 偏将)
  if (opts.static && !sil) {
    ctx.save();
    if (gen.isMain) {
      ctx.fillStyle = gen.faction === 'sg' ? 'rgba(47, 111, 94, 0.22)' : 'rgba(31, 42, 68, 0.22)';
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, -4, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = gen.faction === 'sg' ? '#2F6F5E' : '#1F2A44';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, -4, 19, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(140, 130, 121, 0.14)';
      ctx.strokeStyle = 'rgba(74, 67, 60, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, -4, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Soft ink ellipse shadow
  if (!opts.noShadow) {
    ctx.fillStyle = 'rgba(26, 23, 20, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 14, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Three Kingdoms (魏/蜀/吴) back war banners + Sengoku commander sashimono
  if (gen.faction === 'sg' && gen.kingdom && !sil) {
    const SG_KINGDOM_BANNER = {
      shu: { char: '蜀', bg: '#2B6B4F', trim: '#E7C35A', text: '#FFF4D2' },
      wu: { char: '吴', bg: '#B3262A', trim: '#E7C35A', text: '#FFF4D2' },
      wei: { char: '魏', bg: '#24406E', trim: '#E7C35A', text: '#FFF4D2' },
    };
    const kb = SG_KINGDOM_BANNER[gen.kingdom];
    if (kb) {
      ctx.save();
      if (gen.isMain) {
        // Pole & gold spearhead finial
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-14, -30);
        ctx.lineTo(-14, 7);
        ctx.stroke();

        ctx.fillStyle = kb.trim;
        ctx.beginPath();
        ctx.moveTo(-14, -33);
        ctx.lineTo(-16, -29);
        ctx.lineTo(-12, -29);
        ctx.closePath();
        ctx.fill();

        // Red tassel under finial
        ctx.strokeStyle = '#B3262A';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-14, -29);
        ctx.lineTo(-16.5, -25);
        ctx.stroke();

        // Swallowtail grand general war banner
        ctx.fillStyle = kb.bg;
        ctx.strokeStyle = kb.trim;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-14, -28.5);
        ctx.lineTo(-1.5, -27);
        ctx.lineTo(-4, -19.5);
        ctx.lineTo(-1.5, -12);
        ctx.lineTo(-14, -10.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = kb.text;
        ctx.font = 'bold 8.5px "Yuji Syuku", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(kb.char, -8.5, -19.5);
      } else {
        // Compact junior kingdom pennant (distinct hierarchy from main generals)
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-13, -23);
        ctx.lineTo(-13, 5);
        ctx.stroke();

        ctx.fillStyle = kb.bg;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-13, -22.5);
        ctx.lineTo(-3, -20.5);
        ctx.lineTo(-4.5, -16);
        ctx.lineTo(-3, -11.5);
        ctx.lineTo(-13, -9.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = kb.text;
        ctx.font = 'bold 7px "Yuji Syuku", serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(kb.char, -8.5, -16);
      }
      ctx.restore();
    }
  } else if (gen.isMain && !sil) {
    // Sengoku (SK) commander back-banner & sashimono
    if (v.bannerText) {
      ctx.fillStyle = '#E8E6E0';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.fillRect(-16, -26, 10, 20);
      ctx.strokeRect(-16, -26, 10, 20);
      ctx.fillStyle = ink;
      ctx.font = 'bold 7.5px "Yuji Syuku", serif';
      ctx.textAlign = 'center';
      ctx.fillText(v.bannerText, -11, -14);
    } else if (v.hat === 'suji_kabuto') {
      // Yoshihiro crossed Shimazu banners
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.fillStyle = '#E9E6DC';
      ctx.beginPath();
      ctx.moveTo(-14, -22); ctx.lineTo(-4, -2); ctx.lineTo(-10, 0); ctx.lineTo(-18, -18); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else {
      // Standard commander pennant / sashimono with Kamon crest
      ctx.fillStyle = '#1F2A44';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.fillRect(-17, -26, 9, 15);
      ctx.strokeRect(-17, -26, 9, 15);
      ctx.beginPath();
      ctx.moveTo(-14, -26); ctx.lineTo(-14, 6);
      ctx.stroke();
      if (v.kamon) {
        _drawKamon(ctx, v.kamon, -12.5, -18.5, 3.3, '#E7C35A');
      }
    }
  }

  // Cloak / High Collar behind
  if (v.cloak && !sil) {
    ctx.fillStyle = c2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-11, -3);
    ctx.lineTo(-17, 13);
    ctx.lineTo(12, 13);
    ctx.lineTo(9, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  if (v.highCollar && !sil) {
    // Nobunaga soaring crimson-lined high collar
    ctx.fillStyle = '#B3262A';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -2);
    ctx.lineTo(-15, -14);
    ctx.lineTo(-6, -7);
    ctx.lineTo(6, -7);
    ctx.lineTo(15, -14);
    ctx.lineTo(12, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Junior back props (straw hat on back, rice bag)
  if (v.hat === 'back_hat' && !sil) {
    ctx.fillStyle = '#C9A36A';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-8, 2, 7, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }
  if (v.bag && !sil) {
    ctx.fillStyle = '#D8C7A0';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(-11, 5, 4.5, 6, 0.2, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  // Body (将军 has wider armored torso & golden pauldrons; 偏将 has slimmer tunic)
  ctx.fillStyle = sil ? ink : c1;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.2;
  const topW = gen.isMain ? 11 : 8.5;
  const botW = gen.isMain ? 13 : 10.5;
  ctx.beginPath();
  ctx.moveTo(-topW, -2);
  ctx.lineTo(topW, -2);
  ctx.lineTo(botW, 12);
  ctx.lineTo(-botW, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (gen.isMain && !sil) {
    // Ornate gilded shoulder pauldrons & chest medallion for 将军
    ctx.fillStyle = c2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(-10, 0, 5, 3.5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(10, 0, 5, 3.5, 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    if (gen.faction === 'sk' && v.kamon) {
      _drawKamon(ctx, v.kamon, 0, 2, 4.3, '#E7C35A');
    } else {
      ctx.fillStyle = '#E7C35A';
      ctx.beginPath();
      ctx.arc(0, 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (!sil && gen.faction === 'sk' && v.kamon) {
    // Junior SK generals also wear their clan Kamon on chest/tunic
    _drawKamon(ctx, v.kamon, 0, 3, 3.5, '#E7C35A');
  }

  // Sash / Trim
  if (!sil) {
    ctx.fillStyle = c2;
    ctx.fillRect(-topW, 5, topW * 2, 3.5);
  }
  if (v.beads && !sil) {
    // Tadakatsu golden prayer beads
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 2, 7, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  if (v.gourd && !sil) {
    // Zhang Bao wine gourd
    ctx.fillStyle = '#C9A227';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-8, 7, 3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }
  if (v.book && !sil) {
    // Zhuge Zhan scroll book
    ctx.fillStyle = '#EFE4CC';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.fillRect(-9, 1, 6, 8);
    ctx.strokeRect(-9, 1, 6, 8);
  }

  // Head
  const skinColor = v.redFace ? '#B5372B' : '#EFD8B8';
  ctx.fillStyle = sil ? ink : skinColor;
  ctx.beginPath();
  ctx.arc(0, -10, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face details (ink eyes, eyebrows, beard, eyepatch)
  if (!sil) {
    // Cheek blush
    ctx.fillStyle = 'rgba(233, 164, 140, 0.5)';
    ctx.fillRect(-6, -8, 3, 2);
    ctx.fillRect(3, -8, 3, 2);

    // Eyes (slender ink stroke + dot)
    ctx.fillStyle = ink;
    ctx.fillRect(-5, -11, 3, 1.8);
    if (v.eyepatch) {
      ctx.fillRect(1.5, -12, 5, 3.5);
      ctx.beginPath();
      ctx.moveTo(-8, -14);
      ctx.lineTo(8, -9);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      ctx.fillRect(2, -11, 3, 1.8);
    }

    // Beard
    if (v.beard === 'long') {
      ctx.fillStyle = '#1A1714';
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.lineTo(3, -4);
      ctx.lineTo(0, 9);
      ctx.closePath();
      ctx.fill();
    } else if (v.beard === 'white_long') {
      ctx.fillStyle = '#F3F0E6';
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.lineTo(3, -4);
      ctx.lineTo(0, 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else if (v.beard === 'wild') {
      ctx.fillStyle = '#1A1714';
      ctx.beginPath();
      ctx.arc(0, -4, 7, 0, Math.PI);
      ctx.fill();
    } else if (v.beard === 'full' || v.beard === 'short' || v.beard === 'white_short') {
      ctx.fillStyle = v.beard === 'white_short' ? '#F3F0E6' : '#2B2622';
      ctx.fillRect(-3.5, -4, 7, 3);
    }
  }

  // Headgear (crucial for 64px silhouette recognition!)
  _drawHeadgear(ctx, v.hat, sil ? ink : c1, sil ? ink : c2, sil ? ink : c3, ink, sil);

  // Weapon (animated during attacks)
  _drawWeapon(ctx, v.weapon, sil ? ink : c2, sil ? ink : c3, ink, sil, opts.famed, atkP, atkAng);

  ctx.restore();
}

function _drawHeadgear(ctx, hat, c1, c2, c3, ink, sil) {
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  switch (hat) {
    case 'chasen':
      // Oda Nobunaga: iconic spiky chasen topknot + Demon King mustache
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(0, -16, 9, Math.PI, 0);
      ctx.fill();
      // Spiky chasen hair tuft
      ctx.beginPath();
      ctx.moveTo(-3, -21);
      ctx.lineTo(0, -30);
      ctx.lineTo(3, -21);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = sil ? ink : '#C9A227';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, -22);
      ctx.lineTo(4, -22);
      ctx.stroke();
      if (!sil) {
        // Sharp Demon King mustache
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-5, -5);
        ctx.lineTo(-1, -6);
        ctx.lineTo(1, -6);
        ctx.lineTo(5, -5);
        ctx.stroke();
      }
      break;
    case 'small_helm':
      // Nobutada: compact ashigaru conical cap with crimson rim (distinct from Nobunaga)
      ctx.fillStyle = sil ? ink : '#3A3230';
      ctx.beginPath();
      ctx.moveTo(-11, -14);
      ctx.quadraticCurveTo(0, -23, 11, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#C44A3A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, -14);
      ctx.lineTo(10, -14);
      ctx.stroke();
      break;
    case 'iron_helm':
      // Huang Zhong: round iron helmet with brown plume
      ctx.fillStyle = sil ? ink : '#6E6A63';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#8A5A2A';
      ctx.fillRect(-2, -26, 4, 5);
      ctx.strokeRect(-2, -26, 4, 5);
      break;
    case 'red_kabuto':
      // Masakage: bright crimson bowl helmet with gold horn stud
      ctx.fillStyle = sil ? ink : '#C43A30';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#E7C35A';
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(-3, -18); ctx.lineTo(3, -18); ctx.closePath();
      ctx.fill();
      break;
    case 'black_kabuto':
      // Nobuyuki: black kabuto with Sanada gold coin crest
      ctx.fillStyle = sil ? ink : '#2E2E2E';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#C9A227';
      ctx.beginPath();
      ctx.arc(0, -19, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'suji_kabuto':
      // Yoshihiro: ridged iron suji-kabuto with silver brow plate
      ctx.fillStyle = sil ? ink : '#262626';
      ctx.beginPath();
      ctx.arc(0, -14, 10, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#E9E6DC';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, -15); ctx.lineTo(0, -23); ctx.lineTo(6, -15);
      ctx.stroke();
      break;
    case 'bald_white':
      // Huang Gai: gleaming bald pate with white side-tufts
      if (!sil) {
        ctx.fillStyle = '#F3F0E6';
        ctx.beginPath();
        ctx.arc(-9, -11, 2.5, 0, Math.PI * 2);
        ctx.arc(9, -11, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-3, -15, 2.5, Math.PI, Math.PI * 1.5);
        ctx.stroke();
      }
      break;
    case 'back_hat':
      // Deng Ai: cloth headband in front (straw hat slung behind)
      ctx.fillStyle = sil ? ink : '#5A5070';
      ctx.fillRect(-9, -16, 18, 3);
      ctx.strokeRect(-9, -16, 18, 3);
      break;
    case 'crown':
    case 'gold_crown':
      ctx.fillStyle = sil ? ink : '#C9A227';
      ctx.fillRect(-6, -22, 12, 5);
      ctx.strokeRect(-6, -22, 12, 5);
      ctx.fillStyle = sil ? ink : '#E7C35A';
      ctx.fillRect(-2, -25, 4, 3);
      break;
    case 'turban_ribbon':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : c1;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-9, -15); ctx.lineTo(-17, -7);
      ctx.moveTo(-8, -13); ctx.lineTo(-15, -4);
      ctx.stroke();
      break;
    case 'turban':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'headband':
    case 'white_band':
      ctx.fillStyle = sil ? ink : (hat === 'white_band' ? '#F1EEE4' : '#B3262A');
      ctx.fillRect(-9, -17, 18, 3.5);
      ctx.strokeRect(-9, -17, 18, 3.5);
      break;
    case 'white_plume':
      ctx.fillStyle = sil ? ink : '#E9E6DC';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -23);
      ctx.quadraticCurveTo(-13, -28, -16, -15);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = sil ? ink : '#F4F1E8';
      ctx.stroke();
      break;
    case 'small_plume':
      ctx.fillStyle = sil ? ink : '#E4E2D8';
      ctx.beginPath();
      ctx.arc(0, -14, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#5A86B4';
      ctx.fillRect(-1.5, -26, 3, 5);
      break;
    case 'lunjin':
      ctx.fillStyle = sil ? ink : '#2E4C7A';
      ctx.fillRect(-7, -24, 14, 8);
      ctx.strokeRect(-7, -24, 14, 8);
      break;
    case 'small_lunjin':
      ctx.fillStyle = sil ? ink : '#4A6A9A';
      ctx.fillRect(-5, -21, 10, 5);
      ctx.strokeRect(-5, -21, 10, 5);
      break;
    case 'tall_crown':
      ctx.fillStyle = sil ? ink : '#3A3550';
      ctx.fillRect(-5, -25, 10, 9);
      ctx.strokeRect(-5, -25, 10, 9);
      break;
    case 'lion_helm':
      ctx.fillStyle = sil ? ink : '#DFE4EA';
      ctx.beginPath();
      ctx.arc(0, -15, 10, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#B3262A';
      ctx.fillRect(-5, -24, 10, 5);
      break;
    case 'small_lion':
      ctx.fillStyle = sil ? ink : '#D4DAE0';
      ctx.beginPath();
      ctx.arc(0, -15, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
    case 'white_fur_helm':
      ctx.fillStyle = sil ? ink : '#F3F0E6';
      ctx.beginPath();
      ctx.arc(0, -18, 11.5, Math.PI * 0.9, Math.PI * 0.1);
      ctx.fill();
      ctx.stroke();
      break;
    case 'monk_cowl':
      ctx.fillStyle = sil ? ink : '#E8E6E0';
      ctx.beginPath();
      ctx.arc(0, -11, 11, Math.PI * 0.85, Math.PI * 0.15);
      ctx.fill();
      ctx.stroke();
      break;
    case 'cowl':
      ctx.fillStyle = sil ? ink : '#3A5A8A';
      ctx.beginPath();
      ctx.arc(0, -13, 9.5, Math.PI * 0.9, Math.PI * 0.1);
      ctx.fill();
      ctx.stroke();
      break;
    case 'crescent_moon':
      ctx.fillStyle = sil ? ink : '#1C2A44';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#E7C35A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -23, 9, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
      break;
    case 'deer_horn_red':
    case 'giant_deer_horn':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#C9A227';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-4, -20); ctx.lineTo(-11, -31);
      ctx.moveTo(4, -20); ctx.lineTo(11, -31);
      ctx.stroke();
      break;
    case 'small_deer_horn':
    case 'gold_tall_horn':
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = sil ? ink : '#D8B44A';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-3, -20); ctx.lineTo(-7, -27);
      ctx.moveTo(3, -20); ctx.lineTo(7, -27);
      ctx.stroke();
      break;
    case 'sunburst_helm':
      ctx.fillStyle = sil ? ink : '#C9A227';
      for (let a = -3; a <= 3; a++) {
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(a * 4, -28);
        ctx.stroke();
      }
      break;
    case 'aoi_helm':
      ctx.fillStyle = sil ? ink : '#6A4A2A';
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sil ? ink : '#D8B04A';
      ctx.beginPath();
      ctx.arc(0, -22, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'tall_eboshi':
      ctx.fillStyle = sil ? ink : '#1E1E1E';
      ctx.beginPath();
      ctx.moveTo(-6, -15);
      ctx.lineTo(0, -31);
      ctx.lineTo(6, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'straw_hat':
      ctx.fillStyle = sil ? ink : '#C9A36A';
      ctx.beginPath();
      ctx.moveTo(-14, -15);
      ctx.lineTo(0, -23);
      ctx.lineTo(14, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    default:
      ctx.fillStyle = sil ? ink : c1;
      ctx.beginPath();
      ctx.arc(0, -14, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      break;
  }
  ctx.restore();
}

function _drawWeapon(ctx, w, c2, c3, ink, sil, famed, atkP = 0, atkAng = 0) {
  ctx.save();
  ctx.strokeStyle = famed ? '#7A3AA0' : ink;
  ctx.lineWidth = famed ? 2.6 : 2;

  const isThrust = w?.includes('spear') || w === 'tonbogiri';
  const isBow = w?.includes('bow') || w === 'yumi' || w === 'bow_shield';
  const isGun = w?.includes('matchlock') || w?.includes('cannon') || w === 'twin_pistols';
  const isFan = w?.includes('fan');
  const isQin = w === 'guqin';

  if (atkP > 0 && !sil) {
    if (isThrust) {
      const thrust = atkP < 0.25 ? (-4 * (atkP / 0.25)) : (Math.sin(((atkP - 0.25) / 0.75) * Math.PI) * 13);
      ctx.translate(Math.cos(atkAng) * thrust, Math.sin(atkAng) * thrust * 0.7);
      ctx.rotate(atkAng * 0.35 + (atkP < 0.25 ? -0.2 : 0.45));
    } else if (isBow) {
      const pull = atkP < 0.6 ? (atkP / 0.6) : Math.max(0, 1 - (atkP - 0.6) / 0.4);
      ctx.rotate(atkAng * 0.25);
      // Draw pulled bowstring & arrow
      ctx.save();
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(10, -13);
      ctx.lineTo(10 - pull * 8, -2);
      ctx.lineTo(10, 9);
      ctx.stroke();
      ctx.strokeStyle = '#B3262A';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(10 - pull * 8, -2);
      ctx.lineTo(24 - pull * 4, -2);
      ctx.stroke();
      ctx.restore();
    } else if (isGun) {
      const kick = atkP < 0.25 ? (atkP / 0.25) : Math.max(0, 1 - (atkP - 0.25) / 0.75);
      ctx.translate(-Math.cos(atkAng) * kick * 4, -Math.sin(atkAng) * kick * 2);
      if (atkP < 0.4) {
        ctx.fillStyle = `rgba(232, 116, 42, ${0.9 * (1 - atkP / 0.4)})`;
        ctx.beginPath();
        ctx.arc(21, -3, 5 * (1 - atkP), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isFan) {
      const sweep = Math.sin(atkP * Math.PI) * 0.9;
      ctx.rotate(sweep);
    } else if (isQin) {
      const strum = Math.sin(atkP * Math.PI * 6) * 2.5;
      ctx.translate(0, strum);
    } else {
      // Blade / Katana / Guandao slash
      const swing = atkP < 0.25 ? (-0.7 * (atkP / 0.25)) : (-0.7 + 1.85 * ((atkP - 0.25) / 0.75));
      ctx.translate(4, -2);
      ctx.rotate(swing);
      if (atkP > 0.28 && atkP < 0.85) {
        ctx.save();
        ctx.strokeStyle = famed ? 'rgba(176, 122, 216, 0.85)' : 'rgba(244, 241, 232, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(4, -4, 18, -0.7, 0.7);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  if (w === 'guandao') {
    ctx.beginPath();
    ctx.moveTo(11, 13);
    ctx.lineTo(14, -21);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : (famed ? '#7FD1B0' : '#DFE4EA');
    ctx.beginPath();
    ctx.moveTo(14, -21);
    ctx.quadraticCurveTo(23, -24, 17, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (w === 'small_guandao') {
    ctx.beginPath();
    ctx.moveTo(10, 10);
    ctx.lineTo(12, -13);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : '#D8E0DC';
    ctx.beginPath();
    ctx.moveTo(12, -13);
    ctx.quadraticCurveTo(18, -15, 14, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (isThrust) {
    ctx.beginPath();
    ctx.moveTo(10, 14);
    ctx.lineTo(12, -23);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : '#DFE4EA';
    ctx.beginPath();
    ctx.moveTo(10, -20);
    ctx.lineTo(12, -28);
    ctx.lineTo(14, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (w === 'katakama_spear') {
      ctx.beginPath();
      ctx.moveTo(12, -19);
      ctx.lineTo(18, -17);
      ctx.stroke();
    }
  } else if (isBow) {
    ctx.strokeStyle = sil ? ink : '#8A5A2A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(10, -2, 12, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    if (w === 'bow_shield' && !sil) {
      ctx.fillStyle = '#D8B04A';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-8, 4, 6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
  } else if (isFan) {
    ctx.fillStyle = sil ? ink : c2;
    ctx.beginPath();
    ctx.moveTo(8, 2);
    ctx.arc(13, -4, 7, 0, Math.PI * 1.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (isQin) {
    ctx.fillStyle = sil ? ink : '#6A3A1A';
    ctx.fillRect(-10, -1, 20, 5);
    ctx.strokeRect(-10, -1, 20, 5);
  } else if (w === 'matchlock') {
    // Nobunaga: sleek long gold-inlaid matchlock musket
    ctx.fillStyle = sil ? ink : '#2B2622';
    ctx.fillRect(5, -5, 19, 3.5);
    ctx.strokeRect(5, -5, 19, 3.5);
    if (!sil) {
      ctx.fillStyle = '#C9A227';
      ctx.fillRect(7, -5, 4, 3.5);
    }
  } else if (w === 'hand_cannon') {
    // Nobutada: short stubby flared brass blunderbuss
    ctx.fillStyle = sil ? ink : '#5A4A3A';
    ctx.beginPath();
    ctx.moveTo(6, -5);
    ctx.lineTo(15, -7);
    ctx.lineTo(15, 0);
    ctx.lineTo(6, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (w === 'heavy_cannon') {
    // Yoshihiro: thick-barreled beast cannon
    ctx.fillStyle = sil ? ink : '#1E1E1E';
    ctx.fillRect(4, -7, 17, 6);
    ctx.strokeRect(4, -7, 17, 6);
  } else if (w === 'twin_pistols') {
    // Masamune: crossed dual pistols
    ctx.fillStyle = sil ? ink : '#1C2A44';
    ctx.fillRect(7, -7, 11, 3);
    ctx.fillRect(-15, -4, 10, 3);
    ctx.strokeRect(7, -7, 11, 3);
    ctx.strokeRect(-15, -4, 10, 3);
  } else if (w === 'dual_swords') {
    // Liu Bei: symmetrical dual swords
    ctx.beginPath();
    ctx.moveTo(9, 6); ctx.lineTo(16, -13);
    ctx.moveTo(-9, 6); ctx.lineTo(-16, -13);
    ctx.stroke();
  } else if (w === 'twin_daggers') {
    // Ma Dai: short twin daggers
    ctx.beginPath();
    ctx.moveTo(8, 5); ctx.lineTo(13, -4);
    ctx.moveTo(-8, 5); ctx.lineTo(-13, -4);
    ctx.stroke();
  } else if (w === 'iron_whip') {
    // Huang Gai: segmented bronze war whip
    ctx.strokeStyle = sil ? ink : '#9A6A3A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(9, 6); ctx.lineTo(16, -11);
    ctx.stroke();
  } else if (w === 'gunbai_katana' || w === 'gold_fan_katana') {
    // Shingen / Hideyoshi: war fan + katana
    ctx.beginPath();
    ctx.moveTo(9, 6); ctx.lineTo(17, -14);
    ctx.stroke();
    ctx.fillStyle = sil ? ink : (w === 'gold_fan_katana' ? '#E7C35A' : '#2B2622');
    ctx.beginPath();
    ctx.arc(-9, 1, 5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else {
    // Katana / ring_blade
    ctx.beginPath();
    ctx.moveTo(9, 6);
    ctx.lineTo(17, -14);
    ctx.stroke();
  }
  ctx.restore();
}

export function renderUnitsAndEnemies(ctx, engine, layout) {
  const { cellSize, offsetX, offsetY } = layout;
  const time = engine.battleTime;

  // 1. Enemies (sorted by Y for proper overlap)
  const sortedEnemies = [...engine.enemies].sort((a, b) => a.y - b.y);
  for (const e of sortedEnemies) {
    const px = offsetX + e.x * cellSize;
    const py = offsetY + e.y * cellSize;
    _drawEnemy(ctx, e, px, py, cellSize, engine.map.enemyColor, time, engine.map.faction, engine.metaSave?.language || 'zh');
  }

  // 2. Formed Generals standing above their tile frame
  for (const f of engine.formedGenerals) {
    const cx = f.cells.reduce((s, p) => s + p[0] + 0.5, 0) / f.cells.length;
    const minR = Math.min(...f.cells.map(p => p[1]));
    const px = offsetX + cx * cellSize;
    const py = offsetY + minR * cellSize + 6;
    const st = engine.unitStates[f.key];
    const atkProgress = (st && st.atkAnimTimer > 0 && st.atkAnimDur > 0)
      ? (1 - st.atkAnimTimer / st.atkAnimDur)
      : 0;
    drawGeneralChibi(ctx, f.generalId, px, py, cellSize / 52 * 0.95, {
      time,
      atkProgress,
      atkAngle: st?.atkAngle || 0,
      famed: f.hasFamed,
    });
  }
}

function _drawBossSprite(ctx, bossId, isMidBoss, scale, bodyCol, hitFlash, bossForm = 1, hasShield = false, time = 0) {
  const ink = '#1E1A16';
  const skin = hitFlash ? '#FFFFFF' : (bossId === 'yoshimoto' ? '#F7EFE0' : '#E8C9A0');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;

  // Sumi-e ink-wash aura behind every Boss / Mid-Boss
  if (!hitFlash) {
    const auraR = (isMidBoss ? 19 : 23) * scale;
    const grad = ctx.createRadialGradient(0, -4 * scale, 2, 0, -4 * scale, auraR);
    grad.addColorStop(0, isMidBoss ? 'rgba(201, 162, 39, 0.25)' : 'rgba(179, 38, 42, 0.30)');
    grad.addColorStop(0.65, 'rgba(26, 23, 20, 0.22)');
    grad.addColorStop(1, 'rgba(26, 23, 20, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -4 * scale, auraR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Demon/form aura for Lu Bu form 4 or water shield glow for Cai Mao
  if (bossId === 'lubu' && bossForm >= 4 && !hitFlash) {
    ctx.fillStyle = 'rgba(214, 59, 47, 0.28)';
    ctx.beginPath();
    ctx.arc(0, -4 * scale, 18 * scale, 0, Math.PI * 2);
    ctx.fill();
  } else if (bossId === 'caimao' && hasShield && !hitFlash) {
    ctx.strokeStyle = 'rgba(142, 197, 232, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -4 * scale, 16 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
  }

  // Mount / Palanquin / Back Banners behind body
  if (bossId === 'yoshimoto' && hasShield) {
    // Lacquered Imagawa palanquin (乘轿)
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#4B3522';
    ctx.fillRect(-18 * scale, 1 * scale, 36 * scale, 5 * scale);
    ctx.strokeRect(-18 * scale, 1 * scale, 36 * scale, 5 * scale);
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#6A7F3A';
    ctx.fillRect(-13 * scale, -4 * scale, 26 * scale, 13 * scale);
    ctx.strokeRect(-13 * scale, -4 * scale, 26 * scale, 13 * scale);
  } else if ((bossId === 'lubu' && bossForm >= 2) || bossId === 'katsuyori') {
    // Red Hare / Takeda charger warhorse
    ctx.fillStyle = hitFlash ? '#FFFFFF' : (bossId === 'lubu' ? '#B3262A' : '#3A2316');
    ctx.beginPath();
    ctx.ellipse(0, 5 * scale, 15 * scale, 7.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#C9A227';
    ctx.fillRect(-10 * scale, 2 * scale, 20 * scale, 3 * scale);
  }

  if (bossId === 'mitsunari') {
    // Tall white Ishida back banner with "大"
    ctx.fillStyle = '#F7EFE0';
    ctx.fillRect(-17 * scale, -30 * scale, 10 * scale, 20 * scale);
    ctx.strokeRect(-17 * scale, -30 * scale, 10 * scale, 20 * scale);
    ctx.fillStyle = ink;
    ctx.font = `bold ${Math.round(8 * scale)}px "Yuji Syuku", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('大', -12 * scale, -20 * scale);
  } else if (bossId === 'yuanshao') {
    // Crimson imperial Yuan cloak
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#9E1F23';
    ctx.beginPath();
    ctx.moveTo(-12 * scale, -4 * scale);
    ctx.lineTo(-16 * scale, 12 * scale);
    ctx.lineTo(16 * scale, 12 * scale);
    ctx.lineTo(12 * scale, -4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'caocao') {
    // Dark Wei warlord cape
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#1E2D4D';
    ctx.beginPath();
    ctx.moveTo(-12 * scale, -4 * scale);
    ctx.lineTo(-16 * scale, 12 * scale);
    ctx.lineTo(16 * scale, 12 * scale);
    ctx.lineTo(12 * scale, -4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Armored / Robed Torso
  ctx.fillStyle = bodyCol;
  ctx.beginPath();
  ctx.moveTo(-10 * scale, -4 * scale);
  ctx.lineTo(10 * scale, -4 * scale);
  ctx.lineTo(12.5 * scale, 10 * scale);
  ctx.lineTo(-12.5 * scale, 10 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Armor / Robe trim
  if (!hitFlash) {
    if (bossId === 'katsuyori' || bossId === 'baba') {
      ctx.fillStyle = '#B02A2A';
      ctx.fillRect(-9 * scale, -3 * scale, 18 * scale, 11 * scale);
      _drawKamon(ctx, 'takeda', 0, 3 * scale, 4.2 * scale, '#E7C35A');
    } else if (bossId === 'yoshimoto' || bossId === 'asahina') {
      _drawKamon(ctx, 'date', 0, 3 * scale, 3.8 * scale, '#E7C35A'); // Imagawa Akatori / bar trim motif
    } else if (bossId === 'gaoshun' || bossId === 'zhanghe') {
      // Heavy iron plate bands
      ctx.fillStyle = '#4A433C';
      ctx.fillRect(-9 * scale, 0, 18 * scale, 3 * scale);
      ctx.fillRect(-9 * scale, 5 * scale, 18 * scale, 3 * scale);
    } else if (bossId === 'zhangjiao' || bossId === 'zhangbao_boss') {
      // Taoist yellow-gold sash
      ctx.fillStyle = '#E7C35A';
      ctx.fillRect(-10 * scale, 3 * scale, 20 * scale, 3 * scale);
    } else {
      ctx.fillStyle = '#C9A227';
      ctx.fillRect(-8 * scale, 3 * scale, 16 * scale, 2.5 * scale);
    }
  }

  // Head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(0, -12 * scale, 7.2 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face features (eyes / beard)
  if (!hitFlash) {
    ctx.fillStyle = (bossId === 'lubu' && bossForm >= 4) ? '#FF3B30' : ink;
    ctx.beginPath();
    ctx.arc(-2.4 * scale, -12 * scale, 1.2 * scale, 0, Math.PI * 2);
    ctx.arc(2.4 * scale, -12 * scale, 1.2 * scale, 0, Math.PI * 2);
    ctx.fill();
    if (bossId === 'zhangjiao' || bossId === 'caocao' || bossId === 'yuanshao') {
      ctx.fillStyle = bossId === 'zhangjiao' ? '#F4F1E8' : '#26201B';
      ctx.beginPath();
      ctx.moveTo(-2.5 * scale, -8.5 * scale);
      ctx.lineTo(0, -2.5 * scale);
      ctx.lineTo(2.5 * scale, -8.5 * scale);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Distinctive Headgear / Crowns / Helmets
  if (bossId === 'lubu') {
    // Golden circlet + soaring twin pheasant feathers
    ctx.fillStyle = '#C9A227';
    ctx.fillRect(-7 * scale, -19 * scale, 14 * scale, 4 * scale);
    ctx.strokeRect(-7 * scale, -19 * scale, 14 * scale, 4 * scale);
    ctx.strokeStyle = bossForm >= 4 ? '#FF453A' : '#E7C35A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-2 * scale, -19 * scale);
    ctx.quadraticCurveTo(-10 * scale, -29 * scale, -15 * scale, -35 * scale);
    ctx.moveTo(2 * scale, -19 * scale);
    ctx.quadraticCurveTo(10 * scale, -29 * scale, 15 * scale, -35 * scale);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
  } else if (bossId === 'zhangjiao') {
    // Yellow Taoist lotus crown
    ctx.fillStyle = '#E7C35A';
    ctx.beginPath();
    ctx.moveTo(-7 * scale, -17 * scale);
    ctx.lineTo(-4 * scale, -26 * scale);
    ctx.lineTo(0, -22 * scale);
    ctx.lineTo(4 * scale, -26 * scale);
    ctx.lineTo(7 * scale, -17 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'zhangbao_boss') {
    // Yellow Turban knotted cloth crown
    ctx.fillStyle = '#D9B13A';
    ctx.fillRect(-8 * scale, -20 * scale, 16 * scale, 5 * scale);
    ctx.strokeRect(-8 * scale, -20 * scale, 16 * scale, 5 * scale);
    ctx.beginPath();
    ctx.moveTo(6 * scale, -18 * scale);
    ctx.lineTo(12 * scale, -13 * scale);
    ctx.stroke();
  } else if (bossId === 'yuanshao') {
    // Imperial flat-board Mian crown with dangling gold tassels
    ctx.fillStyle = '#C9A227';
    ctx.fillRect(-10 * scale, -23 * scale, 20 * scale, 4.5 * scale);
    ctx.strokeRect(-10 * scale, -23 * scale, 20 * scale, 4.5 * scale);
    ctx.fillStyle = '#E7C35A';
    ctx.fillRect(-6 * scale, -19 * scale, 2, 4);
    ctx.fillRect(0, -19 * scale, 2, 4);
    ctx.fillRect(4 * scale, -19 * scale, 2, 4);
  } else if (bossId === 'caocao') {
    // Winged dark Wei chancellor crown
    ctx.fillStyle = '#1E2D4D';
    ctx.fillRect(-7 * scale, -22 * scale, 14 * scale, 6 * scale);
    ctx.strokeRect(-7 * scale, -22 * scale, 14 * scale, 6 * scale);
    ctx.fillStyle = '#E7C35A';
    ctx.fillRect(-12 * scale, -19 * scale, 24 * scale, 2.5 * scale);
  } else if (bossId === 'yoshimoto') {
    // Tall lacquered black Eboshi noble hat
    ctx.fillStyle = '#1A1714';
    ctx.beginPath();
    ctx.moveTo(-6 * scale, -17 * scale);
    ctx.lineTo(-4 * scale, -30 * scale);
    ctx.lineTo(5 * scale, -28 * scale);
    ctx.lineTo(6 * scale, -17 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'otani') {
    // Otani Yoshitsugu iconic white linen head-wrap (白頭巾)
    ctx.fillStyle = '#F7EFE0';
    ctx.beginPath();
    ctx.arc(0, -13 * scale, 8 * scale, Math.PI * 0.9, Math.PI * 2.1);
    ctx.lineTo(8 * scale, -8 * scale);
    ctx.lineTo(-8 * scale, -8 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (bossId === 'katsuyori' || bossId === 'baba') {
    // Demon-horned Takeda Suwa kabuto
    ctx.fillStyle = '#8A1F1F';
    ctx.beginPath();
    ctx.arc(0, -15 * scale, 8 * scale, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#E7C35A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-4 * scale, -19 * scale); ctx.lineTo(-10 * scale, -27 * scale);
    ctx.moveTo(4 * scale, -19 * scale); ctx.lineTo(10 * scale, -27 * scale);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
  } else if (bossId === 'mitsunari') {
    // Silver crescent / fan crest kabuto
    ctx.fillStyle = '#2A2A2A';
    ctx.beginPath();
    ctx.arc(0, -15 * scale, 8 * scale, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E7E7E7';
    ctx.fillRect(-2 * scale, -26 * scale, 4 * scale, 8 * scale);
  } else {
    // Iron warlord helmet (Zhang He / Cai Mao / Asahina / Gao Shun)
    ctx.fillStyle = bossId === 'caimao' ? '#24406E' : '#4A433C';
    ctx.beginPath();
    ctx.arc(0, -15 * scale, 7.8 * scale, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = bossId === 'gaoshun' ? '#B3262A' : '#E7C35A';
    ctx.fillRect(-3 * scale, -25 * scale, 6 * scale, 5 * scale);
    ctx.strokeRect(-3 * scale, -25 * scale, 6 * scale, 5 * scale);
  }

  // Distinctive Boss Weapon / Props
  if (bossId === 'lubu') {
    // Sky Piercer Halberd (方天画戟)
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(13 * scale, 10 * scale);
    ctx.lineTo(15 * scale, -24 * scale);
    ctx.stroke();
    ctx.fillStyle = '#DFE4EA';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(15 * scale, -29 * scale);
    ctx.lineTo(18 * scale, -20 * scale);
    ctx.lineTo(12 * scale, -20 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(15 * scale, -18 * scale, 5 * scale, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();
  } else if (bossId === 'zhangjiao') {
    // 9-section Taoist staff + crackling lightning orb
    ctx.strokeStyle = '#6A3A1A';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(12 * scale, 10 * scale);
    ctx.lineTo(12 * scale, -20 * scale);
    ctx.stroke();
    ctx.fillStyle = '#FFE27A';
    ctx.beginPath();
    ctx.arc(12 * scale, -22 * scale, (3.2 + Math.sin(time * 8) * 0.8) * scale, 0, Math.PI * 2);
    ctx.fill();
  } else if (bossId === 'zhangbao_boss') {
    // Floating yellow talisman papers
    ctx.fillStyle = '#F3D574';
    ctx.strokeStyle = '#B3262A';
    ctx.lineWidth = 1;
    const fy = Math.sin(time * 5) * 3;
    ctx.fillRect(11 * scale, -14 * scale + fy, 5 * scale, 8 * scale);
    ctx.strokeRect(11 * scale, -14 * scale + fy, 5 * scale, 8 * scale);
  } else if (bossId === 'zhanghe' || bossId === 'gaoshun') {
    // Heavy shield on left + spear on right
    ctx.fillStyle = bossId === 'gaoshun' ? '#1A1714' : '#3B5A9A';
    ctx.strokeStyle = '#C9A227';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-15 * scale, -6 * scale, 7 * scale, 14 * scale);
    ctx.strokeRect(-15 * scale, -6 * scale, 7 * scale, 14 * scale);
  } else if (bossId === 'yoshimoto' || bossId === 'otani') {
    // Noble golden war fan
    ctx.fillStyle = '#E7C35A';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10 * scale, 0);
    ctx.arc(12 * scale, -6 * scale, 6 * scale, 0, Math.PI * 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function _drawEnemy(ctx, e, px, py, cellSize, campColor, time, mapFaction = 'sg', lang = 'zh') {
  ctx.save();
  if (e.stealthTimer > 0) ctx.globalAlpha = 0.35;
  const isBoss = e.type === 'boss';
  const isMidBoss = e.type === 'midboss';
  const isElite = e.type === 'elite' || e.role === 'guard';
  const scale = isBoss ? 1.48 : (isMidBoss ? 1.32 : (isElite ? 1.18 : 0.90));
  const bob = (e.stunTimer > 0 || e.rootTimer > 0) ? 0 : Math.sin(time * 9 + e.id) * 1.8;
  const era = mapFaction === 'mix' ? (e.routeIdx === 1 ? 'sk' : 'sg') : mapFaction;

  ctx.translate(px, py + bob);

  // Shadow
  ctx.fillStyle = 'rgba(26, 23, 20, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 12 * scale, 11 * scale, 4 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  const hitFlash = e.hitFlash > 0;
  const bodyCol = e.defected ? '#E7C35A' : (hitFlash ? '#FFFFFF' : campColor);
  ctx.strokeStyle = '#1A1714';
  ctx.lineWidth = 2;

  if (isBoss || isMidBoss) {
    _drawBossSprite(ctx, e.bossId, isMidBoss, scale, bodyCol, hitFlash, e.bossForm || 1, e.shield > 0, time);
  } else {
    // Era-differentiated Regular Troops & Elites (Chinese SG vs Japanese SK)
    if (e.type === 'cav') {
      // Warhorse: Han brown/iron barding vs Sengoku dark-lacquered horse
      ctx.fillStyle = hitFlash ? '#FFFFFF' : (era === 'sk' ? '#2A221E' : '#6A4424');
      ctx.beginPath();
      ctx.ellipse(0, 4.5 * scale, 13.5 * scale, 7 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (!hitFlash) {
        ctx.fillStyle = era === 'sk' ? campColor : '#C9A227';
        ctx.fillRect(-9 * scale, 1 * scale, 18 * scale, 3 * scale);
      }
    }

    if (era === 'sk' && !hitFlash && (e.type === 'zoku' || e.type === 'cav' || isElite)) {
      // Ashigaru / Samurai back sashimono pennant
      ctx.fillStyle = isElite ? '#B3262A' : '#EFE4CC';
      ctx.fillRect(-13 * scale, -22 * scale, 5 * scale, 12 * scale);
      ctx.strokeRect(-13 * scale, -22 * scale, 5 * scale, 12 * scale);
      if (isElite) {
        ctx.fillStyle = '#E7C35A';
        ctx.font = `bold ${Math.round(6.5 * scale)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('将', -10.5 * scale, -14 * scale);
      }
    }

    // Torso (Han belted coat vs Sengoku Do-maru ashigaru armor)
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.moveTo(-8.5 * scale, -4 * scale);
    ctx.lineTo(8.5 * scale, -4 * scale);
    ctx.lineTo(10.5 * scale, 9 * scale);
    ctx.lineTo(-10.5 * scale, 9 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!hitFlash) {
      ctx.fillStyle = era === 'sk' ? '#26201B' : '#C9A227';
      ctx.fillRect(-8 * scale, 2 * scale, 16 * scale, 2.5 * scale);
    }

    // Head
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#E8C9A0';
    ctx.beginPath();
    ctx.arc(0, -11 * scale, 6.5 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Era-distinctive Headgear & Shields / Weapons
    if (e.type === 'ninja') {
      if (era === 'sk') {
        // Sengoku Shinobi hood + silver headband + red scarf + kunai
        ctx.fillStyle = '#1C2438';
        ctx.beginPath();
        ctx.arc(0, -11.5 * scale, 7 * scale, Math.PI * 0.85, Math.PI * 2.15);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D8DDE6';
        ctx.fillRect(-5 * scale, -15 * scale, 10 * scale, 2.5 * scale);
        ctx.fillStyle = '#B3262A';
        ctx.fillRect(-6 * scale, -5 * scale, 12 * scale, 3 * scale);
      } else {
        // Three Kingdoms Han Night-Scout (夜行斥候): dark cowl + curved daggers
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.arc(0, -12 * scale, 6.8 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(-6 * scale, -11 * scale, 12 * scale, 4 * scale);
      }
    } else if (e.type === 'shield') {
      if (era === 'sk') {
        // Sengoku Jingasa helmet + tall banded bamboo/wood Tate shield
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.moveTo(-10 * scale, -13 * scale);
        ctx.lineTo(0, -21 * scale);
        ctx.lineTo(10 * scale, -13 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#8A6A3A';
        ctx.fillRect(-11 * scale, -8 * scale, 9 * scale, 17 * scale);
        ctx.strokeRect(-11 * scale, -8 * scale, 9 * scale, 17 * scale);
        ctx.fillStyle = '#2B2622';
        ctx.fillRect(-11 * scale, -2 * scale, 9 * scale, 2 * scale);
        ctx.fillRect(-11 * scale, 4 * scale, 9 * scale, 2 * scale);
      } else {
        // Han Iron Helmet (兜鍪) + bronze-studded Hexagonal Tower Shield
        ctx.fillStyle = '#4A433C';
        ctx.beginPath();
        ctx.arc(0, -13 * scale, 7 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#5A432C';
        ctx.beginPath();
        ctx.moveTo(-12 * scale, -6 * scale);
        ctx.lineTo(-7 * scale, -9 * scale);
        ctx.lineTo(-2 * scale, -6 * scale);
        ctx.lineTo(-2 * scale, 7 * scale);
        ctx.lineTo(-7 * scale, 10 * scale);
        ctx.lineTo(-12 * scale, 7 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#C9A227';
        ctx.beginPath();
        ctx.arc(-7 * scale, 0.5 * scale, 2.2 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isElite) {
      if (era === 'sk') {
        // Sengoku Samurai Commander: horned Kabuto
        ctx.fillStyle = '#1A1714';
        ctx.beginPath();
        ctx.arc(0, -13 * scale, 7.2 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#E7C35A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-3 * scale, -17 * scale); ctx.lineTo(-8 * scale, -24 * scale);
        ctx.moveTo(3 * scale, -17 * scale); ctx.lineTo(8 * scale, -24 * scale);
        ctx.stroke();
      } else {
        // Three Kingdoms Elite General: Han iron helm + crimson plume + "将" crest
        ctx.fillStyle = '#4A433C';
        ctx.beginPath();
        ctx.arc(0, -13 * scale, 7.2 * scale, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#B3262A';
        ctx.fillRect(-2 * scale, -24 * scale, 4 * scale, 6 * scale);
        ctx.fillStyle = '#C9A227';
        ctx.fillRect(-6, -28, 12, 10);
        ctx.strokeRect(-6, -28, 12, 10);
        ctx.fillStyle = '#1A1714';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('将', 0, -20.5);
      }
    } else if (e.type === 'crossbow') {
      // Crossbowman headband & bow icon
      ctx.fillStyle = '#4A3A5A';
      ctx.fillRect(-7 * scale, -17 * scale, 14 * scale, 4.5 * scale);
      ctx.strokeRect(-7 * scale, -17 * scale, 14 * scale, 4.5 * scale);
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(8 * scale, -6 * scale, 6 * scale, -0.8, 0.8);
      ctx.stroke();
    } else {
      // Base zoku / cav
      if (era === 'sk') {
        // Conical lacquer Jingasa (陣笠)
        ctx.fillStyle = '#2B2622';
        ctx.beginPath();
        ctx.moveTo(-10 * scale, -13 * scale);
        ctx.lineTo(0, -21 * scale);
        ctx.lineTo(10 * scale, -13 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#C9A227';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-9 * scale, -13.5 * scale);
        ctx.lineTo(9 * scale, -13.5 * scale);
        ctx.stroke();
      } else {
        // Han Soldier / Yellow Turban knotted cloth headband
        ctx.fillStyle = campColor;
        ctx.fillRect(-6.8 * scale, -17 * scale, 13.6 * scale, 4.5 * scale);
        ctx.strokeRect(-6.8 * scale, -17 * scale, 13.6 * scale, 4.5 * scale);
        ctx.beginPath();
        ctx.moveTo(6 * scale, -15 * scale);
        ctx.lineTo(10.5 * scale, -11 * scale);
        ctx.stroke();
      }
    }
  }

  // Defected Kobayakawa label
  if (e.defected) {
    ctx.fillStyle = '#C9A227';
    ctx.font = 'bold 10px "Yuji Syuku", serif';
    ctx.textAlign = 'center';
    ctx.fillText('寝返', 0, -22);
  }

  // Status overlays
  if (e.burnTimer > 0) {
    ctx.fillStyle = 'rgba(232, 116, 42, 0.75)';
    ctx.beginPath();
    ctx.arc(7 * scale, -8 * scale, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (e.slowTimer > 0) {
    ctx.strokeStyle = '#8EC5E8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 8 * scale, 9 * scale, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (e.stunTimer > 0) {
    ctx.strokeStyle = '#1A1714';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -22 * scale, 5, time * 6, time * 6 + Math.PI * 1.4);
    ctx.stroke();
  }
  if (e.rootTimer > 0) {
    ctx.strokeStyle = '#7A3AA0';
    ctx.lineWidth = 2;
    ctx.strokeRect(-9 * scale, -9 * scale, 18 * scale, 18 * scale);
  }

  // HP bar & Shield & Block count
  if (!e.defected) {
    const bw = (isBoss ? 56 : (isMidBoss ? 46 : 30));
    const bh = (isBoss || isMidBoss) ? 5.5 : 4;
    const by = -21 * scale;
    if (isBoss || isMidBoss) {
      const sb = e.storyBoss || STORY_BOSSES[e.bossId];
      const rawTitle = sb?.title?.[lang] || sb?.title?.zh || t(lang, `bosses.${e.bossId}.title`);
      const rawName = sb?.name?.[lang] || sb?.name?.zh || t(lang, `bosses.${e.bossId}.name`);
      const bTitle = (rawTitle && !String(rawTitle).startsWith('bosses.')) ? rawTitle : '';
      const bName = (rawName && !String(rawName).startsWith('bosses.')) ? rawName : (lang === 'ja' ? '敵将' : '敌将');
      const label = bTitle ? `${bTitle}·${bName}` : bName;
      const phaseKanji = ['壱', '弐', '参', '肆'][(e.bossForm ? e.bossForm - 1 : (e.storyPhaseIdx || 0))] || '壱';
      ctx.font = 'bold 8.5px "LXGW WenKai", sans-serif';
      const tw = ctx.measureText(label).width;
      const pillW = Math.min(92, tw + 22);
      ctx.fillStyle = 'rgba(26, 23, 20, 0.86)';
      ctx.fillRect(-pillW / 2, by - 13, pillW, 11);
      ctx.strokeStyle = isBoss ? '#C9A227' : '#8A7E72';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(-pillW / 2, by - 13, pillW, 11);
      // Phase seal on left
      ctx.fillStyle = '#B3262A';
      ctx.fillRect(-pillW / 2 + 1, by - 12, 11, 9);
      ctx.fillStyle = '#F7EFE0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(phaseKanji, -pillW / 2 + 6.5, by - 7.5);
      ctx.fillText(label, 5, by - 7.5);
    }
    ctx.fillStyle = 'rgba(26, 23, 20, 0.82)';
    ctx.fillRect(-bw / 2 - 1, by - 1, bw + 2, bh + 2);
    const hpPct = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = (isBoss || isMidBoss) ? '#B3262A' : '#C23B2F';
    ctx.fillRect(-bw / 2, by, bw * hpPct, bh);
    if (isBoss || isMidBoss) {
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(-bw / 2 - 1, by - 1, bw + 2, bh + 2);
    }

    if (e.shield > 0 && e.maxShield > 0) {
      const shPct = Math.max(0, e.shield / e.maxShield);
      ctx.fillStyle = '#F4F1E8';
      ctx.fillRect(-bw / 2, by - 3, bw * shPct, 2.5);
    }

    if (e.block > 0) {
      ctx.fillStyle = '#F4F1E8';
      ctx.strokeStyle = '#1A1714';
      ctx.lineWidth = 1;
      ctx.fillRect(-bw / 2 - 11, by - 3, 9, 9);
      ctx.strokeRect(-bw / 2 - 11, by - 3, 9, 9);
      ctx.fillStyle = '#1A1714';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(e.block), -bw / 2 - 6.5, by + 4.5);
    }
  }

  ctx.restore();
}

export function drawBossPortrait(ctx, bossId, cx, cy, s = 1) {
  const b = BOSSES[bossId] || MID_BOSSES[bossId];
  if (!b) return;
  ctx.save();
  ctx.translate(cx, cy + 4 * s);
  ctx.scale(s, s);
  _drawBossSprite(ctx, bossId, !!MID_BOSSES[bossId], 1.28, b.color, false, 1, !!b.shieldRatio, 0);
  ctx.restore();
}
