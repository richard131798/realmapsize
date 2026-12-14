#!/usr/bin/env node
/**
 * Generates clean, Natural Earth 50m/110m + US Atlas 10m simplified polygons
 * for all 46 RealMapSize territories AND the real country-border world basemap.
 *
 * Output: src/data/geo-polygons.ts (imported by src/data/territories.ts)
 * Keeps bundle lightweight (~40-100 vertices per territory, ~10-25 per basemap country).
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import * as topojson from 'topojson-client';

const require = createRequire(import.meta.url);
const w50 = require('world-atlas/countries-50m.json');
const w110 = require('world-atlas/countries-110m.json');
const us10 = require('us-atlas/states-10m.json');

const fc50 = topojson.feature(w50, w50.objects.countries);
const fc110 = topojson.feature(w110, w110.objects.countries);
const fcus = topojson.feature(us10, us10.objects.states);

const RAD = Math.PI / 180;
const EARTH_R = 6371.0088; // km

/** Spherical polygon area in km² (excess formula) */
function ringAreaKm2(ring) {
  if (!ring || ring.length < 4) return 0;
  let total = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [lon1, lat1] = ring[i];
    const [lon2, lat2] = ring[i + 1];
    total += (lon2 - lon1) * RAD * (2 + Math.sin(lat1 * RAD) + Math.sin(lat2 * RAD));
  }
  return Math.abs((total * EARTH_R * EARTH_R) / 2);
}

/** Ring centroid (average lon/lat) */
function ringCenter(ring) {
  let sx = 0, sy = 0;
  const n = ring.length > 1 ? ring.length - 1 : ring.length;
  for (let i = 0; i < n; i++) {
    sx += ring[i][0];
    sy += ring[i][1];
  }
  return [sx / n, sy / n];
}

/** Perpendicular distance in equirectangular degrees (cos-weighted lon) */
function ptLineDist(pt, a, b, cosLat) {
  const px = pt[0] * cosLat, py = pt[1];
  const ax = a[0] * cosLat, ay = a[1];
  const bx = b[0] * cosLat, by = b[1];
  const dx = bx - ax, dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-12) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/** Douglas-Peucker simplification on an open coordinate list */
function dpOpen(pts, eps, cosLat) {
  if (pts.length <= 2) return pts;
  let maxD = -1;
  let idx = 0;
  const first = pts[0];
  const last = pts[pts.length - 1];
  for (let i = 1; i < pts.length - 1; i++) {
    const d = ptLineDist(pts[i], first, last, cosLat);
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD > eps) {
    const left = dpOpen(pts.slice(0, idx + 1), eps, cosLat);
    const right = dpOpen(pts.slice(idx), eps, cosLat);
    return left.slice(0, -1).concat(right);
  }
  return [first, last];
}

/** Simplify a closed ring cleanly to target vertex budget */
function simplifyClosedRing(ring, targetMaxPts, minPts = 5) {
  // Remove closing duplicate for open DP
  const open =
    ring.length > 1 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]
      ? ring.slice(0, -1)
      : ring.slice();
  if (open.length <= targetMaxPts) {
    return open.concat([open[0]]);
  }
  const [, cLat] = ringCenter(ring);
  const cosLat = Math.max(0.2, Math.cos(cLat * RAD));

  // Split at the two farthest vertices to avoid artificial seam pinching
  let fIdx = 0;
  let maxDist = -1;
  for (let i = 1; i < open.length; i++) {
    const d = Math.hypot((open[i][0] - open[0][0]) * cosLat, open[i][1] - open[0][1]);
    if (d > maxDist) {
      maxDist = d;
      fIdx = i;
    }
  }
  const half1 = open.slice(0, fIdx + 1);
  const half2 = open.slice(fIdx).concat([open[0]]);

  // Binary search epsilon to land close to targetMaxPts
  let lo = 0.001;
  let hi = 4.0;
  let best = open;
  for (let iter = 0; iter < 24; iter++) {
    const mid = (lo + hi) / 2;
    const s1 = dpOpen(half1, mid, cosLat);
    const s2 = dpOpen(half2, mid, cosLat);
    const merged = s1.slice(0, -1).concat(s2.slice(0, -1));
    if (merged.length > targetMaxPts) {
      lo = mid;
    } else {
      best = merged;
      hi = mid;
    }
  }
  if (best.length < minPts) {
    // Fallback uniform subsample
    const step = Math.max(1, Math.floor(open.length / Math.max(minPts, targetMaxPts)));
    best = [];
    for (let i = 0; i < open.length; i += step) best.push(open[i]);
  }
  return best.concat([best[0]]);
}

function roundRing(ring, decimals = 2) {
  const m = Math.pow(10, decimals);
  const out = [];
  for (const [lon, lat] of ring) {
    const rLon = Math.round(lon * m) / m;
    const rLat = Math.round(Math.max(-84.5, Math.min(84.5, lat)) * m) / m;
    if (!out.length || out[out.length - 1][0] !== rLon || out[out.length - 1][1] !== rLat) {
      out.push([rLon, rLat]);
    }
  }
  if (out.length >= 3 && (out[0][0] !== out[out.length - 1][0] || out[0][1] !== out[out.length - 1][1])) {
    out.push([out[0][0], out[0][1]]);
  }
  return out;
}

/** Unwrap a ring that crosses the antimeridian (±180°) continuously in longitude */
function unwrapAntimeridianRing(ring) {
  let hasJump = false;
  for (let i = 1; i < ring.length; i++) {
    if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) {
      hasJump = true;
      break;
    }
  }
  if (!hasJump) return ring;
  // Walk sequentially so only vertices across the ±180° seam shift (never shifting Portugal -9°!)
  const out = [[ring[0][0], ring[0][1]]];
  let offset = 0;
  for (let i = 1; i < ring.length; i++) {
    const prevLon = ring[i - 1][0] + offset;
    let curLon = ring[i][0] + offset;
    if (curLon - prevLon > 180) {
      offset -= 360;
      curLon -= 360;
    } else if (curLon - prevLon < -180) {
      offset += 360;
      curLon += 360;
    }
    out.push([curLon, ring[i][1]]);
  }
  // Ensure majority sits inside [-180, 195]
  const avg = out.reduce((s, p) => s + p[0], 0) / out.length;
  if (avg < -180) return out.map(([lon, lat]) => [lon + 360, lat]);
  if (avg > 180) return out.map(([lon, lat]) => [lon - 360, lat]);
  return out;
}

/** Sutherland-Hodgman clip of a closed ring against lon <= maxLon (for European Russia up to Ural Mountains 60°E) */
function clipRingMaxLon(ring, maxLon) {
  const open =
    ring.length > 1 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]
      ? ring.slice(0, -1)
      : ring.slice();
  const out = [];
  for (let i = 0; i < open.length; i++) {
    const cur = open[i];
    const prev = open[(i + open.length - 1) % open.length];
    const curIn = cur[0] <= maxLon;
    const prevIn = prev[0] <= maxLon;
    if (curIn !== prevIn) {
      const t = (maxLon - prev[0]) / (cur[0] - prev[0]);
      out.push([maxLon, prev[1] + t * (cur[1] - prev[1])]);
    }
    if (curIn) out.push(cur);
  }
  if (out.length >= 3) out.push(out[0]);
  return out;
}

/** Extract outer rings from GeoJSON Polygon or MultiPolygon, cleanly unwrapping antimeridian crossings */
function extractOuterRings(geom) {
  const raw = [];
  if (geom.type === 'Polygon') {
    if (geom.coordinates[0]) raw.push(geom.coordinates[0]);
  } else if (geom.type === 'MultiPolygon') {
    for (const poly of geom.coordinates) {
      if (poly[0]) raw.push(poly[0]);
    }
  }
  return raw.filter((ring) => ring.length >= 4).map(unwrapAntimeridianRing);
}

/**
 * Select and simplify rings for a territory given a total vertex budget.
 * Supports optional filterFn (e.g., metropolitan France) and mustIncludePredicates (e.g., Hawaii, Okinawa, Sakhalin).
 */
function buildTerritoryPolygons(rings, opts = {}) {
  const {
    totalBudget = 72,
    maxRings = 6,
    minAreaRatio = 0.004,
    filterFn = null,
    mustInclude = [],
  } = opts;

  let filtered = filterFn ? rings.filter((r) => filterFn(ringCenter(r), r)) : rings.slice();
  const scored = filtered.map((ring) => ({
    ring,
    area: ringAreaKm2(ring),
    center: ringCenter(ring),
  }));
  scored.sort((a, b) => b.area - a.area);
  if (!scored.length) return [];

  const totalArea = scored.reduce((s, x) => s + x.area, 0);
  const picked = [];
  const used = new Set();

  // Always pick largest ring first
  picked.push(scored[0]);
  used.add(0);

  // Pick any must-include islands (e.g. Hawaii, Okinawa, Vancouver Island, Newfoundland, Sakhalin)
  for (const pred of mustInclude) {
    const idx = scored.findIndex((item, i) => !used.has(i) && pred(item.center, item.area));
    if (idx !== -1) {
      picked.push(scored[idx]);
      used.add(idx);
    }
  }

  // Fill remaining ring slots by area
  for (let i = 1; i < scored.length && picked.length < maxRings; i++) {
    if (used.has(i)) continue;
    if (scored[i].area / totalArea >= minAreaRatio || picked.length < 2) {
      if (scored[i].area >= 250) {
        picked.push(scored[i]);
        used.add(i);
      }
    }
  }

  // Allocate vertex budget proportionally to sqrt(area) so major islands stay crisp
  const weights = picked.map((p) => Math.sqrt(Math.max(p.area, 1500)));
  const wSum = weights.reduce((s, w) => s + w, 0);

  const outRings = picked.map((p, idx) => {
    const share = Math.max(7, Math.min(totalBudget - (picked.length - 1) * 6, Math.round((weights[idx] / wSum) * totalBudget)));
    return roundRing(simplifyClosedRing(p.ring, share, 6), 2);
  });

  return outRings.filter((r) => r.length >= 4);
}

const COUNTRY_CONFIGS = {
  usa: {
    id50: '840',
    totalBudget: 96,
    maxRings: 6,
    // Exclude far-flung Pacific territories & eastern hemisphere Aleutians
    filterFn: ([lon, lat]) => lon < -64 && lon > -170 && lat > 18,
    mustInclude: [
      // Hawaii (Big Island / main chain)
      ([lon, lat]) => lon < -154 && lon > -161 && lat > 18.5 && lat < 22.5,
      // Alaska mainland
      ([lon, lat]) => lon < -130 && lat > 54,
    ],
  },
  china: {
    id50: '156',
    totalBudget: 80,
    maxRings: 3,
    mustInclude: [([lon, lat]) => lon > 108 && lon < 112 && lat > 18 && lat < 20.5], // Hainan
  },
  russia: {
    id50: '643',
    totalBudget: 96,
    maxRings: 6,
    // Keep Eastern Hemisphere mainland + Sakhalin + Novaya Zemlya + Kaliningrad (skip antimeridian < 0)
    filterFn: ([lon]) => lon > 18,
    mustInclude: [
      // Sakhalin
      ([lon, lat]) => lon > 141 && lon < 145 && lat > 45 && lat < 55,
      // Novaya Zemlya
      ([lon, lat]) => lon > 50 && lon < 70 && lat > 70 && lat < 78,
    ],
  },
  india: { id50: '356', totalBudget: 72, maxRings: 2 },
  brazil: { id50: '076', totalBudget: 76, maxRings: 2 },
  australia: {
    id50: '036',
    totalBudget: 76,
    maxRings: 3,
    filterFn: ([lon, lat]) => lon > 110 && lon < 156 && lat > -45 && lat < -9,
    mustInclude: [([lon, lat]) => lon > 144 && lon < 149 && lat < -40], // Tasmania
  },
  canada: {
    id50: '124',
    totalBudget: 96,
    maxRings: 8,
    mustInclude: [
      // Newfoundland
      ([lon, lat]) => lon > -60 && lon < -52 && lat > 46 && lat < 52,
      // Vancouver Island
      ([lon, lat]) => lon < -123 && lon > -129 && lat > 48 && lat < 51.5,
      // Baffin Island
      ([lon, lat]) => lon > -85 && lon < -61 && lat > 62 && lat < 74,
    ],
  },
  greenland: { id50: '304', totalBudget: 76, maxRings: 2 },
  japan: {
    id50: '392',
    totalBudget: 84,
    maxRings: 6,
    mustInclude: [
      // Hokkaido
      ([lon, lat]) => lat > 41.3,
      // Kyushu
      ([lon, lat]) => lon < 132.5 && lat > 30.8 && lat < 34,
      // Shikoku
      ([lon, lat]) => lon > 132 && lon < 135 && lat > 32.5 && lat < 34.4,
      // Okinawa
      ([lon, lat]) => lon > 127 && lon < 129 && lat > 25.8 && lat < 27.2,
    ],
  },
  uk: {
    id50: '826',
    totalBudget: 70,
    maxRings: 3,
    filterFn: ([lon, lat]) => lon > -10 && lon < 3 && lat > 49 && lat < 61,
    mustInclude: [([lon, lat]) => lon < -5.3 && lat > 53.8 && lat < 55.4], // Northern Ireland
  },
  france: {
    id50: '250',
    totalBudget: 64,
    maxRings: 2,
    filterFn: ([lon, lat]) => lon > -6 && lon < 10 && lat > 41 && lat < 52, // Metropolitan France + Corsica
    mustInclude: [([lon, lat]) => lon > 8.4 && lat < 43.2], // Corsica
  },
  germany: { id50: '276', totalBudget: 62, maxRings: 2 },
  italy: {
    id50: '380',
    totalBudget: 70,
    maxRings: 3,
    mustInclude: [
      ([lon, lat]) => lon > 12 && lon < 16 && lat < 38.5, // Sicily
      ([lon, lat]) => lon > 8 && lon < 10 && lat < 41.5, // Sardinia
    ],
  },
  spain: {
    id50: '724',
    totalBudget: 62,
    maxRings: 2,
    filterFn: ([lon, lat]) => lon > -10 && lat > 35.5, // Mainland + Balearics
  },
  mexico: { id50: '484', totalBudget: 72, maxRings: 2 },
  indonesia: {
    id50: '360',
    totalBudget: 94,
    maxRings: 6,
    minAreaRatio: 0.02,
    mustInclude: [
      ([lon, lat]) => lon < 106 && lat > -6 && lat < 6, // Sumatra
      ([lon, lat]) => lon > 105 && lon < 115 && lat < -5.8, // Java
      ([lon, lat]) => lon > 108 && lon < 119 && lat > -4.5 && lat < 4.5, // Borneo
      ([lon, lat]) => lon > 118.5 && lon < 126 && lat > -6 && lat < 2, // Sulawesi
      ([lon, lat]) => lon > 130, // Papua
    ],
  },
  egypt: { id50: '818', totalBudget: 50, maxRings: 1 },
  'south-africa': { id50: '710', totalBudget: 60, maxRings: 1 },
  argentina: { id50: '032', totalBudget: 66, maxRings: 2 },
  'south-korea': {
    id50: '410',
    totalBudget: 56,
    maxRings: 2,
    mustInclude: [([lon, lat]) => lat < 33.8], // Jeju
  },
  ukraine: { id50: '804', totalBudget: 62, maxRings: 1 },
  poland: { id50: '616', totalBudget: 56, maxRings: 1 },
  turkey: { id50: '792', totalBudget: 62, maxRings: 2 },
  'saudi-arabia': { id50: '682', totalBudget: 58, maxRings: 1 },
  nigeria: { id50: '566', totalBudget: 56, maxRings: 1 },
  kenya: { id50: '404', totalBudget: 52, maxRings: 1 },
  'new-zealand': {
    id50: '554',
    totalBudget: 64,
    maxRings: 2,
    filterFn: ([lon, lat]) => lon > 165 && lat > -48 && lat < -33,
  },
  sweden: { id50: '752', totalBudget: 64, maxRings: 2 },
  norway: {
    id50: '578',
    totalBudget: 74,
    maxRings: 2,
    filterFn: ([, lat]) => lat < 72, // Mainland Norway (matches 385,207 km²)
  },
  iceland: { id50: '352', totalBudget: 54, maxRings: 1 },
  vietnam: { id50: '704', totalBudget: 64, maxRings: 1 },
  thailand: { id50: '764', totalBudget: 62, maxRings: 1 },
  philippines: {
    id50: '608',
    totalBudget: 74,
    maxRings: 5,
    minAreaRatio: 0.03,
  },
  colombia: { id50: '170', totalBudget: 60, maxRings: 1 },
  peru: { id50: '604', totalBudget: 58, maxRings: 1 },
  chile: {
    id50: '152',
    totalBudget: 74,
    maxRings: 3,
    filterFn: ([lon]) => lon > -80, // Skip Easter Island
  },
  madagascar: { id50: '450', totalBudget: 54, maxRings: 1 },
  mongolia: { id50: '496', totalBudget: 56, maxRings: 1 },
  kazakhstan: { id50: '398', totalBudget: 66, maxRings: 1 },
  'dr-congo': { id50: '180', totalBudget: 60, maxRings: 1 },
  iran: { id50: '364', totalBudget: 62, maxRings: 1 },
};

const US_STATE_CONFIGS = {
  texas: { name: 'Texas', totalBudget: 64, maxRings: 1 },
  california: { name: 'California', totalBudget: 58, maxRings: 1 },
  alaska: {
    name: 'Alaska',
    totalBudget: 80,
    maxRings: 3,
    filterFn: ([lon]) => lon < -129 && lon > -170,
  },
};

// African & European ISO numeric codes in countries-110m.json for merged continental polygons
const AFRICA_IDS = new Set([
  '012','024','072','854','108','120','140','148','178','180','384','262','818',
  '226','232','231','266','270','288','324','624','404','426','430','434','450',
  '454','466','478','504','508','516','562','566','646','686','694','706','710',
  '728','729','748','834','768','788','800','732','894','716','-99', // Somaliland handled by lon/lat below
]);

const EUROPE_IDS = new Set([
  '008','040','112','056','070','100','191','203','208','233','246','250','276',
  '300','348','352','372','380','428','440','442','807','498','499','528','578',
  '616','620','642','688','703','705','724','752','756','804','826',
]);

const geoById = {};

// 1. Countries from 50m
for (const [slug, cfg] of Object.entries(COUNTRY_CONFIGS)) {
  const feat = fc50.features.find((f) => f.id === cfg.id50);
  if (!feat) throw new Error(`Missing 50m feature for ${slug} (${cfg.id50})`);
  const rings = extractOuterRings(feat.geometry);
  geoById[slug] = buildTerritoryPolygons(rings, cfg);
}

// 2. US States from 10m
for (const [slug, cfg] of Object.entries(US_STATE_CONFIGS)) {
  const feat = fcus.features.find((f) => f.properties.name === cfg.name);
  if (!feat) throw new Error(`Missing US state feature for ${slug}`);
  const rings = extractOuterRings(feat.geometry);
  geoById[slug] = buildTerritoryPolygons(rings, cfg);
}

// 3. Africa merged from 110m
{
  const geoms = w110.objects.countries.geometries.filter((g) => {
    if (g.id === '732' || AFRICA_IDS.has(g.id)) {
      if (g.id === '-99') return g.properties && g.properties.name === 'Somaliland';
      return true;
    }
    return false;
  });
  const merged = topojson.merge(w110, geoms);
  const rings = extractOuterRings(merged);
  geoById.africa = buildTerritoryPolygons(rings, {
    totalBudget: 86,
    maxRings: 2,
    mustInclude: [([lon, lat]) => lon > 43 && lat < -11], // Madagascar
  });
}

// 4. Europe merged from 110m (mainland + European Russia up to Urals 60°E + Scandinavia + UK/Ireland)
{
  const geoms = w110.objects.countries.geometries.filter((g) => EUROPE_IDS.has(g.id) || g.id === '643');
  const merged = topojson.merge(w110, geoms);
  const rings = extractOuterRings(merged)
    .map((r) => clipRingMaxLon(r, 60.0))
    .filter((r) => {
      if (r.length < 4) return false;
      const [lon, lat] = ringCenter(r);
      return lon > -26 && lon < 60.5 && lat > 34 && lat < 72;
    });
  geoById.europe = buildTerritoryPolygons(rings, {
    totalBudget: 96,
    maxRings: 5,
    minAreaRatio: 0.015,
  });
}

// 5. Real Country-Border Basemap from 110m (all countries except Antarctica, 10-25 vertices per polygon)
const basemapPolygons = [];
for (const feat of fc110.features) {
  if (feat.id === '010') continue; // Skip Antarctica
  const rings = extractOuterRings(feat.geometry);
  // Keep meaningful polygons per country (skip tiny < 6000 km² specks unless it's a small nation's only ring)
  const scored = rings
    .map((ring) => ({ ring, area: ringAreaKm2(ring) }))
    .sort((a, b) => b.area - a.area);
  for (let i = 0; i < scored.length; i++) {
    const { ring, area } = scored[i];
    if (i > 0 && area < 22000) continue;
    if (i > 4) break;
    const budget = area > 2_000_000 ? 24 : area > 500_000 ? 18 : area > 120_000 ? 14 : 10;
    const simp = roundRing(simplifyClosedRing(ring, budget, 5), 1);
    if (simp.length >= 4) basemapPolygons.push(simp);
  }
}

// Audit & print stats
const totalTerrVerts = Object.values(geoById).reduce(
  (sum, rings) => sum + rings.reduce((s, r) => s + r.length, 0),
  0,
);
const totalBaseVerts = basemapPolygons.reduce((s, r) => s + r.length, 0);

console.log(`Generated ${Object.keys(geoById).length} territories (${totalTerrVerts} verts) + ${basemapPolygons.length} basemap country polygons (${totalBaseVerts} verts)`);
for (const [id, rings] of Object.entries(geoById)) {
  const verts = rings.reduce((s, r) => s + r.length, 0);
  const geomArea = Math.round(rings.reduce((s, r) => s + ringAreaKm2(r), 0));
  console.log(`  ${id.padEnd(14)} rings=${rings.length} verts=${String(verts).padStart(3)} geomArea=${geomArea.toLocaleString('en-US')} km²`);
}

// Write src/data/geo-polygons.ts
const outPath = path.resolve(process.cwd(), 'src/data/geo-polygons.ts');
const content = `// Auto-generated by scripts/gen-natural-earth.mjs from Natural Earth 50m/110m + US Atlas 10m
// Do not hand-edit coordinate arrays; re-run \`node scripts/gen-natural-earth.mjs\`.

export const TERRITORY_POLYGONS: Record<string, [number, number][][]> = ${JSON.stringify(geoById)};

export const WORLD_BASEMAP_COUNTRY_POLYGONS: [number, number][][] = ${JSON.stringify(basemapPolygons)};
`;

fs.writeFileSync(outPath, content, 'utf8');
console.log(`Wrote ${outPath} (${(Buffer.byteLength(content) / 1024).toFixed(1)} KB raw)`);
