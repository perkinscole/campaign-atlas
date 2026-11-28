# Drafts

Working files for atlases that are still being built. Nothing here is loaded by the site.

- `world-war-1/`: the source of `data/world-war-1.js`. `battles.py`, `battles2.py`, and `rest.py` hold the entries, quotations (each copied from the archive.org text named in its `ref`), routes, events, vocabulary, and tours; `images.py` holds PORTRAITS and IMAGES. Edit these, then run `python3 gen.py ../../../data/world-war-1.js` from that folder and `tools/verify/recheck.py`. Every image was looked at on a contact sheet on 2026-11-28. Still to do: newspapers and battlefield animations.
- `emit.py`, `batch1.py`, `batch2.py`: the scripts that wrote the battlefield animations into the packs.
- `world-war-2-more/`: sixteen entries added to the World War II atlas on 2026-11-28 (Norway, the fall of France, the Blitz, Crete, the Bismarck, Tobruk, Dieppe, Torch, Kasserine, Hamburg, Salerno, Kiev, Falaise, Paris, Budapest, the Rhine). `battles.py` and `images.py` are the source; `python3 emit.py ../../../data/world-war-2-europe.js` rewrites the block between `MORE-BATTLES:BEGIN` and `MORE-BATTLES:END` in the pack. Quotations come from Hansard, U.S. government reports, Yank, and Stalin's orders of the day; rerun `tools/verify/recheck.py` after any edit.
