#!/usr/bin/env node
/* Campaign Atlas — builds the period border files in data/period/.

   Usage: node tools/period/build.js <ne_50m_admin_1_states_provinces.geojson> <world_1938.geojson> <world_1914.geojson>

   Inputs (not kept in the repository):
   - Natural Earth 1:50m admin-1 states and provinces (public domain), from
     https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
   - world_1938.geojson and world_1914.geojson from https://github.com/aourednik/historical-basemaps (GPL-3.0)

   Period state lines are made by merging and cutting modern state shapes, which is
   exact wherever a boundary has not moved since. Place lists are in places.js. */
'use strict';
const fs = require('fs'), path = require('path');
const [neFile, w38File, w14File, w45File] = process.argv.slice(2);
if (!neFile || !w38File || !w14File) { console.error('usage: build.js <natural-earth admin-1 geojson> <world_1938 geojson> <world_1914 geojson> [world_1945 geojson]'); process.exit(1); }
const PLACES = require('./places.js');
const OUT = path.join(__dirname, '..', '..', 'data', 'period');
const R = 1000, rnd = n => Math.round(n * R) / R;

// ---- Geometry helpers. Rings are arrays of [lng, lat]; a polygon is [outer, ...holes]. ----
const polysOf = g => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map(p => p.map(clean)).filter(p => p[0].length > 3);
function clean(ring) {
  const out = [];
  ring.forEach(([x, y]) => { const p = [rnd(x), rnd(y)]; const q = out[out.length - 1]; if (!q || q[0] !== p[0] || q[1] !== p[1]) out.push(p); });
  if (out.length && (out[0][0] !== out[out.length - 1][0] || out[0][1] !== out[out.length - 1][1])) out.push(out[0].slice());
  return out;
}
const area = ring => { let a = 0; for (let i = 0; i < ring.length - 1; i++) a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]; return a / 2; };
function centroid(ring) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < ring.length - 1; i++) { const f = ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]; a += f; cx += (ring[i][0] + ring[i + 1][0]) * f; cy += (ring[i][1] + ring[i + 1][1]) * f; }
  return [cx / (3 * a), cy / (3 * a)];
}
const inside = (pt, ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const a = ring[i], b = ring[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };

// Keep the part of each polygon on one side of a straight line of latitude or longitude.
function clip(polys, axis, keep, v) {
  const ok = p => keep === '>' ? p[axis] >= v : p[axis] <= v;
  const cut = (a, b) => { const t = (v - a[axis]) / (b[axis] - a[axis]); const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; p[axis] = v; return [rnd(p[0]), rnd(p[1])]; };
  const ringClip = ring => {
    const out = [];
    for (let i = 0; i < ring.length - 1; i++) {
      const a = ring[i], b = ring[i + 1];
      if (ok(a)) { out.push(a); if (!ok(b)) out.push(cut(a, b)); } else if (ok(b)) out.push(cut(a, b));
    }
    return out.length > 2 ? clean(out) : null;
  };
  return polys.map(p => p.map(ringClip).filter(Boolean)).filter(p => p.length && p[0].length > 3);
}

// Merge neighbouring polygons by cancelling the edges they share. Works because the
// source shapes use identical points along shared borders.
function dissolve(polys) {
  const key = (a, b) => a[0] + ',' + a[1] + '>' + b[0] + ',' + b[1];
  const edges = new Map();
  polys.forEach(p => p.forEach(ring => { for (let i = 0; i < ring.length - 1; i++) edges.set(key(ring[i], ring[i + 1]), [ring[i], ring[i + 1]]); }));
  for (const [k, [a, b]] of [...edges]) { const r = key(b, a); if (edges.has(k) && edges.has(r)) { edges.delete(k); edges.delete(r); } }
  const from = new Map();
  for (const e of edges.values()) { const k = e[0][0] + ',' + e[0][1]; if (!from.has(k)) from.set(k, []); from.get(k).push(e); }
  const rings = [];
  for (const start of edges.values()) {
    if (start.used) continue;
    const ring = [start[0]]; let e = start;
    while (e && !e.used) { e.used = true; ring.push(e[1]); e = (from.get(e[1][0] + ',' + e[1][1]) || []).find(n => !n.used); }
    if (ring.length > 3 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]) rings.push(ring);
  }
  const sign = Math.sign(area(polys[0][0]));
  const outers = rings.filter(r => Math.sign(area(r)) === sign).map(r => [r]);
  rings.filter(r => Math.sign(area(r)) !== sign).forEach(h => { const o = outers.find(p => inside(h[0], p[0])); if (o && Math.abs(area(h)) > 1e-4) o.push(h); });
  return outers.filter(p => Math.abs(area(p[0])) > 1e-4);
}
const labelPoint = polys => { const big = polys.map(p => p[0]).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))[0]; const c = centroid(big); return [rnd(c[1]), rnd(c[0])]; };
const toLatLng = polys => polys.map(p => p.map(r => r.map(([x, y]) => [y, x])));
const feature = (name, polys, extra) => Object.assign({ name, label: labelPoint(polys), shape: toLatLng(polys) }, extra || {});

function write(id, data) {
  const body = JSON.stringify(Object.assign({ id }, data));
  fs.writeFileSync(path.join(OUT, id + '.js'), `/* Built by tools/period/build.js. Do not edit by hand. ${data.credit} */\nAtlas.period(${body});\n`);
  console.log(id, data.features.length, 'features,', data.places.length, 'places,', Math.round(body.length / 1024) + ' KB');
}

// ---- United States, from Natural Earth -------------------------------------------------
const ne = JSON.parse(fs.readFileSync(neFile, 'utf8')).features.filter(f => f.properties.admin === 'United States of America');
const st = Object.fromEntries(ne.map(f => [f.properties.postal, { name: f.properties.name, polys: polysOf(f.geometry) }]));
const S = (...ids) => ids.flatMap(id => st[id].polys);
const NE_CREDIT = 'State lines made from Natural Earth (public domain).';

// The Civil War. Groups change with the date: [date, group] pairs, the latest one on or before the day applies.
(function civilWar() {
  const F = [];
  const free = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'OH', 'IN', 'IL', 'MI', 'WI', 'MN', 'IA', 'KS', 'CA', 'OR'];
  const border = ['DE', 'MD', 'KY', 'MO'];
  const first = ['SC', 'MS', 'FL', 'AL', 'GA', 'LA', 'TX'];              // seceded before April 1861
  const later = { AR: '1861-05-06', NC: '1861-05-20', TN: '1861-06-08' }; // seceded after Fort Sumter
  free.forEach(id => F.push(feature(st[id].name, st[id].polys, { group: 'free' })));
  border.forEach(id => F.push(feature(st[id].name, st[id].polys, { group: 'border' })));
  first.forEach(id => F.push(feature(st[id].name, st[id].polys, { group: 'csa' })));
  Object.entries(later).forEach(([id, d]) => F.push(feature(st[id].name, st[id].polys, { groups: [['1861-01-01', 'border'], [d, 'csa']] })));
  // Virginia included what is now West Virginia until June 20, 1863.
  F.push(feature('Virginia', dissolve(S('VA', 'WV')), { to: '1863-06-20', groups: [['1861-01-01', 'border'], ['1861-04-17', 'csa']], label: [37.75, -79.2] }));
  F.push(feature('Virginia', st.VA.polys, { from: '1863-06-20', group: 'csa', label: [37.45, -78.6] }));
  F.push(feature('West Virginia', st.WV.polys, { from: '1863-06-20', group: 'border' }));
  // Territories. Only lines that match the modern ones are drawn.
  F.push(feature('Colorado Territory', st.CO.polys, { group: 'terr' }));
  F.push(feature('Indian Territory', clip(st.OK.polys, 0, '>', -100), { group: 'terr' }));
  F.push(feature('New Mexico Territory', dissolve(S('NM', 'AZ')), { to: '1863-02-24', group: 'terr' }));
  F.push(feature('New Mexico Territory', st.NM.polys, { from: '1863-02-24', group: 'terr' }));
  F.push(feature('Arizona Territory', st.AZ.polys, { from: '1863-02-24', group: 'terr' }));
  F.push(feature('Western territories', dissolve(S('ND', 'SD', 'NE', 'WY', 'MT', 'ID', 'WA', 'UT', 'NV')), { group: 'terr', label: [43.5, -104.5] }));
  write('civil-war', {
    credit: NE_CREDIT,
    caption: 'State lines as they stood in the 1860s. The colors change as states secede, and West Virginia appears when it becomes a state in June 1863. Territory lines in the far West are left out because they moved several times during the war.',
    groups: {
      free: { name: 'Free states (Union)', color: '#2b5797' },
      border: { name: 'Slave states still in the Union', color: '#d9a21b', opacity: .3 },
      csa: { name: 'Confederate states', color: '#9b3030' },
      terr: { name: 'U.S. territories', color: '#8b939e' }
    },
    features: F, places: PLACES['civil-war']
  });
})();

// The American Revolution.
(function revolution() {
  const F = [];
  ['NH', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'SC', 'GA', 'NC'].forEach(id => F.push(feature(st[id].name, st[id].polys, { group: 'colony' })));
  F.push(feature('Massachusetts', S('MA', 'ME'), { group: 'colony', label: [42.35, -72.0] }));
  F.push(feature('Virginia', dissolve(S('VA', 'WV')), { group: 'colony', label: [37.75, -79.2] }));
  F.push(feature('Vermont', st.VT.polys, { group: 'disputed' }));
  const north = id => clip(st[id].polys, 1, '>', 32.47), south = id => clip(st[id].polys, 1, '<', 32.47);
  F.push(feature('Western lands', dissolve([...S('KY', 'TN', 'OH', 'IN', 'IL', 'MI', 'WI'), ...north('AL'), ...north('MS')]), { group: 'west', label: [38.9, -86.3], quiet: true }));
  F.push(feature('The Floridas', dissolve([...S('FL'), ...south('AL'), ...south('MS')]), { group: 'british', label: [30.6, -85.6], quiet: true }));
  write('american-revolution', {
    credit: NE_CREDIT,
    caption: 'The thirteen colonies, drawn along the state lines later agreed. During the war their western edges were overlapping claims, and nearly all the land beyond the mountains was held by Native nations. Maine was part of Massachusetts, and Virginia included what is now West Virginia.',
    groups: {
      colony: { name: 'The thirteen colonies (states from 1776)', color: '#2b5797' },
      disputed: { name: 'Vermont: claimed by New York and New Hampshire, self-governing from 1777', color: '#d9a21b', opacity: .3 },
      west: { name: 'Western lands: Native nations, claimed by several states', color: '#8a7d55' },
      british: { name: 'East and West Florida (British)', color: '#9b3030' }
    },
    features: F, places: PLACES['american-revolution']
  });
})();

// ---- Europe in 1938, from historical-basemaps -------------------------------------------
(function europe() {
  const keep = {
    'Luxembourg': 0, 'Switzerland': 0, 'Spain': 0, 'United Kingdom': 0, 'Estonia': 0, 'Latvia': 0, 'Lithuania': 0, 'Ireland': 0, 'Belgium': 0,
    'France': 0, 'Albania': 0, 'Portugal': 0, 'Turkey': 0, 'Iran': 0, 'Netherlands': 0, 'Egypt': 0, 'Norway': 0, 'Bulgaria': 0, 'Romania': 0,
    'Czechoslovakia': 0, 'Hungary': 0, 'Germany': 0, 'Poland': 0, 'Sweden': 0, 'Finland': 0, 'Denmark': 0, 'Yugoslavia': 0, 'Italy': 0, 'Greece': 0,
    'USSR': 'Soviet Union', 'Tunisia': 'Tunisia (France)', 'Algeria (France)': 0, 'Morocco (France)': 0, 'Libya': 'Libya (Italy)',
    'Syria (France)': 'Syria and Lebanon (France)', 'Mandatory Palestine (GB)': 'Palestine (Britain)', 'Jordan': 'Transjordan (Britain)', 'Mesopotamia (GB)': 'Iraq'
  };
  const labels = { 'Soviet Union': [54.5, 38.5], 'United Kingdom': [53.0, -1.6], 'Norway': [61.2, 9.0], 'Denmark': [56.1, 9.3], 'Italy': [42.9, 12.6], 'Greece': [39.4, 22.0],
    'Germany': [51.2, 10.4], 'France': [46.8, 2.5], 'Finland': [62.6, 26.5], 'Sweden': [61.5, 15.2], 'Turkey': [39.0, 33.5], 'Spain': [40.2, -3.6], 'Portugal': [39.6, -8.1],
    'Yugoslavia': [44.2, 19.3], 'Romania': [45.9, 25.0], 'Czechoslovakia': [49.3, 17.6], 'Poland': [52.2, 20.5], 'Algeria (France)': [33.6, 3.0], 'Libya (Italy)': [30.3, 17.5],
    'Egypt': [28.9, 29.5], 'Morocco (France)': [32.2, -6.4], 'Iran': [34.5, 49.5], 'Iraq': [33.2, 43.2], 'Syria and Lebanon (France)': [35.0, 38.3] };
  const world = JSON.parse(fs.readFileSync(w38File, 'utf8')).features.filter(f => f.geometry && f.properties.NAME in keep);
  const byName = {};
  world.forEach(f => {
    const name = keep[f.properties.NAME] || f.properties.NAME;
    let polys = polysOf(f.geometry);
    polys = clip(clip(clip(clip(polys, 0, '>', -32), 0, '<', 62), 1, '>', 22), 1, '<', 73);
    polys = polys.filter(p => Math.abs(area(p[0])) > 0.004);
    if (polys.length) (byName[name] = byName[name] || []).push(...polys);
  });
  const F = Object.entries(byName).map(([name, polys]) => feature(name, polys, labels[name] ? { label: labels[name] } : {}));
  write('world-war-2-europe', {
    credit: 'Borders from historical-basemaps by A. Ourednik (GPL-3.0), https://github.com/aourednik/historical-basemaps',
    caption: 'Borders as they stood in the summer of 1938, after Germany annexed Austria and before it broke up Czechoslovakia. Wartime occupations and the borders redrawn in 1945 are not shown.',
    groups: {}, features: F, places: PLACES['world-war-2-europe']
  });
})();

// ---- Europe in 1914, from historical-basemaps. Colors follow each country into (and out of) the war. ----
(function europe1914() {
  const A = 'allied', C = 'central', N = 'neutral';
  const keep = {
    'German Empire': { name: 'German Empire', groups: [['1914-01-01', N], ['1914-08-01', C]], label: [51.3, 10.4] },
    'Austro-Hungarian Empire': { name: 'Austria-Hungary', groups: [['1914-01-01', N], ['1914-07-28', C]], label: [47.6, 17.5] },
    'Ottoman Empire': { name: 'Ottoman Empire', groups: [['1914-01-01', N], ['1914-10-29', C]], label: [38.9, 33.5] },
    'Bulgaria': { groups: [['1914-01-01', N], ['1915-10-14', C]] },
    'Serbia': { groups: [['1914-01-01', N], ['1914-07-28', A]] },
    'Montenegro': { groups: [['1914-01-01', N], ['1914-08-06', A]] },
    'Russian Empire': { groups: [['1914-01-01', N], ['1914-08-01', A], ['1918-03-03', N]], label: [54.5, 33.0] },
    'Grand Duchy of Finland': { name: 'Finland (Russia)', groups: [['1914-01-01', N], ['1914-08-01', A], ['1917-12-06', N]] },
    'France': { groups: [['1914-01-01', N], ['1914-08-03', A]], label: [46.8, 2.5] },
    'Belgium': { groups: [['1914-01-01', N], ['1914-08-04', A]] },
    'United Kingdom of Great Britain and Ireland': { name: 'United Kingdom', groups: [['1914-01-01', N], ['1914-08-04', A]], label: [53.0, -1.6] },
    'Kingdom of Italy': { name: 'Italy', groups: [['1914-01-01', N], ['1915-05-23', A]], label: [42.9, 12.6] },
    'Portugal': { groups: [['1914-01-01', N], ['1916-03-09', A]] },
    'Romania': { groups: [['1914-01-01', N], ['1916-08-27', A], ['1918-05-07', N]] },
    'Greece': { groups: [['1914-01-01', N], ['1917-07-02', A]], label: [39.4, 22.0] },
    'Algeria': { name: 'Algeria (France)', groups: [['1914-01-01', N], ['1914-08-03', A]] }, 'Tunisia': { name: 'Tunisia (France)', groups: [['1914-01-01', N], ['1914-08-03', A]] },
    'Malta': { name: 'Malta (Britain)', groups: [['1914-01-01', N], ['1914-08-04', A]] },
    'Spain': { group: N, label: [40.2, -3.6] }, 'Switzerland': { group: N }, 'Netherlands': { group: N }, 'Luxembourg': { group: N }, 'Denmark': { group: N, label: [56.1, 9.3] },
    'Norway': { group: N, label: [59.0, 8.5] }, 'Sweden': { group: N, label: [58.3, 15.0] }, 'Albania': { group: N }, 'Morocco': { name: 'Morocco (France)', group: N }, 'Spanish Morocco': { group: N }
  };
  const world = JSON.parse(fs.readFileSync(w14File, 'utf8')).features.filter(f => f.geometry && f.properties.NAME in keep);
  const byName = {};
  world.forEach(f => {
    const k = f.properties.NAME;
    let polys = clip(clip(clip(clip(polysOf(f.geometry), 0, '>', -14), 0, '<', 43), 1, '>', 33.5), 1, '<', 62);
    polys = polys.filter(p => Math.abs(area(p[0])) > 0.004);
    if (polys.length) (byName[k] = byName[k] || []).push(...polys);
  });
  const F = Object.entries(byName).map(([k, polys]) => { const c = keep[k], extra = {}; ['group', 'groups', 'label'].forEach(p => { if (c[p]) extra[p] = c[p]; }); return feature(c.name || k, polys, extra); });
  write('world-war-1', {
    credit: 'Borders from historical-basemaps by A. Ourednik (GPL-3.0), https://github.com/aourednik/historical-basemaps',
    caption: 'Borders as they stood when the war began in 1914. Countries take a color on the day they entered the war and lose it if they left. Poland, Czechoslovakia, Yugoslavia, and the Baltic states did not exist yet, and all of Ireland was part of the United Kingdom.',
    groups: {
      allied: { name: 'Allies', color: '#2b5797' },
      central: { name: 'Central Powers', color: '#a32a2a' },
      neutral: { name: 'Neutral, or not yet in the war', color: '#9aa1ab', opacity: .12 }
    },
    features: F, places: PLACES['world-war-1']
  });
})();

// ---- Asia and the Pacific, 1937-1945, from historical-basemaps (1945 and 1938 files). ----
// Longitudes east of the date line are written as 180 to 250 so the Pacific draws as one map.
// Colors follow each territory as Japan takes it and the Allies take it back.
if (w45File) (function pacific() {
  const J = 'japan', A = 'allied', N = 'neutral', C = 'china', T0 = '1937-01-01', WAR = '1941-12-07', END = '1945-08-15';
  const joins = [[T0, N], [WAR, A]];
  const taken = (d, back) => [[T0, N], [WAR, A], [d, J], [back || END, A]];
  const k45 = {
    'Japan (USA)': { name: 'Japan', group: J, label: [36.3, 138.6] },
    'Korea (USSR)': { name: 'Korea (Japan)', group: J, label: [37.6, 127.8] }, 'Korea (USA)': { name: 'Korea (Japan)', group: J },
    'Manchuria': { name: 'Manchukuo (Japan)', group: J, label: [45.5, 126.0] }, 'Taiwan': { name: 'Taiwan (Japan)', group: J },
    'China': { name: 'China', group: C, label: [31.0, 107.0] },
    'Tonkin': { name: 'French Indochina', groups: [[T0, N], ['1940-09-22', J], [END, N]], label: [15.5, 106.5] }, 'Annam': { name: 'French Indochina' }, 'Cochin China': { name: 'French Indochina' }, 'Laos': { name: 'French Indochina' }, 'Cambodia': { name: 'French Indochina' },
    'Thailand': { name: 'Thailand', groups: [[T0, N], ['1941-12-21', J], [END, N]], label: [15.5, 101.0] },
    'Burma': { name: 'Burma (Britain)', groups: taken('1942-05-20', '1945-05-03'), label: [21.5, 96.0] },
    'India': { name: 'India (Britain)', groups: joins, label: [22.5, 79.0] }, 'Bangladesh': { name: 'India (Britain)' },
    'Malaysia': { name: 'Malaya and Borneo (Britain)', groups: taken('1942-02-15'), label: [4.3, 102.0] },
    'Indonesia': { name: 'Dutch East Indies', groups: taken('1942-03-09'), label: [-1.0, 113.5] }, 'Dutch Guinea': { name: 'Dutch East Indies' },
    'Philippines': { name: 'Philippines (United States)', groups: taken('1942-05-06', '1945-07-05'), label: [16.5, 121.3] },
    'Papua New Guinea': { name: 'New Guinea and Papua (Australia)', groups: joins, label: [-6.3, 144.5] },
    'Australia': { name: 'Australia', groups: joins, label: [-24.5, 134.0] },
    'USSR': { name: 'Soviet Union', groups: [[T0, N], ['1945-08-08', A]], label: [57.0, 118.0] },
    'Mongolia': { name: 'Mongolia', groups: [[T0, N], ['1945-08-10', A]], label: [46.5, 103.0] },
    'Tibet': { name: 'Tibet', group: N, quiet: true }, 'Xinjiang': { name: 'Sinkiang', group: N, quiet: true }, 'Nepal': { name: 'Nepal', group: N, quiet: true }
  };
  const k38 = {
    'United States': { name: 'United States', groups: joins },
    'Canada': { name: 'Canada', groups: joins, quiet: true },
    'New Zealand': { name: 'New Zealand', groups: joins },
    'Hong Kong': { name: 'Hong Kong (Britain)', groups: taken('1941-12-25'), small: true },
    'Guam': { name: 'Guam (United States)', groups: taken('1941-12-10', '1944-08-10'), small: true },
    'Saipan': { name: 'Mariana Islands (Japan)', groups: [[T0, J], ['1944-07-09', A]], small: true }
  };
  const byName = {}, conf = {};
  const take = (file, keep) => JSON.parse(fs.readFileSync(file, 'utf8')).features.filter(f => f.geometry && f.properties.NAME in keep).forEach(f => {
    const c = keep[f.properties.NAME];
    // Shift everything east of the date line, then keep 88 E to 250 "E" and 48 S to 62 N.
    let polys = polysOf(f.geometry).map(p => p.map(r => r.map(([x, y]) => [x < -20 ? x + 360 : x, y])));
    polys = polys.filter(p => { const xs = p[0].map(q => q[0]); return Math.max(...xs) - Math.min(...xs) < 300; });  // drop rings broken across the date line
    polys = clip(clip(clip(clip(polys, 0, '>', 88), 0, '<', 250), 1, '>', -48), 1, '<', 62);
    polys = polys.filter(p => Math.abs(area(p[0])) > (c.small ? 0.0003 : 0.03));
    if (!polys.length) return;
    (byName[c.name] = byName[c.name] || []).push(...polys);
    conf[c.name] = Object.assign(conf[c.name] || {}, c);
  });
  take(w45File, k45); take(w38File, k38);
  const thin = ring => ring.length < 400 ? ring : ring.filter((q, i) => i % 2 === 0 || i === ring.length - 1);
  const F = Object.entries(byName).map(([name, polys]) => {
    const c = conf[name], extra = {}; ['group', 'groups', 'label', 'quiet'].forEach(p => { if (c[p]) extra[p] = c[p]; });
    return feature(name, polys.map(p => p.map(thin)), extra);
  });
  write('world-war-2-pacific', {
    credit: 'Borders from historical-basemaps by A. Ourednik (GPL-3.0), https://github.com/aourednik/historical-basemaps',
    caption: 'Empires and countries as they stood when the Pacific war began. A territory turns red on the day Japan took its capital or its defenders surrendered, and blue again when the Allies took it back; front lines inside a territory are not drawn. Japan had also held the coast and the main cities of China since 1937 and 1938, and the north coast of New Guinea from 1942. Small islands are not drawn.',
    groups: {
      japan: { name: 'Japan and territory it held', color: '#a32a2a' },
      allied: { name: 'Allies and their colonies', color: '#2b5797' },
      china: { name: 'China, at war with Japan from 1937 (coast and main cities occupied)', color: '#3f7f6b' },
      neutral: { name: 'Neutral, or not yet at war with Japan', color: '#9aa1ab', opacity: .12 }
    },
    features: F, places: PLACES['world-war-2-pacific']
  });
})();

