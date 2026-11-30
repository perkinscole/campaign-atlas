"""Find archive.org items by catalog fields when full-text search is unavailable.
Usage: python3 -I find_items.py <queries.json> [rows]
queries.json: [[label, lucene query], ...], e.g. ["tarawa", "title:(\"Battle for Tarawa\")"]. Prints identifier, year, title."""
import json, sys, time, urllib.parse, os, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('qv', os.path.join(HERE, 'qv.py')); qv = importlib.util.module_from_spec(spec); spec.loader.exec_module(qv)
N = int(sys.argv[2]) if len(sys.argv) > 2 else 6
for label, q in json.load(open(sys.argv[1])):
    url = 'https://archive.org/advancedsearch.php?' + urllib.parse.urlencode([('q', q + ' AND mediatype:texts'), ('fl[]', 'identifier'), ('fl[]', 'title'), ('fl[]', 'year'), ('fl[]', 'collection'), ('rows', 40), ('output', 'json')])
    raw = qv.get(url, tries=2); time.sleep(1.5)
    try: docs = json.loads(raw)['response']['docs']
    except Exception: docs = []
    open_ = [d for d in docs if not any(c in str(d.get('collection')) for c in ('inlibrary', 'printdisabled'))]
    print('## %s (%d found, %d open)' % (label, len(docs), len(open_)), flush=True)
    for d in open_[:N]: print('   %s | %s | %s' % (d.get('identifier'), d.get('year', ''), str(d.get('title'))[:90]), flush=True)
