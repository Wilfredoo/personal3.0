// One-off generator for src/components/europeMap.json (country outlines for
// the /petsitting map). Re-run only to change the map area:
//   npm i --no-save world-atlas@2 topojson-client@3 && node scripts/build-europe-map.mjs
import fs from 'fs';
import { createRequire } from 'module';
import { feature } from 'topojson-client';
import { geoConicConformal, geoPath } from 'd3-geo';

const require = createRequire(import.meta.url);
const world = require('world-atlas/countries-50m.json');
const W = 800, H = 640;
const PARALLELS = [38, 56], ROTATE = [-6, 0];
// Area to fit: Portugal to Poland, Sicily to Denmark.
const area = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-10, 36.5], [-10, 56], [20, 56], [20, 36.5], [-10, 36.5]]] } };

const projection = geoConicConformal().parallels(PARALLELS).rotate(ROTATE).fitExtent([[0, 0], [W, H]], area);
projection.clipExtent([[-5, -5], [W + 5, H + 5]]);
const path = geoPath(projection);
const round = (d) => d.replace(/(\d+\.\d{1})\d+/g, '$1');
const countries = feature(world, world.objects.countries).features
  .map((f) => round(path(f) || ''))
  .filter((d) => d.length > 0);

fs.writeFileSync('src/components/europeMap.json', JSON.stringify({
  width: W, height: H, parallels: PARALLELS, rotate: ROTATE,
  scale: projection.scale(), translate: projection.translate(), countries,
}));
console.log(countries.length, 'shapes', (fs.statSync('src/components/europeMap.json').size / 1024).toFixed(0), 'KB');
