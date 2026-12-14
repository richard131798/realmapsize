#!/usr/bin/env node
/**
 * Generate bespoke Cartographic Atlas Parchment visual assets for RealMapSize:
 *   - public/og-cover.png (1200x630, >=15KB)
 *   - public/brand-icon-512.png (512x512, bold geometric compass/globe, zero tiny text)
 *   - public/favicon.ico (32x32 PNG-in-ICO)
 *   - public/og/og-daily.png (1200x630)
 *   - public/og/og-flags.png (1200x630)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');
const ogDir = path.join(publicDir, 'og');
fs.mkdirSync(ogDir, { recursive: true });

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSvgToPng(svg, width, height, outPath) {
  execFileSync('rsvg-convert', ['-w', String(width), '-h', String(height), '-f', 'png', '-o', outPath], {
    input: svg,
  });
  const sz = fs.statSync(outPath).size;
  console.log(`Generated ${path.relative(projectRoot, outPath)} (${(sz / 1024).toFixed(1)} KB)`);
  return sz;
}

function writePngAsIco(pngBuf, outIcoPath) {
  // Modern Windows/macOS/browser ICO format supporting embedded 32x32 PNG
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = 1 (icon)
  header.writeUInt16LE(1, 4); // count = 1 image
  header.writeUInt8(32, 6); // width
  header.writeUInt8(32, 7); // height
  header.writeUInt8(0, 8); // color palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(pngBuf.length, 14); // size of PNG data
  header.writeUInt32LE(22, 18); // offset to PNG data
  const ico = Buffer.concat([header, pngBuf]);
  fs.writeFileSync(outIcoPath, ico);
  console.log(`Generated ${path.relative(projectRoot, outIcoPath)} (${ico.length} B)`);
}

function buildOgFrame({ badge, badgeBg, badgeColor, title1, title2, sub1, sub2, chips, rightVisual }) {
  let cx = 74;
  const chipsSvg = chips
    .map((label) => {
      const w = Math.max(120, label.length * 10 + 34);
      const x = cx;
      cx += w + 12;
      return `
        <rect x="${x}" y="472" width="${w}" height="38" rx="8" fill="#F4EDE0" stroke="#E4DCCB" stroke-width="1.5" />
        <text x="${x + w / 2}" y="496" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="14" font-weight="700" fill="#0F3D5E">${esc(label)}</text>
      `;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="minorGrid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#0F3D5E" stroke-opacity="0.065" stroke-width="1" />
    </pattern>
    <pattern id="majorGrid" width="140" height="140" patternUnits="userSpaceOnUse">
      <rect width="140" height="140" fill="url(#minorGrid)" />
      <path d="M 140 0 L 0 0 0 140" fill="none" stroke="#0F3D5E" stroke-opacity="0.11" stroke-width="1.3" />
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="#FBF7EE" />
  <rect width="1200" height="630" fill="url(#majorGrid)" />

  <rect x="0" y="0" width="1200" height="7" fill="#0F3D5E" />
  <rect x="820" y="0" width="380" height="7" fill="#C84B31" />

  <!-- Parchment Plate Frame -->
  <rect x="34" y="34" width="1132" height="562" rx="16" fill="#FFFFFF" stroke="#0F3D5E" stroke-width="2.2" />
  <rect x="42" y="42" width="1116" height="546" rx="12" fill="none" stroke="#E4DCCB" stroke-width="1.4" />

  <!-- Right Cartographic Stage Panel -->
  <rect x="646" y="64" width="490" height="502" rx="12" fill="#E8F0F5" stroke="#D2C8B3" stroke-width="1.6" />
  <rect x="646" y="64" width="490" height="502" rx="12" fill="url(#minorGrid)" />

  <!-- Brand Lockup -->
  <rect x="74" y="68" width="48" height="48" rx="10" fill="#0F3D5E" />
  <circle cx="98" cy="92" r="15" fill="none" stroke="#FBF7EE" stroke-width="2" />
  <ellipse cx="98" cy="92" rx="7" ry="15" fill="none" stroke="#FBF7EE" stroke-opacity="0.7" stroke-width="1.5" />
  <line x1="83" y1="92" x2="113" y2="92" stroke="#C84B31" stroke-width="2.2" />
  <text x="136" y="95" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#1A222C">RealMapSize</text>
  <text x="136" y="114" font-family="Menlo, Monaco, monospace" font-size="11" font-weight="700" letter-spacing="1.4" fill="#5A6572">CARTOGRAPHIC TRUE-SCALE ATLAS</text>

  <!-- Context Pill -->
  <rect x="74" y="150" width="${Math.max(220, badge.length * 9.5 + 36)}" height="32" rx="16" fill="${badgeBg}" />
  <text x="${74 + Math.max(220, badge.length * 9.5 + 36) / 2}" y="171" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="12" font-weight="700" letter-spacing="0.8" fill="${badgeColor}">${esc(badge)}</text>

  <!-- Headline -->
  <text x="74" y="250" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#1A222C">${esc(title1)}</text>
  <text x="74" y="312" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#0F3D5E">${esc(title2)}</text>

  <!-- Subtitle -->
  <text x="74" y="368" font-family="Helvetica Neue, Arial, sans-serif" font-size="21" font-weight="500" fill="#5A6572">${esc(sub1)}</text>
  <text x="74" y="398" font-family="Helvetica Neue, Arial, sans-serif" font-size="21" font-weight="500" fill="#5A6572">${esc(sub2)}</text>

  ${chipsSvg}

  <line x1="74" y1="534" x2="610" y2="534" stroke="#E4DCCB" stroke-width="1.5" />
  <text x="74" y="562" font-family="Menlo, Monaco, monospace" font-size="15" font-weight="700" fill="#0F3D5E">realmapsize.com</text>
  <text x="242" y="562" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="600" fill="#5A6572">100% Free · 44 Territories · km² &amp; sq mi</text>

  ${rightVisual}
</svg>`;
}

// 1. Main og-cover.png — Africa vs Greenland true-scale revelation + compass rose
const mainRightVisual = `
  <!-- Latitude Parallels + Equator -->
  <line x1="646" y1="185" x2="1136" y2="185" stroke="#0F3D5E" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="5 5" />
  <line x1="646" y1="315" x2="1136" y2="315" stroke="#C84B31" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="7 5" />
  <line x1="646" y1="445" x2="1136" y2="445" stroke="#0F3D5E" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="5 5" />
  <text x="662" y="307" font-family="Menlo, Monaco, monospace" font-size="11" font-weight="700" fill="#C84B31">EQUATOR 0° · 1.00x SCALE</text>

  <!-- Stylized Africa True-Scale Silhouette -->
  <path d="M770 140 L842 132 L925 148 L968 182 L1022 246 L986 300 L976 378 L930 452 L884 480 L852 465 L830 398 L818 332 L784 295 L726 278 L704 235 L736 175 Z"
        fill="#0F3D5E" fill-opacity="0.26" stroke="#0F3D5E" stroke-width="3.5" />
  <!-- Madagascar -->
  <path d="M1018 380 L1034 392 L1022 442 L1005 438 Z" fill="#0F3D5E" fill-opacity="0.26" stroke="#0F3D5E" stroke-width="2.5" />

  <!-- True-Scale Greenland Overlaid inside Africa (1/14th area!) -->
  <path d="M846 210 L876 204 L896 226 L888 264 L866 294 L848 272 L838 236 Z"
        fill="#C84B31" fill-opacity="0.58" stroke="#C84B31" stroke-width="3" />

  <!-- Compass Rose Top Right -->
  <g transform="translate(1078, 122)">
    <circle cx="0" cy="0" r="28" fill="#FBF7EE" stroke="#0F3D5E" stroke-width="1.8" />
    <polygon points="0,-24 6,0 0,-6 -6,0" fill="#C84B31" />
    <polygon points="0,24 6,0 0,6 -6,0" fill="#0F3D5E" />
    <polygon points="24,0 0,6 6,0 0,-6" fill="#0F3D5E" />
    <polygon points="-24,0 0,6 -6,0 0,-6" fill="#0F3D5E" />
  </g>

  <!-- Callout Cards -->
  <rect x="668" y="84" width="248" height="44" rx="8" fill="#0F3D5E" />
  <text x="792" y="104" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="13" font-weight="700" fill="#FBF7EE">AFRICA = 14.0x GREENLAND</text>
  <text x="792" y="120" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="10" fill="#D5E5F0">30.37M km² vs 2.17M km²</text>

  <rect x="668" y="502" width="446" height="44" rx="8" fill="#FFFFFF" stroke="#E4DCCB" stroke-width="1.5" />
  <text x="891" y="529" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="13" font-weight="700" fill="#14532D">REAL cos(lat) MERCATOR RESCALING · LIVE STAGE</text>
`;

const ogCoverSvg = buildOgFrame({
  badge: '1:1 MERCATOR TRUE-SCALE COMPARATOR',
  badgeBg: '#FDF1ED',
  badgeColor: '#C84B31',
  title1: 'True Country Size',
  title2: '& Mercator Atlas',
  sub1: 'Drag 44 countries and US states north or south',
  sub2: 'to compare real land area without distortion.',
  chips: ['44 Territories', '9:16 Posters', '8 Languages'],
  rightVisual: mainRightVisual,
});
renderSvgToPng(ogCoverSvg, 1200, 630, path.join(publicDir, 'og-cover.png'));

// 2. og-daily.png — Daily Atlas Duel
const dailyRightVisual = `
  <rect x="678" y="92" width="426" height="292" rx="12" fill="#FBF7EE" stroke="#E4DCCB" stroke-width="2" />
  <text x="891" y="124" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="12" font-weight="700" fill="#0F3D5E">MYSTERY TRUE-SCALE SILHOUETTE · ROUND 3/5</text>

  <!-- Undistorted Japan Silhouette -->
  <path d="M936 146 L962 158 L948 186 L928 178 Z" fill="#0F3D5E" fill-opacity="0.32" stroke="#0F3D5E" stroke-width="3" />
  <path d="M924 192 L936 228 L912 276 L868 302 L832 296 L856 266 L898 242 L912 204 Z" fill="#0F3D5E" fill-opacity="0.32" stroke="#0F3D5E" stroke-width="3" />
  <path d="M824 304 L848 312 L834 344 L812 336 Z" fill="#0F3D5E" fill-opacity="0.32" stroke="#0F3D5E" stroke-width="3" />
  <circle cx="892" cy="248" r="28" fill="#C84B31" />
  <text x="892" y="261" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="700" fill="#FFFFFF">?</text>

  <!-- 5-Tile Scorecard Row -->
  <g transform="translate(716, 412)">
    <rect x="0" y="0" width="44" height="44" rx="8" fill="#14532D" />
    <rect x="56" y="0" width="44" height="44" rx="8" fill="#14532D" />
    <rect x="112" y="0" width="44" height="44" rx="8" fill="#C84B31" />
    <rect x="168" y="0" width="44" height="44" rx="8" fill="#14532D" />
    <rect x="224" y="0" width="44" height="44" rx="8" fill="#14532D" />
    <text x="292" y="28" font-family="Menlo, Monaco, monospace" font-size="16" font-weight="700" fill="#1A222C">80/100</text>
  </g>

  <rect x="678" y="486" width="426" height="50" rx="10" fill="#0F3D5E" />
  <text x="891" y="517" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="14" font-weight="700" fill="#FBF7EE">UTC DAILY SEED · FRIEND DUEL LINKS</text>
`;

const ogDailySvg = buildOgFrame({
  badge: '5 DAILY ROUNDS · 00:00 UTC',
  badgeBg: '#FDF1ED',
  badgeColor: '#C84B31',
  title1: 'Daily Atlas Duel',
  title2: 'Beat Mercator Myths',
  sub1: '3 undistorted silhouettes + 2 true-area duels',
  sub2: 'every day with emoji streaks and friend challenges.',
  chips: ['5 Rounds', 'Emoji Card', 'Friend Duel'],
  rightVisual: dailyRightVisual,
});
renderSvgToPng(ogDailySvg, 1200, 630, path.join(ogDir, 'og-daily.png'));

// 3. og-flags.png — World Flag & True-Area Blitz
const flagsRightVisual = `
  <rect x="678" y="96" width="426" height="176" rx="12" fill="#FFFFFF" stroke="#0F3D5E" stroke-width="2" />
  <rect x="706" y="122" width="128" height="82" rx="6" fill="#FFFFFF" stroke="#E4DCCB" stroke-width="2" />
  <circle cx="770" cy="163" r="24" fill="#C84B31" />
  <text x="858" y="152" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#1A222C">Japan</text>
  <text x="858" y="182" font-family="Menlo, Monaco, monospace" font-size="15" font-weight="700" fill="#0F3D5E">377,975 km²</text>
  <text x="858" y="206" font-family="Menlo, Monaco, monospace" font-size="12" fill="#5A6572">36.2°N · +54% stretch</text>
  <rect x="706" y="224" width="370" height="26" rx="6" fill="#ECF5EE" />
  <text x="891" y="242" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="12" font-weight="700" fill="#14532D">1.55x LARGER THAN UNITED KINGDOM</text>

  <rect x="678" y="298" width="426" height="164" rx="12" fill="#FBF7EE" stroke="#C84B31" stroke-width="2" />
  <text x="706" y="334" font-family="Menlo, Monaco, monospace" font-size="12" font-weight="700" fill="#C84B31">WHICH HAS LARGER TRUE AREA?</text>
  <rect x="706" y="352" width="176" height="84" rx="8" fill="#FFFFFF" stroke="#E4DCCB" stroke-width="1.5" />
  <text x="794" y="388" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#1A222C">Madagascar</text>
  <text x="794" y="416" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="13" font-weight="700" fill="#14532D">587,041 km²</text>
  <rect x="900" y="352" width="176" height="84" rx="8" fill="#FFFFFF" stroke="#E4DCCB" stroke-width="1.5" />
  <text x="988" y="388" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#1A222C">France</text>
  <text x="988" y="416" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="13" font-weight="700" fill="#5A6572">551,695 km²</text>

  <rect x="678" y="486" width="426" height="50" rx="10" fill="#14532D" />
  <text x="891" y="517" text-anchor="middle" font-family="Menlo, Monaco, monospace" font-size="14" font-weight="700" fill="#FBF7EE">10-ROUND SPEED BLITZ · 44 TERRITORIES</text>
`;

const ogFlagsSvg = buildOgFrame({
  badge: '10-ROUND GEOGRAPHY BLITZ',
  badgeBg: '#ECF5EE',
  badgeColor: '#14532D',
  title1: 'World Flag &',
  title2: 'True-Area Blitz',
  sub1: 'Identify flags, capitals, and surprise land-area',
  sub2: 'winners across 44 countries and US states.',
  chips: ['Mixed Mode', 'Flags Only', 'Area Duels'],
  rightVisual: flagsRightVisual,
});
renderSvgToPng(ogFlagsSvg, 1200, 630, path.join(ogDir, 'og-flags.png'));

// 4. brand-icon-512.png — Bold geometric compass + globe mark, zero tiny text (>=10KB)
const brandIconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="oceanGrad" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#1A5782" />
      <stop offset="100%" stop-color="#0B2D47" />
    </radialGradient>
  </defs>
  <rect width="512" height="512" rx="96" fill="url(#oceanGrad)" />
  <rect x="26" y="26" width="460" height="460" rx="76" fill="none" stroke="#FBF7EE" stroke-opacity="0.22" stroke-width="6" />

  <!-- Crisp Globe Meridians & Parallels -->
  <circle cx="256" cy="256" r="168" fill="#FBF7EE" fill-opacity="0.08" stroke="#FBF7EE" stroke-width="14" />
  <ellipse cx="256" cy="256" rx="88" ry="168" fill="none" stroke="#FBF7EE" stroke-opacity="0.72" stroke-width="10" />
  <line x1="256" y1="88" x2="256" y2="424" stroke="#FBF7EE" stroke-opacity="0.45" stroke-width="8" />
  <path d="M108 176 Q256 206 404 176" fill="none" stroke="#FBF7EE" stroke-opacity="0.65" stroke-width="9" />
  <path d="M108 336 Q256 306 404 336" fill="none" stroke="#FBF7EE" stroke-opacity="0.65" stroke-width="9" />

  <!-- Bold Terracotta Equator Band -->
  <line x1="88" y1="256" x2="424" y2="256" stroke="#C84B31" stroke-width="16" stroke-linecap="round" />

  <!-- Geometric Compass Diamond Needle -->
  <polygon points="256,64 294,256 256,222 218,256" fill="#C84B31" stroke="#FBF7EE" stroke-width="6" stroke-linejoin="round" />
  <polygon points="256,448 294,256 256,290 218,256" fill="#FBF7EE" stroke="#0F3D5E" stroke-width="4" stroke-linejoin="round" />
  <circle cx="256" cy="256" r="24" fill="#FBF7EE" stroke="#0F3D5E" stroke-width="8" />
  <circle cx="256" cy="256" r="9" fill="#C84B31" />
</svg>`;
renderSvgToPng(brandIconSvg, 512, 512, path.join(publicDir, 'brand-icon-512.png'));

// 5. favicon.ico (32x32 PNG-in-ICO from brand icon)
const tmpFav32 = path.join(ogDir, '.tmp-fav32.png');
execFileSync('rsvg-convert', ['-w', '32', '-h', '32', '-f', 'png', '-o', tmpFav32], {
  input: brandIconSvg,
});
const favBuf = fs.readFileSync(tmpFav32);
fs.unlinkSync(tmpFav32);
writePngAsIco(favBuf, path.join(publicDir, 'favicon.ico'));
