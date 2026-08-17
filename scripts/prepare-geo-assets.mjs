// One-off prep script: converts the Natural Earth TopoJSON bundled in
// `world-atlas` into plain GeoJSON files committed under src/data/geo/.
// This keeps the app free of any runtime dependency on world-atlas /
// topojson-client — they're only needed here, at prep time.
//
// Re-run with: node scripts/prepare-geo-assets.mjs

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { feature } from 'topojson-client';

const here = path.dirname(fileURLToPath(import.meta.url));
const worldAtlasDir = path.resolve(here, '../node_modules/world-atlas');
const outDir = path.resolve(here, '../src/data/geo');
mkdirSync(outDir, { recursive: true });

function loadTopology(fileName) {
  return JSON.parse(readFileSync(path.join(worldAtlasDir, fileName), 'utf8'));
}

function write(fileName, data) {
  writeFileSync(path.join(outDir, fileName), JSON.stringify(data));
  console.log(`wrote src/data/geo/${fileName}`);
}

// --- World land silhouette (110m is plenty of detail for a small inline map) ---
const worldTopo = loadTopology('land-110m.json');
const worldLand = feature(worldTopo, worldTopo.objects.land);
write('world-land-110m.json', worldLand);

// --- Switzerland + immediate neighbors at 50m for the inset crop ---
const countriesTopo = loadTopology('countries-50m.json');
const countries = feature(countriesTopo, countriesTopo.objects.countries);

const SWITZERLAND_ID = '756';
// France, Germany, Italy, Austria, Liechtenstein
const NEIGHBOR_IDS = new Set(['250', '276', '380', '040', '438']);

write('switzerland-50m.json', {
  type: 'FeatureCollection',
  features: countries.features.filter((f) => String(f.id) === SWITZERLAND_ID),
});

write('europe-neighbors-50m.json', {
  type: 'FeatureCollection',
  features: countries.features.filter((f) => NEIGHBOR_IDS.has(String(f.id))),
});
