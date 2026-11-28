"""Write the entries in battles.py and images.py into data/world-war-2-europe.js, between
// MORE-BATTLES:BEGIN and // MORE-BATTLES:END inside the BATTLES array (replacing an earlier run).
Usage: python3 emit.py <path to data/world-war-2-europe.js>"""
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import battles, images
P = sys.argv[1]; t = open(P, encoding='utf-8').read()
def q(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
def val(v):
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, (int, float)): return repr(v)
    if isinstance(v, str): return q(v)
    if isinstance(v, dict): return '{ ' + ', '.join(k + ': ' + val(x) for k, x in v.items()) + ' }'
    raise TypeError(v)
def ref(r): return 'IA(%s, %s)' % (q(r[1]), q(r[2])) if r[0] == 'IA' else 'HANSARD + ' + q(r[1])
def img(x): return 'img(%s, %s, %s)' % (q(x[0]), q(x[1]), q(x[2]))
known = set(re.findall(r'^    (\w+): img\(', t, re.M)) | set(images.PORTRAITS)
rows = []
for b in battles.BATTLES:
    o = ['    {', '      id: %s,' % q(b['id']), '      name: %s,' % q(b['name']), '      start: %s, end: %s,' % (q(b['start']), q(b['end'])), '      lat: %s, lng: %s,' % (b['lat'], b['lng']),
         '      place: %s,' % q(b['place']), '      theater: %s,' % q(b['theater']), '      result: %s,%s' % (q(b['result']), ' resultLabel: %s,' % q(b['resultLabel']) if b.get('resultLabel') else '')]
    if b.get('campaign'): o.append('      campaign: %s,' % q(b['campaign']))
    if b.get('sideLabels'): o.append('      sideLabels: %s,' % val(b['sideLabels']))
    o += ['      commanders: %s,' % val(b['commanders']), '      forces: %s,' % val(b['forces']), '      casualties: %s,' % val(b['casualties']),
          '      summary: %s,' % q(b['summary']), '      significance: %s,' % q(b['significance']),
          '      images: [\n' + ',\n'.join('        ' + img(x) for x in images.IMAGES[b['id']]) + '\n      ],', '      journal: [']
    js = []
    for j in b['journal']:
        assert not j.get('portrait') or j['portrait'] in known, j.get('portrait')
        js.append('\n'.join(['        {', '          quote: %s,' % q(j['quote']), '          who: %s, role: %s, side: %s,' % (q(j['who']), q(j['role']), q(j['side'])),
            '          date: %s, source: %s,%s' % (q(j['date']), q(j['source']), ' portrait: %s,' % q(j['portrait']) if j.get('portrait') else ''),
            '          verified: true, ref: %s, refTitle: %s' % (ref(j['ref']), q(j['refTitle'])), '        }']))
    o.append(',\n'.join(js)); o += ['      ]', '    }']
    rows.append('\n'.join(o))
block = '    // MORE-BATTLES:BEGIN (written by tools/drafts/world-war-2-more/emit.py)\n' + ',\n'.join(rows) + '\n    // MORE-BATTLES:END\n'
if '// MORE-BATTLES:BEGIN' in t:
    t = re.sub(r'    // MORE-BATTLES:BEGIN.*?// MORE-BATTLES:END\n', lambda m: block, t, flags=re.S)
else:
    i = t.index('  const BATTLES = ['); j = t.index('\n  ];', i)
    assert t[:j].rstrip().endswith('}'); t = t[:j] + ',\n' + block.rstrip('\n') + t[j:]
for k, v in images.PORTRAITS.items():
    if not re.search(r'^    %s: img\(' % k, t, re.M):
        i = t.index('  const PORTRAITS = {'); j = t.index('\n  };', i); t = t[:j] + ',\n    %s: %s' % (k, img(v)) + t[j:]
open(P, 'w', encoding='utf-8').write(t); print('wrote', len(rows), 'entries')
