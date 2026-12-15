// Sino-Japanese Ancient-Style Music & Traditional Combat SFX Engine
// Uses generated Lyria MP3 tracks (assets/audio/*.mp3) when present, and falls back to a multi-instrument
// Guzheng / Shamisen / Shakuhachi / Taiko / Hyoshigi Web Audio ensemble.

// D Minor Pentatonic (Chinese Gong/Yu flavor) & Japanese In-Sen scale (2 octaves)
const PENTA_D_MINOR = [
  146.83, 174.61, 196.00, 220.00, 261.63,
  293.66, 349.23, 392.00, 440.00, 523.25,
  587.33, 698.46, 783.99, 880.00,
];
const INSEN_D = [
  146.83, 155.56, 196.00, 220.00, 261.63,
  293.66, 311.13, 392.00, 440.00, 523.25,
  587.33, 622.25, 783.99, 880.00,
];

// 64-step (4-bar A-B-C-D) musical phrases; -1 = rest / breathe
const MELODY_PATTERNS = {
  menu: [
    5, -1, 7, 8,  9, 8, 7, -1,   6, 5, 3, -1,  5, 7, 8, -1,
    10, -1, 9, 8, 7, 6, 5, -1,   3, 5, 7, 5,   3, -1, 2, -1,
    5, 7, 8, 10,  11, 10, 8, -1, 7, 8, 9, 7,   6, 5, 3, -1,
    5, 8, 7, 5,   3, 2, 0, -1,   2, 3, 5, 7,   5, -1, -1, -1,
  ],
  map: [
    5, 7, 8, -1,  10, 8, 7, 5,   6, 7, 8, 9,   8, 7, 5, -1,
    3, 5, 7, 8,   10, 11, 10, -1, 8, 7, 5, 3,  5, -1, -1, -1,
    7, 8, 10, 11, 12, 11, 10, 8, 9, 8, 7, 6,   5, 7, 8, -1,
    10, 8, 7, 5,  6, 5, 3, 2,    0, 3, 5, 7,   5, -1, -1, -1,
  ],
  sg: [
    5, 5, 7, 8,   10, 8, 7, -1,  6, 7, 8, 5,   7, 6, 5, 3,
    5, 7, 8, 10,  12, 10, 8, -1, 7, 8, 9, 10,  8, -1, 7, -1,
    10, 10, 11, 10, 8, 7, 5, -1, 6, 5, 3, 5,   7, 8, 10, -1,
    12, 11, 10, 8, 7, 5, 3, 2,   0, 3, 5, 7,   5, -1, 3, -1,
  ],
  sk: [
    5, 6, 5, -1,  7, 8, 7, 5,    3, 5, 6, 5,   3, 1, 0, -1,
    5, 6, 8, 9,   10, 9, 8, 6,   5, 6, 7, 5,   3, -1, -1, -1,
    8, 9, 10, 11, 10, 9, 8, 6,   5, 6, 8, 6,   5, 3, 1, -1,
    3, 5, 6, 8,   6, 5, 3, 1,    0, 1, 3, 5,   5, -1, 3, -1,
  ],
  mix: [
    5, 7, 8, 10,  9, 8, 7, 5,    6, 8, 9, 11,  10, 8, 7, -1,
    5, 6, 8, 10,  12, 11, 10, 8, 7, 5, 3, 5,   7, -1, 5, -1,
    10, 8, 7, 8,  10, 12, 11, 10, 8, 7, 6, 5,  3, 5, 7, 8,
    10, 9, 8, 6,  5, 3, 1, 0,    3, 5, 7, 8,   5, -1, -1, -1,
  ],
  boss: [
    0, 0, 5, 3,   0, 0, 6, 5,    0, 3, 5, 8,   7, 5, 3, 1,
    5, 5, 8, 7,   5, 5, 10, 8,   11, 10, 8, 6,  5, 3, 1, 0,
    7, 8, 10, 11, 12, 11, 10, 8, 9, 8, 7, 6,   5, 6, 8, 10,
    12, 10, 11, 10, 8, 6, 5, 3,  1, 3, 5, 8,   5, 5, 3, 0,
  ],
  codex: [
    5, -1, 8, 7,  5, -1, 3, -1,  2, 3, 5, 7,   5, -1, -1, -1,
    7, 8, 10, -1, 8, 7, 5, -1,   3, 5, 6, 5,   3, -1, 2, -1,
    5, 7, 8, 10,  11, 10, 8, 7,  6, 5, 3, 5,   7, -1, -1, -1,
    8, 7, 5, 3,   2, 3, 5, -1,   3, 2, 0, -1,  0, -1, -1, -1,
  ],
};

export const TRACK_MAP = {
  menu: './assets/audio/menu.mp3',
  map: './assets/audio/menu.mp3',
  codex: './assets/audio/menu.mp3',
  shu_stage1: './assets/audio/bgm/shu_stage1.mp3',
  shu_stage2: './assets/audio/bgm/shu_stage2.mp3',
  shu_boss: './assets/audio/bgm/shu_boss.mp3',
  oda_stage1: './assets/audio/bgm/oda_stage1.mp3',
  oda_stage2: './assets/audio/bgm/oda_stage2.mp3',
  oda_boss: './assets/audio/bgm/oda_boss.mp3',
  campaign_stage1: './assets/audio/bgm/campaign_stage1.mp3',
  campaign_stage2: './assets/audio/bgm/campaign_stage2.mp3',
  campaign_boss: './assets/audio/bgm/campaign_boss.mp3',
  sg: './assets/audio/bgm/campaign_stage1.mp3',
  sk: './assets/audio/bgm/campaign_stage1.mp3',
  mix: './assets/audio/bgm/campaign_stage1.mp3',
  boss: './assets/audio/bgm/campaign_boss.mp3',
};

export function resolveBattleBgmTheme(engine, { bossActive = false } = {}) {
  if (!engine) return 'campaign_stage1';
  const group = engine.mode === 'story'
    ? (engine.chapter?.line === 'oda' ? 'oda' : 'shu')
    : 'campaign';
  const hasGrandBoss = bossActive || (Array.isArray(engine.enemies) && engine.enemies.some(e => e.isBoss && !e.isMidBoss && e.hp > 0));
  if (hasGrandBoss) return `${group}_boss`;
  const halfWave = (engine.maxWaves && engine.maxWaves < 999) ? Math.floor(engine.maxWaves / 2) : 10;
  if ((engine.wave || 1) > halfWave) return `${group}_stage2`;
  return `${group}_stage1`;
}

class AudioManager {
  constructor() {
    this.ctx = null;
    this.bgmEnabled = true;
    this.sfxEnabled = true;
    this.bgmGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this.bgmTimer = null;
    this.currentTheme = null;
    this.stepIdx = 0;
    this.lastSfxAt = {};
    this.audioEl = null;
    this.currentTrackUrl = null;
    this.trackAvailability = {}; // url -> true | false
    this.bgmVolScale = 0.42;
    this.autoplayBlocked = false;
    this.onAutoplayChange = null;
    this._fadeOutTimer = null;
    this._fadeInTimer = null;
    this._fadingOutEl = null;
    this._decks = {}; // url -> HTMLAudioElement (kept buffered for instant switching)
  }

  _cancelFadeOut() {
    if (this._fadeOutTimer) {
      clearInterval(this._fadeOutTimer);
      this._fadeOutTimer = null;
    }
    if (this._fadingOutEl) {
      try {
        this._fadingOutEl.pause();
        this._fadingOutEl.volume = 0;
      } catch (_) {}
      this._fadingOutEl = null;
    }
  }

  _cancelFadeIn() {
    if (this._fadeInTimer) {
      clearInterval(this._fadeInTimer);
      this._fadeInTimer = null;
    }
  }

  _cancelFade() {
    this._cancelFadeOut();
    this._cancelFadeIn();
  }

  _fadeOut(el, durationMs = 550) {
    if (!el) return;
    this._cancelFadeOut();
    this._fadingOutEl = el;
    const startVol = el.volume || 0;
    if (startVol <= 0.005 || el.paused) {
      try {
        el.pause();
        el.volume = 0;
      } catch (_) {}
      this._fadingOutEl = null;
      return;
    }
    const startAt = Date.now();
    this._fadeOutTimer = setInterval(() => {
      const t = Math.min(1, (Date.now() - startAt) / Math.max(1, durationMs));
      const e = t * (2 - t);
      el.volume = Math.max(0, startVol * (1 - e));
      if (t >= 1) {
        clearInterval(this._fadeOutTimer);
        this._fadeOutTimer = null;
        try {
          el.pause();
          el.volume = 0;
        } catch (_) {}
        this._fadingOutEl = null;
      }
    }, 30);
  }

  _fadeIn(el, durationMs = 850) {
    if (!el) return;
    this._cancelFadeIn();
    const targetVol = this.bgmEnabled ? this.bgmVolScale : 0;
    el.volume = 0;
    if (!this.bgmEnabled) return;
    const startAt = Date.now();
    this._fadeInTimer = setInterval(() => {
      if (this.audioEl !== el || !this.bgmEnabled) {
        clearInterval(this._fadeInTimer);
        this._fadeInTimer = null;
        return;
      }
      const t = Math.min(1, (Date.now() - startAt) / Math.max(1, durationMs));
      const e = t * (2 - t);
      el.volume = Math.min(targetVol, targetVol * e);
      if (t >= 1) {
        clearInterval(this._fadeInTimer);
        this._fadeInTimer = null;
      }
    }, 30);
  }

  _ensureCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.bgmEnabled ? 0.38 : 0;
      this.sfxGain.gain.value = this.sfxEnabled ? 0.65 : 0;
      this.bgmGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);

      // Prebuild 0.5s white noise buffer for breath/bow/gun/drum transients
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this._ensureCtx();
    if (this.audioEl && this.bgmEnabled && this.audioEl.paused && this.currentTrackUrl && this.trackAvailability[this.currentTrackUrl] !== false) {
      const el = this.audioEl;
      el.volume = 0;
      el.play().then(() => {
        this.autoplayBlocked = false;
        this._stopFallbackTimer();
        this.onAutoplayChange?.(false);
        this._fadeIn(el, 600);
      }).catch(() => {});
    }
  }

  applySettings(settings) {
    this.bgmEnabled = !!settings.bgm;
    this.sfxEnabled = !!settings.sfx;
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.bgmEnabled ? 0.38 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? 0.65 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.audioEl) {
      if (!this.bgmEnabled) {
        this._cancelFade();
        this.audioEl.volume = 0;
        this.audioEl.pause();
      } else {
        this.audioEl.volume = this.bgmVolScale;
        if (this.trackAvailability[this.currentTrackUrl] === true) {
          this.audioEl.play().catch(() => {});
        }
      }
    }
  }

  duckBgm(duration = 1.2) {
    if (!this.bgmEnabled) return;
    if (this.audioEl && this.trackAvailability[this.currentTrackUrl] === true) {
      this.audioEl.volume = 0.18;
      setTimeout(() => {
        if (this.audioEl) this.audioEl.volume = this.bgmEnabled ? this.bgmVolScale : 0;
      }, Math.round(duration * 1000));
    }
    if (!this.ctx || !this.bgmGain) return;
    const now = this.ctx.currentTime;
    this.bgmGain.gain.setTargetAtTime(0.20, now, 0.08);
    this.bgmGain.gain.setTargetAtTime(0.38, now + duration, 0.25);
  }

  _playGuzheng(freq, time, dur = 0.7, vol = 0.22) {
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc3.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);
    osc3.frequency.setValueAtTime(freq * 1.003, time);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc1.connect(g);
    osc2.connect(g);
    osc3.connect(g);
    g.connect(this.bgmGain);
    osc1.start(time); osc2.start(time); osc3.start(time);
    osc1.stop(time + dur + 0.03); osc2.stop(time + dur + 0.03); osc3.stop(time + dur + 0.03);
  }

  _playShamisen(freq, time, dur = 0.28, vol = 0.18) {
    const osc = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(freq * 3.5, time);
    flt.frequency.exponentialRampToValueAtTime(freq * 1.2, time + dur);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  _playShakuhachi(freq, time, dur = 0.9, vol = 0.14) {
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.97, time);
    osc.frequency.linearRampToValueAtTime(freq, time + 0.09);
    lfo.frequency.setValueAtTime(5.2, time);
    lfoGain.gain.setValueAtTime(freq * 0.012, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.11);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(time); lfo.start(time);
    osc.stop(time + dur + 0.03); lfo.stop(time + dur + 0.03);
    this._playNoiseBurst(time, Math.min(0.35, dur * 0.6), freq * 2.2, 'bandpass', vol * 0.25, this.bgmGain);
  }

  _playHyoshigi(time, vol = 0.14) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1650, time);
    osc.frequency.exponentialRampToValueAtTime(980, time + 0.045);
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + 0.065);
  }

  _playTaiko(time, vol = 0.36, pitch = 110) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.22);
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(time);
    osc.stop(time + 0.27);
  }

  _stopFallbackTimer() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  _startFallbackSynth(theme) {
    this._stopFallbackTimer();
    if (!theme) return;
    const synthKey = theme.endsWith('_boss') ? 'boss'
      : theme.startsWith('shu_') ? 'sg'
      : theme.startsWith('oda_') ? 'sk'
      : theme.startsWith('campaign_') ? 'mix'
      : theme;
    const bpmMap = { menu: 82, map: 88, sg: 118, sk: 124, mix: 128, boss: 140, codex: 74 };
    const bpm = bpmMap[synthKey] || 96;
    const intervalMs = Math.round((60 / bpm) * 500); // 8th notes
    const scale = (synthKey === 'sk' || synthKey === 'boss' || synthKey === 'mix') ? INSEN_D : PENTA_D_MINOR;
    const pattern = MELODY_PATTERNS[synthKey] || MELODY_PATTERNS.sg;

    this.bgmTimer = setInterval(() => {
      if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
      if (this.audioEl && this.trackAvailability[this.currentTrackUrl] === true && !this.audioEl.paused) return;
      const now = this.ctx.currentTime;
      const step = this.stepIdx++;
      const noteIdx = pattern[step % pattern.length];
      const isBattle = theme === 'sg' || theme === 'sk' || theme === 'mix' || theme === 'boss';

      // Lead voice: Guzheng + Shamisen alternation / layering
      if (noteIdx >= 0) {
        const freq = scale[noteIdx % scale.length];
        if (theme === 'sk' || theme === 'boss') {
          this._playShamisen(freq, now, 0.30, 0.17);
          if (step % 2 === 0) this._playGuzheng(freq, now, 0.65, 0.15);
        } else {
          this._playGuzheng(freq, now, isBattle ? 0.48 : 0.80, isBattle ? 0.20 : 0.24);
          if (isBattle && step % 2 === 1) this._playShamisen(freq * 0.5, now, 0.24, 0.11);
        }

        // Shakuhachi breathy lead on bar downbeats / phrase holds
        if (step % 8 === 0 || (!isBattle && step % 16 === 4)) {
          this._playShakuhachi(freq, now, isBattle ? 0.65 : 1.05, isBattle ? 0.11 : 0.14);
        }
      }

      // Drone & Koto/Guzheng arpeggio root every half-bar
      if (step % 8 === 0) {
        const root = scale[0] * 0.5;
        this._playGuzheng(root, now, 1.1, 0.16);
      } else if (step % 8 === 4) {
        const fifth = scale[3] * 0.5;
        this._playGuzheng(fifth, now, 0.9, 0.13);
      }

      // Traditional War Percussion (Taiko don/ka + Hyoshigi wooden clappers)
      if (isBattle) {
        if (step % 8 === 0) {
          this._playTaiko(now, 0.36, 118);
        } else if (step % 8 === 3 || step % 8 === 6) {
          this._playTaiko(now, 0.22, 86);
        } else if (theme === 'boss' && step % 2 === 0) {
          this._playTaiko(now, 0.24, 98);
        }
        if (step % 16 === 15) {
          this._playHyoshigi(now, 0.12);
        }
      } else if ((theme === 'menu' || theme === 'map') && step % 16 === 0) {
        this._playTaiko(now, 0.18, 92);
      }
    }, intervalMs);
  }

  playBgm(theme) {
    if (this.currentTheme === theme && (this.bgmTimer || (this.audioEl && !this.audioEl.paused))) return;
    this.currentTheme = theme;
    this._stopFallbackTimer();

    if (!theme) {
      if (this.audioEl) {
        const oldEl = !this.audioEl.paused ? this.audioEl : null;
        this.audioEl = null;
        this.currentTrackUrl = null;
        this._cancelFadeIn();
        if (oldEl) this._fadeOut(oldEl, 500);
      }
      return;
    }

    const url = TRACK_MAP[theme] || TRACK_MAP.sg;
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return;

    if (this.trackAvailability[url] === false) {
      this._cancelFade();
      this._startFallbackSynth(theme);
      return;
    }

    if (this.currentTrackUrl !== url || !this.audioEl) {
      const prevEl = (this.audioEl && !this.audioEl.paused) ? this.audioEl : null;
      this._cancelFadeIn();
      if (prevEl) {
        // Immediately start fading out the old track so exit/switch feels instantaneous
        this._fadeOut(prevEl, 550);
      }

      let nextEl = this._decks[url];
      if (!nextEl) {
        nextEl = new Audio();
        nextEl.loop = true;
        nextEl.preload = 'auto';
        nextEl.src = url;
        this._decks[url] = nextEl;
      } else {
        if (this._fadingOutEl === nextEl) this._cancelFadeOut();
        if (nextEl.readyState >= 1) {
          try { nextEl.currentTime = 0; } catch (_) {}
        }
      }
      nextEl.volume = 0;
      this.audioEl = nextEl;
      this.currentTrackUrl = url;
      if (typeof window !== 'undefined') {
        window.__ICHIJI_BGM__ = { theme, url };
      }

      const fadeMs = theme.endsWith('_boss') ? 650 : 850;
      let fadeStarted = false;
      const beginFadeIn = () => {
        if (fadeStarted || this.audioEl !== nextEl) return;
        fadeStarted = true;
        this.trackAvailability[url] = true;
        this.autoplayBlocked = false;
        this._stopFallbackTimer();
        this.onAutoplayChange?.(false);
        this._fadeIn(nextEl, fadeMs);
      };

      nextEl.oncanplaythrough = () => {
        this.trackAvailability[url] = true;
        if (this.bgmEnabled && this.audioEl === nextEl && nextEl.paused) {
          nextEl.play().then(beginFadeIn).catch(err => {
            if (err?.name === 'NotAllowedError') {
              this.autoplayBlocked = true;
              this.onAutoplayChange?.(true);
            }
          });
        }
      };
      nextEl.onerror = () => {
        this.trackAvailability[url] = false;
        this.autoplayBlocked = false;
        this.onAutoplayChange?.(false);
        if (this.currentTheme) this._startFallbackSynth(this.currentTheme);
      };

      if (this.bgmEnabled) {
        nextEl.play().then(beginFadeIn).catch(err => {
          if (err?.name === 'NotAllowedError') {
            this.autoplayBlocked = true;
            this.onAutoplayChange?.(true);
          } else if (this.trackAvailability[url] === false && !this.bgmTimer) {
            this._startFallbackSynth(theme);
          }
        });
      }
      return;
    }

    if (this.bgmEnabled && this.audioEl.paused) {
      const el = this.audioEl;
      el.volume = 0;
      el.play().then(() => {
        this.autoplayBlocked = false;
        this._stopFallbackTimer();
        this.onAutoplayChange?.(false);
        this._fadeIn(el, 600);
      }).catch(err => {
        if (err?.name === 'NotAllowedError') {
          this.autoplayBlocked = true;
          this.onAutoplayChange?.(true);
        } else if (this.trackAvailability[url] === false && !this.bgmTimer) {
          this._startFallbackSynth(theme);
        }
      });
    }
  }

  _playNoiseBurst(now, dur, filterFreq, filterType, vol, dest) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = this.ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(filterFreq, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(dest);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  playSfx(kind) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    // Rate-limit rapid combat SFX so simultaneous hits sound crisp instead of noisy
    const perfNow = performance.now();
    const minGap = (kind === 'blade' || kind === 'spear' || kind === 'bow' || kind === 'cannon' || kind === 'enemy_die') ? 75 : 30;
    if (this.lastSfxAt[kind] && perfNow - this.lastSfxAt[kind] < minGap) return;
    this.lastSfxAt[kind] = perfNow;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(this.sfxGain);

    switch (kind) {
      case 'click':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(560, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.06);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now); osc.stop(now + 0.08);
        break;
      case 'taiko':
      case 'sortie':
      case 'wave_start':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(44, now + 0.30);
        g.gain.setValueAtTime(0.48, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now); osc.stop(now + 0.34);
        break;
      case 'blade':
        this._playNoiseBurst(now, 0.11, 2200, 'bandpass', 0.28, this.sfxGain);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.09);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
        break;
      case 'spear':
        this._playNoiseBurst(now, 0.10, 3400, 'highpass', 0.22, this.sfxGain);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.10);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now); osc.stop(now + 0.12);
        break;
      case 'bow':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.12);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now); osc.stop(now + 0.15);
        this._playNoiseBurst(now + 0.02, 0.08, 4200, 'bandpass', 0.14, this.sfxGain);
        break;
      case 'cannon':
        this._playNoiseBurst(now, 0.22, 480, 'lowpass', 0.42, this.sfxGain);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.22);
        g.gain.setValueAtTime(0.40, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now); osc.stop(now + 0.26);
        break;
      case 'crit':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1046.5, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.16);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.19);
        break;
      case 'enemy_die':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
        break;
      case 'hq_damage':
        this._playNoiseBurst(now, 0.20, 900, 'lowpass', 0.35, this.sfxGain);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.28);
        g.gain.setValueAtTime(0.40, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.start(now); osc.stop(now + 0.32);
        break;
      case 'recruit':
      case 'place':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(510, now + 0.08);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
        osc.start(now); osc.stop(now + 0.11);
        break;
      case 'merge':
      case 'levelup':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(587.33, now + 0.07);
        osc.frequency.setValueAtTime(783.99, now + 0.14);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.start(now); osc.stop(now + 0.32);
        break;
      case 'form':
      case 'bond':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(329.63, now);
        osc.frequency.setValueAtTime(523.25, now + 0.08);
        osc.frequency.setValueAtTime(659.25, now + 0.16);
        g.gain.setValueAtTime(0.34, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now); osc.stop(now + 0.38);
        break;
      case 'sell':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(980, now);
        osc.frequency.setValueAtTime(1320, now + 0.05);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.20);
        break;
      case 'till':
        this._playNoiseBurst(now, 0.14, 720, 'lowpass', 0.36, this.sfxGain);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.13);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now); osc.stop(now + 0.16);
        break;
      case 'ult':
        this.duckBgm(1.2);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.26);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now); osc.stop(now + 0.44);
        break;
      case 'boss':
        this.duckBgm(1.8);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(105, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.55);
        g.gain.setValueAtTime(0.55, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.60);
        osc.start(now); osc.stop(now + 0.62);
        break;
      case 'win':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(392.00, now);
        osc.frequency.setValueAtTime(440.00, now + 0.12);
        osc.frequency.setValueAtTime(523.25, now + 0.24);
        osc.frequency.setValueAtTime(659.25, now + 0.36);
        g.gain.setValueAtTime(0.36, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
        osc.start(now); osc.stop(now + 0.75);
        break;
      case 'lose':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(329.63, now);
        osc.frequency.setValueAtTime(293.66, now + 0.18);
        osc.frequency.setValueAtTime(220.00, now + 0.36);
        g.gain.setValueAtTime(0.34, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
        osc.start(now); osc.stop(now + 0.78);
        break;
      default:
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now); osc.stop(now + 0.09);
    }
  }
}

export const audio = new AudioManager();
