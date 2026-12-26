const shapes = {
  moon:'<path d="M20.6 14.4A8.9 8.9 0 0 1 9.7 3.2a9 9 0 1 0 10.9 11.2Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.6 1.6m12.4 12.4 1.6 1.6m0-15.6-1.6 1.6M5.8 18.2l-1.6 1.6"/>',
  menu:'<path d="M3 7h18M3 16h18"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',
  pin:'<path d="M19.5 10c0 5.9-7.5 12-7.5 12S4.5 16 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  mail:'<rect x="2.1" y="4.3" width="19.8" height="15.4" rx="3"/><path d="m3 6 7.2 6.1a2.7 2.7 0 0 0 3.6 0L21 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  folder:'<path d="M2 7v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-8L9 4H4a2 2 0 0 0-2 2v1Z"/><path d="M2 10h20"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3"/>',
  mouse:'<rect x="5" y="1" width="14" height="22" rx="7"/><path d="M12 6v4"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  link:'<path d="m9 15 6-6m-4.5-3L13 3.5A5.3 5.3 0 0 1 20.5 11L18 13.5M13.5 18 11 20.5A5.3 5.3 0 0 1 3.5 13L6 10.5"/>',
  headphones:'<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
  volume:'<path d="M3 9v6h4l5 4V5L7 9H3ZM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12"/>',
  play:'<path fill="currentColor" d="M6 4v16l13-8Z"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
  medal:'<circle cx="12" cy="9" r="6.5"/><path d="m7.5 14-2 7 6.5-3 6.5 3-2-7"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  music:'<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="5.5" cy="18.5" rx="3.5" ry="2.8"/><ellipse cx="17.5" cy="15.5" rx="3.5" ry="2.8"/>',
  film:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5m-5 6h5m10-6h5m-5 6h5"/>',
  cup:'<path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 0h1.5a3 3 0 0 1 0 6H17M6 3v2m4-2v2m4-2v2"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  kaggle:'<path stroke="none" fill="currentColor" d="M5.4 1h3.8v12.1l6.4-6.5h4.7l-7 7.1 7.4 9.2h-4.9l-5-6.6-1.6 1.6V23H5.4Z"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.59.11.8-.26.8-.56v-2.23c-3.26.7-3.95-1.38-3.95-1.38-.53-1.33-1.3-1.68-1.3-1.68-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.18 1.79 1.18 1.04 1.78 2.73 1.27 3.4.98.1-.75.41-1.27.74-1.56-2.59-.29-5.32-1.3-5.32-5.79 0-1.28.46-2.33 1.2-3.14-.12-.29-.52-1.48.11-3.08 0 0 .99-.31 3.22 1.2a11.1 11.1 0 0 1 5.86 0c2.24-1.51 3.22-1.2 3.22-1.2.65 1.6.24 2.79.12 3.08.75.81 1.2 1.86 1.2 3.14 0 4.51-2.74 5.5-5.34 5.79.42.36.8 1.08.8 2.16v3.23c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z"/>'
};
export function ico(key){return `<svg viewBox="0 0 24 24" class="icon i-${key}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${shapes[key]}</svg>`}
export const mark = `<svg class="mark" viewBox="0 0 133 55" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<g transform="rotate(-6 66 27)" stroke-width="3.15">
<path d="M8 8Q12 1 15 8C16 13 9 34 5 43M4 29Q17 24 35 19M36 4C31 13 20 49 26 42L32 36"/>
<path d="M45 27C46 19 34 26 33 36S43 32 46 25Q42 40 53 31M59 22C52 20 46 44 59 36C64 33 64 21 59 24S63 31 70 26"/>
<path d="M96 19C111 -6 82 10 76 32S95 37 95 26Q86 28 82 33M95 26 88 46M102 24Q94 47 111 26Q104 42 116 32M123 25C118 20 110 42 121 37C128 34 127 24 122 26S126 32 131 29"/>
</g></svg>`;
export const flourish=`<svg class="flourish" viewBox="0 0 262 21" fill="none" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M1 16C51 1 195-5 260 9 242 9 193 6 163 9 183 9 205 10 215 13 162 10 54 15 5 21Q-1 20 1 16Z"/></svg>`;
export const spark=`<svg class="spark" aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="4.5"><path d="M6 18 8 5m7 17L27 8m-5 23 13-4"/></svg>`;
