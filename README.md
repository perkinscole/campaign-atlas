# Campaign Atlas

Interactive war maps for the K–12 classroom. Press play and the armies march across a
terrain map along their historical routes while battle markers appear as each
engagement begins. Open any battle to read what soldiers, commanders, and civilians
wrote at the time, alongside period images.

Live atlases: **The American Revolution** (1775–1781), **The American Civil War**
(1861–1865), **World War I** (1914–1918), **World War II in Europe and North Africa**
(1939–1945), and **World War II in Asia and the Pacific** (1937–1945). More are
listed as planned in `data/index.js`.

**Live site:** https://perkinscole.github.io/campaign-atlas/

## Running it

Plain HTML, CSS, and JavaScript with no build step. Serve the folder with any static
server:

```bash
python3 -m http.server 8765
```

and visit http://localhost:8765/. To publish, upload the folder as is to GitHub Pages,
Netlify, or any static host.

## Pages

| Page | What it is |
|---|---|
| `index.html` | Home: catalog of conflicts and the teacher overview |
| `atlas.html?war=<id>` | The interactive map, timeline, and detail panel |
| `battles.html?war=<id>` | Gallery of battles with filters |
| `objects.html?war=<id>` | 3D objects: museum scans and labeled modern models; `#<object id>` opens one |
| `teach.html?war=<id>` | Teacher guide: tours, worksheets, vocabulary, standards |
| `worksheet.html?war=<id>&battle=<id>` | Printable source-analysis worksheet; add `&key=1` for the teacher key |
| `worksheet.html?war=<id>&tour=<id>` | Printable student sheet for a guided tour |
| `sources.html?war=<id>` | Primary sources, image credits, verification status |

Deep links on the map: `#battle=<id>`, `#campaign=<id>`, `#day=YYYY-MM-DD`,
`#tour=<id>` or `#tour=<id>:<stop number>`, `#battlefield=<id>` or `#battlefield=<id>:<step>`.

## How it is organized

```
data/index.js              site name, catalog of conflicts, standards table
data/<war-id>.js           one data pack per conflict
js/core.js                 pack loader, date helpers, shared header
js/app.js                  the map engine (works with any pack)
js/gallery.js, sources.js, teach.js, worksheet.js, hub.js
css/style.css
```

The engine knows nothing about any particular war. Everything it shows comes from the
pack.

## Adding a conflict

1. Copy an existing pack to `data/<new-id>.js` and replace its contents.
2. In `data/index.js`, add or change the entry to `status: 'live'` with a `cover`
   image filename and a blurb.

A pack calls `Atlas.register({...})` with:

- `meta` — `id`, `title`, `years`, `range` (timeline start and end), `bounds` (map
  view), and `sides`: exactly two `{ id, name, color }` entries. Side ids are the keys
  used everywhere else in the pack.
- `BATTLES` — dates, coordinates, `theater`, `result` (a side id, `'inconclusive'`, or
  `'none'` with a `resultLabel`), `commanders`, `forces`, and `casualties` keyed by
  side id, `summary`, `significance`, `images`, and `journal` entries
  (`quote`, `who`, `role`, `side`, `date`, `source`, optional `portrait`, `verified`).
- `CAMPAIGNS` — army routes as dated waypoints `[lat, lng, 'YYYY-MM-DD', 'label']`.
  The route animates by interpolating between waypoints as the timeline advances.
- `EVENTS` — dated non-battle events for the dispatch list.
- `TOURS` — guided tours: a compelling question and a list of stops, each pointing at
  a battle (and which journal entry to feature) or a campaign, with discussion
  questions.
- `VOCAB`, `ADVISORY`, `NOTES`, `SOURCES`, `PORTRAITS` — teacher-guide and
  sources-page content.

Images are referenced by their exact Wikimedia Commons filename via `Atlas.img(...)`.

## Period maps

The map opens on a period map: shaded relief with no modern roads, cities, or borders, overlaid with the borders and place names of the time. A switch on the map changes to a modern topographic map and back, and the choice is remembered.

The overlay for each atlas is `data/period/<id>.js`, loaded when the catalog entry has `period: true`. The files are built, not written by hand:

```
node tools/period/build.js <ne_50m_admin_1_states_provinces.geojson> <world_1938.geojson>
```

- `tools/period/build.js` holds the recipe for each atlas: which modern shapes are merged or cut to make each period unit, the dates a unit exists (`from`, `to`), and the group it belongs to on a given date (`groups: [[date, group], ...]`). The Civil War states change color as they secede, and West Virginia appears on June 20, 1863.
- `tools/period/places.js` lists cities under their period names (Charles Town, Leningrad, Königsberg), rivers, regions, and Native nations, each with a rank that controls the zoom at which it appears.
- U.S. state lines come from Natural Earth (public domain) and are exact only where a boundary has not moved; lines that did move, such as the far-western territories, are left out. European borders are the 1938 set from [historical-basemaps](https://github.com/aourednik/historical-basemaps), which is licensed GPL-3.0, so `data/period/world-war-2-europe.js` carries that license.

Name labels are placed by the engine. Battles come first, largest first, and any label that would overlap one already placed is left out.

A battlefield view can carry `lines` (period roads, streams, and railroads), drawn only on the period map. `tools/period/osm_lines.py` makes them from an Overpass API result.

## Battlefield animations

A battle can carry a `tactical` object, which adds a "Watch the battle unfold on the ground" button and a step-by-step view on a topographic base map (`#battlefield=<id>:<step>`).

```js
tactical: {
  bounds: [[south, west], [north, east]],
  base: 'contour',                       // optional modern base: topo | contour | atlas | relief
  places: [{ name: 'Cemetery Hill', ll: [39.8203, -77.2292] }],
  lines: [{ kind: 'road', name: 'Emmitsburg Road', pts: [[39.7751, -77.2645], [39.8159, -77.2370]] }],   // optional: road | stream | rail, drawn on the period map
  units: { ii: { side: 'union', name: 'II Corps (Hancock)', short: 'II Corps' } },
  phases: [{
    time: 'July 2, 3:30 p.m.', title: 'The fishhook', text: '...',
    units: { ii: [[39.8186, -77.2340], [39.8092, -77.2355]] },   // a line of points; null removes the unit
    arrows: [{ side: 'confederate', pts: [[39.8140, -77.2500], [39.8128, -77.2375]] }],
    bounds: [[39.80, -77.26], [39.83, -77.22]]                    // optional: zoom in for this phase
  }],
  ask: ['Discussion question'],
  note: 'How exact the positions are.'
}
```

A unit keeps its last position until a later phase moves or removes it, so each phase lists only what changed. The engine interpolates between phases. Ten battles have animations so far: Bunker Hill, Saratoga, Cowpens, and Yorktown; Antietam, Vicksburg, and Gettysburg; Stalingrad, D-Day, and the Bulge. Positions are simplified from standard maps. The small battlefields (Cowpens, Antietam, Saratoga, Yorktown, Bunker Hill) are tied to monuments, tour stops, and earthworks recorded in OpenStreetMap; the large ones are drawn at the level of corps and armies.

## 3D objects

`objects.html?war=<id>` shows the pack's `OBJECTS` list: things students can turn and zoom. A catalog entry in `data/index.js` needs `objects: true` for the nav link to appear.

```js
{ id: 'minie-ball', group: 'weapons',            // soldiers | weapons | civilians | leaders
  kind: 'artifact',                              // 'artifact' = scan of a real object, 'model' = modern reconstruction
  title: 'Minié ball, .58 caliber', date: '1861–1865', holder: 'Florida Public Archaeology Network',
  src: 'sketchfab', ref: '<model uid>', by: '<uploader>', license: 'CC BY 4.0',   // or src: 'si', ref: '3d_package:<uuid>', glb, glbHi, license: 'CC0'
  thumb: '<image url>', link: '<source page>', text: '...', look: ['question'], battle: 'optional battle id' }
```

Rules for adding one:

- Prefer scans of real objects from museums. Smithsonian models are found with `https://3d-api.si.edu/api/v1.0/content/file/search?q=...&file_type=glb`; check that the catalog record says CC0 before using its files. They are drawn on the page with `<model-viewer>`, straight from the Smithsonian's server.
- Sketchfab models are embedded with Sketchfab's own viewer. Use only CC0 or CC BY models (`https://api.sketchfab.com/v3/search?type=models&license=cc0|by&q=...`), and keep the uploader's name in `by`: CC BY requires the credit.
- Artist-made models are allowed where no museum scan exists, but they must be `kind: 'model'` so the page labels them as modern reconstructions.
- Write the caption from the museum's own catalog record, not from memory.

## Newspapers and newsreels

A battle's panel can show newspaper clippings and newsreels. They live in a `MEDIA` block near the end of each pack, which is written by script:

```
python3 -I tools/media/find_papers.py <battles.json> <cache-dir> tools/media/papers.json [atlas-id]   # finds pages at the Library of Congress
python3 -I tools/media/write_media.py tools/media/papers.json tools/media/skip.json                 # writes MEDIA into the packs
```

`tools/media/papers.json` holds what has been found so far and `tools/media/skip.json` the clippings that were looked at and rejected. The finder skips battles already in `papers.json`, so it can be run again to fill gaps. Keep it to one run at a time and expect it to be slow: the Library limits how fast its catalog can be queried and answers HTTP 429 when that is exceeded.

- **Newspapers** come from [Chronicling America](https://www.loc.gov/collections/chronicling-america/) (public domain). For the Civil War and World War II the finder goes straight to known papers on the days after a battle (a Northern and a Southern paper for the Civil War). For the Revolution it searches, since issue dates are irregular. It reads each page's word positions to find where the battle is named in the largest type and records a cropped image of that spot, so the panel shows the real print. Look at every clipping before publishing; rejected ones go in `skip.json`.
- **Newsreels** are Universal Newsreels from the U.S. National Archives, public domain, played from the Internet Archive. They are listed by hand in `write_media.py`, with captions written from the archive's catalog notes. Nothing loads from the Internet Archive until a viewer presses play.

## Verifying quotations

Journal entries carry `verified: true`, a `ref` link, and a `refTitle` once their wording
has been checked against a printed text. Verified entries show a check mark on the map
that links to that text, and the teacher guide and sources page report how many are
verified. In the first two atlases, 126 of 130 entries are verified. The four that are not
are two traditional sayings with no fixed wording ("the whites of their eyes" and "Damn
the torpedoes"), Nathaniel Lyon's reported last words, and the Elisha Hunt Rhodes diary,
which is under copyright with no open text.

The World War II atlas was built source-first: every quotation was copied out of the
linked text, so all 40 are verified. Its sources are government records (Hansard,
official orders and reports, U.S. government publications including Yank, and Nuremberg
trial documents), because soldiers' memoirs from that war are mostly still under
copyright. Use the same approach for later wars: find the text first with
`tools/verify/research.py` and `read.py`, write the pack with `verified`, `ref`, and
`refTitle` filled in, then run `tools/verify/recheck.py <projectDir> <warId>`.

Battle entries may also set `sideLabels` (per-battle names for the two sides) and
`casualties.hideBars` (show only a heading and note).

## Credits

Map rendering by [Leaflet](https://leafletjs.com/); relief, topographic, hillshade, and boundary tiles by Esri; period state lines made from [Natural Earth](https://www.naturalearthdata.com/) (public domain); 1938 European borders from [historical-basemaps](https://github.com/aourednik/historical-basemaps) by André Ourednik (GPL-3.0); battlefield roads and streams © OpenStreetMap contributors (ODbL); newspaper pages from the Library of Congress (Chronicling America); Universal Newsreels from the U.S. National Archives via the Internet Archive; contour-line tiles by [OpenTopoMap](https://opentopomap.org/) (CC-BY-SA; map data © OpenStreetMap contributors, SRTM). 3D scans from the Smithsonian Institution (CC0) and from museums and makers on Sketchfab, credited beside each object; Smithsonian scans are displayed with Google's [model-viewer](https://modelviewer.dev/).
Quotations are from public-domain memoirs, diaries, letters, and official records.
Images are public-domain works from Wikimedia Commons and the Library of Congress.
