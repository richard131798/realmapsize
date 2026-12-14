import type { McpToolDef } from '../../functions/api/_mcp';
import { SITE } from '../config/site';
import {
  TERRITORIES,
  TERRITORY_MAP,
  mercatorAreaInflation,
  mercatorLinearScale,
} from '../data/territories';
import { COMPARISON_MAP } from '../data/comparisons';

function findTerritory(query: string) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return undefined;
  const direct = TERRITORY_MAP.get(q);
  if (direct) return direct;
  return TERRITORIES.find(
    (t) =>
      t.name.toLowerCase() === q ||
      t.shortName.toLowerCase() === q ||
      t.iso.toLowerCase() === q ||
      t.name.toLowerCase().includes(q),
  );
}

export const SITE_MCP_QUERIES: string[] = [
  'Compare the true land area and Mercator distortion between two countries or US states (e.g. Japan vs California, Greenland vs Africa)',
  'Calculate exact Mercator linear scale sec(lat) and areal inflation sec^2(lat) at any geographic latitude',
  'Look up verified UN/World Bank land area, centroid latitude, and comparison links for 44 countries and US states',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'compare_country_sizes',
    title: 'Compare True Country & US State Sizes',
    description:
      'Compare true land area (km² & sq mi), exact size ratio, and relative Mercator distortion between any two territories in the RealMapSize atlas (44 countries/US states + Africa & Europe).',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        territory_a: {
          type: 'string',
          description: 'First territory name, slug, or ISO code (e.g., "japan", "greenland", "texas").',
        },
        territory_b: {
          type: 'string',
          description: 'Second territory name, slug, or ISO code (e.g., "california", "africa", "uk").',
        },
      },
      required: ['territory_a', 'territory_b'],
    },
    handler: async (args) => {
      const a = findTerritory(String(args?.territory_a || ''));
      const b = findTerritory(String(args?.territory_b || ''));
      if (!a || !b) {
        return {
          ok: false,
          error: 'Territory not found in the 46-item RealMapSize dataset.',
          availableIds: TERRITORIES.map((t) => t.id),
        };
      }
      const larger = a.areaKm2 >= b.areaKm2 ? a : b;
      const smaller = a.areaKm2 >= b.areaKm2 ? b : a;
      const ratio = Number((larger.areaKm2 / smaller.areaKm2).toFixed(2));
      const aInfl = Number(mercatorAreaInflation(a.lat).toFixed(2));
      const bInfl = Number(mercatorAreaInflation(b.lat).toFixed(2));
      const slugDirect = `${a.id}-vs-${b.id}`;
      const slugRev = `${b.id}-vs-${a.id}`;
      const pageUrl = COMPARISON_MAP.has(slugDirect)
        ? `${SITE.url}/size/${slugDirect}/`
        : COMPARISON_MAP.has(slugRev)
          ? `${SITE.url}/size/${slugRev}/`
          : `${SITE.url}/?compare=${a.id},${b.id}`;
      return {
        ok: true,
        territoryA: {
          id: a.id,
          name: a.name,
          areaKm2: a.areaKm2,
          areaSqMi: a.areaSqMi,
          centroidLat: a.lat,
          mercatorAreaInflation: aInfl,
        },
        territoryB: {
          id: b.id,
          name: b.name,
          areaKm2: b.areaKm2,
          areaSqMi: b.areaSqMi,
          centroidLat: b.lat,
          mercatorAreaInflation: bInfl,
        },
        largerTerritory: larger.name,
        trueAreaRatio: ratio,
        summary: `${larger.name} (${larger.areaKm2.toLocaleString('en-US')} km²) is ${ratio}× larger than ${smaller.name} (${smaller.areaKm2.toLocaleString('en-US')} km²).`,
        interactiveUrl: `${SITE.url}/?compare=${a.id},${b.id}`,
        comparisonPageUrl: pageUrl,
      };
    },
  },
  {
    name: 'calc_mercator_distortion',
    title: 'Calculate Mercator Projection Distortion',
    description:
      'Compute exact Mercator linear scale factor sec(lat), areal inflation sec^2(lat), percentage stretch, and optional drag rescale ratio between two latitudes.',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        latitude: {
          type: 'number',
          description: 'Latitude in degrees (-80 to +80).',
        },
        target_latitude: {
          type: 'number',
          description: 'Optional target latitude to calculate cos(origin) / cos(target) drag rescaling.',
        },
      },
      required: ['latitude'],
    },
    handler: async (args) => {
      const lat = Number(args?.latitude);
      if (!Number.isFinite(lat) || lat < -85 || lat > 85) {
        return { ok: false, error: 'latitude must be a number between -85 and 85.' };
      }
      const linear = Number(mercatorLinearScale(lat).toFixed(4));
      const areal = Number(mercatorAreaInflation(lat).toFixed(4));
      const pctInflation = Math.round((areal - 1) * 100);
      const out: Record<string, unknown> = {
        ok: true,
        latitudeDeg: lat,
        linearScaleFactor: linear,
        arealInflationFactor: areal,
        areaInflationPercent: `${pctInflation}%`,
        guideUrl: `${SITE.url}/maps/mercator-projection-distortion-math/`,
        interactiveUrl: `${SITE.url}/compare/`,
      };
      if (args?.target_latitude !== undefined && Number.isFinite(Number(args.target_latitude))) {
        const tLat = Math.max(-80, Math.min(80, Number(args.target_latitude)));
        const linearRescale = Number(
          (Math.cos((lat * Math.PI) / 180) / Math.cos((tLat * Math.PI) / 180)).toFixed(4),
        );
        out.targetLatitudeDeg = tLat;
        out.dragLinearRescaleFactor = linearRescale;
        out.dragAreaRescaleFactor = Number((linearRescale * linearRescale).toFixed(4));
      }
      return out;
    },
  },
  {
    name: 'lookup_territory_area',
    title: 'Look Up Territory Land Area & Coordinates',
    description:
      'Look up verified UN/World Bank land area, population, capital, centroid coordinates, spans, and Mercator distortion for any territory in RealMapSize.',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Territory name, slug, or ISO code (e.g., "japan", "texas", "greenland", "DE").',
        },
      },
      required: ['query'],
    },
    handler: async (args) => {
      const t = findTerritory(String(args?.query || ''));
      if (!t) {
        return {
          ok: false,
          error: 'Territory not found.',
          availableIds: TERRITORIES.map((x) => x.id),
        };
      }
      return {
        ok: true,
        id: t.id,
        name: t.name,
        iso: t.iso,
        kind: t.kind,
        continent: t.continent,
        capital: t.capital,
        areaKm2: t.areaKm2,
        areaSqMi: t.areaSqMi,
        population: t.population,
        centroid: { lat: t.lat, lon: t.lon },
        spanKm: { northSouth: t.northSouthKm, eastWest: t.eastWestKm },
        mercatorLinearScale: Number(mercatorLinearScale(t.lat).toFixed(2)),
        mercatorAreaInflation: Number(mercatorAreaInflation(t.lat).toFixed(2)),
        fact: t.fact,
        profileUrl: t.kind !== 'continent' ? `${SITE.url}/territory/${t.id}/` : `${SITE.url}/atlas/`,
        compareUrl: `${SITE.url}/?compare=${t.id},${t.benchmarkId}`,
      };
    },
  },
];
