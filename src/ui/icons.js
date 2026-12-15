// Sumi-e / ancient ink-wash inline SVG icon library (zero external dependencies)

const ICON_PATHS = {
  // Ancient rolled scroll / bamboo slip (成就)
  scroll: `<path d="M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M18 4a2 2 0 0 1 2 2v1H7a2 2 0 0 1-2-2c0-.55.45-1 1-1Z"/>
    <path d="M6 17h12v1a2 2 0 0 1-2 2H6a2 2 0 0 1 0-4Z"/>
    <path d="M8.5 10.5h7M8.5 13.5h5"/>`,

  // Traditional archery target with arrow (练兵场)
  target: `<circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.06"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
    <path d="M19.5 4.5 13 11m6.5-6.5h-3m3 0v3"/>`,

  // Ancient bronze padlock (未解锁)
  lock: `<rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" fill-opacity="0.12"/>
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>
    <circle cx="12" cy="15" r="1.2" fill="currentColor"/>
    <path d="M12 16.2v1.8"/>`,

  // Yin-yang / Taiji ink seal (无尽)
  taiji: `<circle cx="12" cy="12" r="9"/>
    <path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9 9 9 0 0 1 0-18Z" fill="currentColor" fill-opacity="0.82"/>
    <circle cx="12" cy="7.5" r="1.3" fill="currentColor"/>
    <circle cx="12" cy="16.5" r="1.3" stroke="none" fill="#EFE4CC"/>`,

  // War banner / pennant (编队)
  flag: `<path d="M6 3v18"/>
    <path d="M6 4.5h12l-2.5 4 2.5 4H6Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M9 8.5h4"/>`,

  // Crossed swords (武库 / 出征 / 装备)
  swords: `<path d="M4.5 19.5 19 5l1.5-1.5L19 5l-2 1.5L6.5 17"/>
    <path d="M19.5 19.5 5 5 3.5 3.5 5 5l2 1.5L17.5 17"/>
    <path d="m6 15 3 3m6-3-3 3"/>
    <path d="m3.5 20.5 2-2m15 2-2-2"/>`,

  // Unfolded battle map (战役)
  map: `<path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M9 4v13.5M15 6.5V20"/>
    <path d="m11.2 10.5 1.8 1.8m0-1.8-1.8 1.8"/>`,

  // Thread-bound ancient chronicle (图鉴)
  book: `<path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22Z" fill="currentColor" fill-opacity="0.08"/>
    <path d="M5 4.5V20a2 2 0 0 0 2 2h12v-4H7.5A2.5 2.5 0 0 0 5 20"/>
    <path d="M9 6.5h6M9 10h6M9 13.5h4"/>`,

  // Traditional wooden cog / mechanism (设置)
  gear: `<circle cx="12" cy="12" r="3.2"/>
    <path d="M12 2.8v2.2m0 14v2.2M4.8 6.5l1.9 1.1m10.6 6.1 1.9 1.1M4.8 17.5l1.9-1.1m10.6-6.1 1.9-1.1M2.8 12H5m14 0h2.2"/>
    <circle cx="12" cy="12" r="6.5" stroke-dasharray="3.2 2.4"/>`,

  // Ancient war buckler / shield (守护目标)
  shield: `<path d="M12 3.2 5 6.2v5.4c0 4.6 3 8.4 7 9.6 4-1.2 7-5 7-9.6V6.2Z" fill="currentColor" fill-opacity="0.12"/>
    <path d="M12 7v9.5M8.5 10.5h7"/>`,

  // Forged iron ingot & hammer (精铁)
  iron: `<path d="M5 17.5h14l-1.8-4H6.8Z" fill="currentColor" fill-opacity="0.18"/>
    <path d="m13.5 5.5 4 4-2 2-4-4Z" fill="currentColor" fill-opacity="0.22"/>
    <path d="m12.5 8.5-5 5"/>`,

  // Farming hoe / mattock (开垦)
  hoe: `<path d="M5 19 16.5 7.5"/>
    <path d="m13.5 4.5 5.5 5.5-2.5 1.5-4.5-4.5Z" fill="currentColor" fill-opacity="0.22"/>`,

  // Two ink brush vertical bars (暂停)
  pause: `<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.4"/>`,

  // Ancient bronze ding / chalice (成就达成)
  trophy: `<path d="M7 5h10v5a5 5 0 0 1-10 0Z" fill="currentColor" fill-opacity="0.14"/>
    <path d="M7 7H4.5a1.5 1.5 0 0 0 0 3H7m10-3h2.5a1.5 1.5 0 0 1 0 3H17"/>
    <path d="M12 15v4m-3.5 1h7"/>`,

  // Ink brush & inkstone (皮肤解锁)
  palette: `<path d="M12 4C7.5 4 4 7.3 4 11.4c0 2.7 1.8 4.4 4.2 4.4h1.3c1 0 1.5.7 1.3 1.7-.2.9.4 2.5 2 2.5 4.2 0 7.2-3.4 7.2-8C20 7.5 16.5 4 12 4Z" fill="currentColor" fill-opacity="0.1"/>
    <circle cx="8.5" cy="10" r="1" fill="currentColor"/>
    <circle cx="12" cy="8" r="1" fill="currentColor"/>
    <circle cx="15.5" cy="10.5" r="1" fill="currentColor"/>`,

  // Kit icons (锦囊)
  kit_fire: `<path d="M12.5 3.5c1.5 3 4.5 5 4.5 9a5 5 0 0 1-10 0c0-2.5 1.5-4.5 2.5-5.5 0 1.5 1 2.2 1.8 2.2.2-2.2.6-4.2 1.2-5.7Z" fill="currentColor" fill-opacity="0.18"/>
    <path d="M10.5 15.5a2 2 0 0 0 3.2-1.8c0-1-.8-1.8-1.5-2.5-.5.8-1.7 1.8-1.7 4.3Z"/>`,
  kit_discount: `<circle cx="12" cy="12" r="7.5" fill="currentColor" fill-opacity="0.12"/>
    <rect x="9.5" y="9.5" width="5" height="5" stroke-width="1.6"/>
    <path d="M12 2.5v2m0 15v2"/>`,
  kit_pick: `<rect x="5" y="4" width="14" height="16" rx="2" fill="currentColor" fill-opacity="0.1"/>
    <path d="M8.5 9.5h7M12 7v10M9 15.5h6"/>`,
  kit_food: `<path d="M6 10h12l-1.2 8.5H7.2Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M8.5 10c0-2.5 1.6-4.5 3.5-4.5s3.5 2 3.5 4.5M9 14h6"/>`,
  kit_drum: `<ellipse cx="12" cy="8" rx="6.5" ry="2.8" fill="currentColor" fill-opacity="0.16"/>
    <path d="M5.5 8v7.5c0 1.6 2.9 2.8 6.5 2.8s6.5-1.2 6.5-2.8V8"/>
    <path d="m7 4 3.5 3m6.5-3-3.5 3"/>`,
  kit_wall: `<path d="M4 19h16V9h-3v2.5h-3V9h-4v2.5H7V9H4Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M4 14.5h16M9 14.5V19m6-4.5V19"/>`,
  kit_seek: `<circle cx="10.5" cy="10.5" r="6" fill="currentColor" fill-opacity="0.1"/>
    <path d="m15 15 4.5 4.5M8.5 10.5h4M10.5 8.5v4"/>`,
  kit_whetstone: `<path d="M4 17 15 6l5 5L9 22Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="m13 8 5 5M6.5 14.5l5 5"/>`,
  kit_ambush: `<path d="M4 19c2-5 4.5-8 8-8s6 3 8 8" fill="currentColor" fill-opacity="0.14"/>
    <path d="M12 4v7m-4-3 4 3 4-3"/>`,
  kit_gale: `<path d="M4 9h11a2.5 2.5 0 1 0-2.2-3.6M3 13.5h15a2.5 2.5 0 1 1-2.2 3.6M5 17.5h7"/>`,
};

export function icon(name, extraClass = '') {
  const paths = ICON_PATHS[name] || ICON_PATHS.scroll;
  const cls = extraClass ? `ink-svg-icon ${extraClass}` : 'ink-svg-icon';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export function svgLockGlyph(x, y, size) {
  const s = size / 24;
  return `<g transform="translate(${(x - size / 2).toFixed(2)},${(y - size / 2).toFixed(2)}) scale(${s.toFixed(3)})" fill="none" stroke="#6E655A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="5" y="10.5" width="14" height="10" rx="2" fill="#6E655A" fill-opacity="0.22"/>
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>
  </g>`;
}
