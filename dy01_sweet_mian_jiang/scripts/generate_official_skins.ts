/**
 * 生成「小小山将将」官方壳美化 SVG 皮肤到 assets/smj_app_shell/
 * 运行: npx tsx dy01_sweet_mian_jiang/scripts/generate_official_skins.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outRoot = join(root, 'assets', 'smj_app_shell')

const C = {
  cream: '#F7E8D3',
  foam: '#FFF8F0',
  caramel: '#C4783A',
  sauce: '#8B3A2A',
  blush: '#F2B8C6',
  ink: '#2C1810',
  gold: '#D4A017',
  leaf: '#6B8F71',
  sky: '#E8D5C4',
  dusk: '#5C3D4A',
}

function write(rel: string, svg: string): void {
  const full = join(outRoot, rel)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, svg.trim() + '\n', 'utf8')
  console.log('wrote', rel)
}

function ico(bg: string, glyph: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${C.foam}"/>
      <stop offset="100%" stop-color="${bg}"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="112" height="112" rx="28" fill="url(#g)" stroke="${C.sauce}" stroke-width="4"/>
  <rect x="18" y="18" width="92" height="92" rx="22" fill="${C.cream}" opacity="0.35"/>
  ${glyph}
</svg>`
}

function frame(stroke: string, corner: string, title: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect x="24" y="24" width="464" height="464" rx="48" fill="none" stroke="${stroke}" stroke-width="28"/>
  <rect x="52" y="52" width="408" height="408" rx="36" fill="none" stroke="${C.cream}" stroke-width="10" opacity="0.9"/>
  <circle cx="72" cy="72" r="18" fill="${corner}"/>
  <circle cx="440" cy="72" r="18" fill="${corner}"/>
  <circle cx="72" cy="440" r="18" fill="${corner}"/>
  <circle cx="440" cy="440" r="18" fill="${corner}"/>
  <path d="M180 40 h152" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
  <text x="256" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="${C.sauce}">${title}</text>
</svg>`
}

function bg(top: string, bottom: string, motif: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${top}"/>
      <stop offset="100%" stop-color="${bottom}"/>
    </linearGradient>
  </defs>
  <rect width="720" height="1280" fill="url(#bg)"/>
  ${motif}
  <circle cx="120" cy="180" r="60" fill="${C.blush}" opacity="0.25"/>
  <circle cx="600" cy="980" r="90" fill="${C.caramel}" opacity="0.18"/>
</svg>`
}

// --- icons ---
write(
  'ico/ico_home.svg',
  ico(
    C.blush,
    `<path d="M64 36 L96 62 V96 H72 V76 H56 V96 H32 V62 Z" fill="${C.sauce}"/>
     <circle cx="64" cy="54" r="6" fill="${C.gold}"/>`,
  ),
)
write(
  'ico/ico_settings.svg',
  ico(
    C.sky,
    `<circle cx="64" cy="64" r="18" fill="none" stroke="${C.sauce}" stroke-width="8"/>
     <circle cx="64" cy="64" r="8" fill="${C.gold}"/>
     <g fill="${C.sauce}">
       <rect x="60" y="22" width="8" height="16" rx="2"/>
       <rect x="60" y="90" width="8" height="16" rx="2"/>
       <rect x="22" y="60" width="16" height="8" rx="2"/>
       <rect x="90" y="60" width="16" height="8" rx="2"/>
     </g>`,
  ),
)
write(
  'ico/ico_back.svg',
  ico(
    C.cream,
    `<path d="M78 34 L42 64 L78 94" fill="none" stroke="${C.sauce}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  ),
)
write(
  'ico/ico_gift.svg',
  ico(
    C.caramel,
    `<rect x="36" y="58" width="56" height="40" rx="6" fill="${C.sauce}"/>
     <rect x="34" y="48" width="60" height="14" rx="4" fill="${C.gold}"/>
     <rect x="60" y="48" width="8" height="50" fill="${C.blush}"/>
     <path d="M64 48 C64 34 48 34 48 46 C48 54 64 54 64 48 C64 54 80 54 80 46 C80 34 64 34 64 48" fill="${C.blush}"/>`,
  ),
)

// --- frames ---
write('frame/frame_cream.svg', frame(C.caramel, C.blush, '甜面'))
write('frame/frame_gold.svg', frame(C.gold, C.gold, '将印'))
write('frame/frame_sauce.svg', frame(C.sauce, C.caramel, '小山'))

// --- backgrounds ---
write(
  'bg/bg_hall.svg',
  bg(
    '#FFF3E6',
    '#E8C9A8',
    `<text x="360" y="240" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="${C.sauce}" opacity="0.2">甜面将</text>
     <path d="M200 700 Q360 620 520 700 T720 700" fill="none" stroke="${C.caramel}" stroke-width="6" opacity="0.3"/>`,
  ),
)
write(
  'bg/bg_settle.svg',
  bg(
    '#3D2A33',
    C.dusk,
    `<circle cx="360" cy="320" r="70" fill="${C.gold}" opacity="0.35"/>
     <text x="360" y="560" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="${C.cream}" opacity="0.5">结算</text>`,
  ),
)

// --- panel ---
write(
  'panel/panel_card.svg',
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320">
  <defs>
    <linearGradient id="p" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${C.foam}"/>
      <stop offset="100%" stop-color="${C.cream}"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="624" height="304" rx="32" fill="url(#p)" stroke="${C.caramel}" stroke-width="6"/>
  <rect x="28" y="28" width="584" height="264" rx="24" fill="${C.blush}" opacity="0.12"/>
</svg>`,
)

// --- character parts (girl) ---
write(
  'character/part_head.svg',
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <ellipse cx="128" cy="140" rx="70" ry="78" fill="#F3C7A6"/>
  <path d="M58 120 C70 40 186 40 198 120 L180 100 C140 60 100 70 76 100 Z" fill="${C.ink}"/>
  <path d="M70 110 C100 70 160 70 186 110" fill="${C.sauce}"/>
  <circle cx="100" cy="140" r="8" fill="${C.ink}"/>
  <circle cx="156" cy="140" r="8" fill="${C.ink}"/>
  <path d="M112 168 Q128 180 144 168" fill="none" stroke="${C.sauce}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="88" cy="156" r="8" fill="${C.blush}" opacity="0.7"/>
  <circle cx="168" cy="156" r="8" fill="${C.blush}" opacity="0.7"/>
</svg>`,
)
write(
  'character/part_body.svg',
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="320" viewBox="0 0 256 320">
  <ellipse cx="128" cy="70" rx="36" ry="28" fill="#F3C7A6"/>
  <path d="M70 90 L186 90 L200 250 Q128 280 56 250 Z" fill="${C.cream}" stroke="${C.caramel}" stroke-width="4"/>
  <rect x="100" y="90" width="56" height="40" rx="8" fill="#F3C7A6"/>
</svg>`,
)
write(
  'character/cloth_dress.svg',
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="320" viewBox="0 0 256 320">
  <path d="M78 100 L178 100 L210 260 Q128 300 46 260 Z" fill="${C.blush}" stroke="${C.sauce}" stroke-width="4"/>
  <path d="M96 140 Q128 160 160 140" fill="none" stroke="${C.foam}" stroke-width="3"/>
  <circle cx="128" cy="120" r="6" fill="${C.gold}"/>
</svg>`,
)

// --- perler ---
const beadColors = [C.sauce, C.caramel, C.gold, C.blush, C.leaf, C.ink]
let beads = ''
for (let r = 0; r < 12; r++) {
  for (let c = 0; c < 12; c++) {
    const inHeart =
      Math.pow(c - 6, 2) / 18 + Math.pow(r - 5 - Math.abs(c - 6) * 0.15, 2) / 14 < 1 && r > 2
    if (!inHeart) continue
    const col = beadColors[(r + c) % beadColors.length]
    beads += `<circle cx="${16 + c * 20}" cy="${16 + r * 20}" r="8" fill="${col}"/>`
  }
}
write(
  'perler/perler_heart.svg',
  `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <rect width="256" height="256" fill="${C.foam}"/>
  ${beads}
</svg>`,
)

console.log('\n✅ 官方皮肤 SVG 已生成 →', outRoot)
