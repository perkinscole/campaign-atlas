"""Chooses the atlas's pictures from the Commons search results (img_res.json, img_res2.json) and writes images.py.
Each choice is (entry, start of the file name, caption, credit); the full file name is taken from the search results."""
import json, os, pprint
HERE = os.path.dirname(os.path.abspath(__file__)); rows = {}
for f in ('img_res.json', 'img_res2.json'):
    for k, v in json.load(open(os.path.join(HERE, f))).items():
        for x in v: rows[x['file']] = x
NARA = 'U.S. National Archives.'; NAVY = 'U.S. Navy. U.S. National Archives.'; IWM = 'Imperial War Museums.'
P = {'fdr': ('Franklin D. Roosevelt - NARA - 196898.jpg', 'Franklin D. Roosevelt', 'U.S. National Archives'),
 'churchill': ('Sir Winston Churchill - 19086236948.jpg', 'Winston Churchill', 'Yousuf Karsh, 1941. Library and Archives Canada'),
 'truman': ('Harry S Truman, bw half-length photo portrait, facing front, 1945-crop.jpg', 'Harry S. Truman', 'Library of Congress, 1945'),
 'marshall': ('General George C. Marshall, LOC portrait.jpg', 'George C. Marshall', 'Library of Congress, about 1944')}
PS = [('macarthur', 'MacArthur Manila (cropped).jpg', 'Douglas MacArthur', 'U.S. Army, 1945'), ('nimitz', 'Chester Nimitz-fleet-admiral.jpg', 'Chester W. Nimitz', 'U.S. Navy, about 1945'),
 ('wainwright', 'Jonathan M. Wainwright - Official Portrait.jpg', 'Jonathan Wainwright', 'U.S. Army, 1946'), ('dewitt', 'John L. DeWitt crop.jpg', 'John L. DeWitt', 'U.S. Army'), ('murphy', 'Justice Frank Murphy.jpg', 'Frank Murphy', 'Library of Congress')]
SEL = [
('shanghai-nanjing', 'A Chinese squad deployed outside Shanghai.jpg', 'Chinese soldiers outside Shanghai, 1937.', 'Public domain.'),
('shanghai-nanjing', 'Some members of the International Committee for Nanking Safety Zone', 'Members of the committee of foreigners who set up the Nanking Safety Zone, December 13, 1937. John Rabe is at the center.', 'Public domain.'),
('shanghai-nanjing', 'USS Panay sinking after Japanese air attack.jpg', 'The American gunboat Panay sinks in the Yangtze River near Nanking after Japanese planes bombed it, December 12, 1937.', 'U.S. Navy.'),
('pearl-harbor', 'The USS Arizona (BB-39) burning after the Japanese attack on Pearl Harbor - NARA 195617 - Ed', 'The battleship Arizona burns after her ammunition exploded, December 7, 1941.', NARA),
('pearl-harbor', 'USS SHAW exploding Pearl Harbor Nara 80-G-16871 2.jpg', 'The destroyer Shaw explodes during the second wave of the attack.', NAVY),
('pearl-harbor', 'Shokaku Pearl Harbor 1st Wave.jpg', 'Japanese planes warm up on the carrier Shokaku before taking off for Pearl Harbor.', 'Japanese navy photograph. U.S. Naval History and Heritage Command.'),
('malaya-singapore', 'The Sinking of HMS Prince of Wales by Japanese Aircraft Off Malaya, December 1941 HU2675.jpg', 'Sailors leave the sinking battleship Prince of Wales, December 10, 1941.', IWM),
('malaya-singapore', 'Surrender Singapore.jpg', 'General Percival, at right, walks to surrender Singapore under a white flag, February 15, 1942.', IWM),
('bataan', 'The March of Death. Along the March', 'American prisoners on the march out of Bataan, their hands tied behind them, April 1942.', 'Photograph captured from the Japanese. ' + NARA),
('bataan', 'Malinta Tunnel Surrender, Corregidor Island (1942).jpeg', 'American and Filipino soldiers surrender at the mouth of the tunnel on Corregidor, May 1942.', 'Photograph captured from the Japanese. ' + NARA),
('incarceration', 'JapaneseAmericanGrocer1942.jpg', 'The day after Pearl Harbor, the owner of this store in Oakland, a University of California graduate, put up this sign. The store was closed when its owners were removed.', 'Dorothea Lange, March 1942. Library of Congress.'),
('incarceration', 'Photograph of Members of the Mochida Family Awaiting Evacuation - NARA - 537505.jpg', 'The Mochida family of Hayward, California, wait with their baggage for the bus, May 8, 1942. Each person wears an identification tag.', 'Dorothea Lange. ' + NARA),
('incarceration', 'Photograph of Dust Storm at Manzanar War Relocation Authority Center, 07-03-1942 - NARA - 53996', 'A dust storm at the Manzanar camp in the California desert, July 3, 1942.', 'Dorothea Lange. ' + NARA),
('incarceration', '2nd Battalion, 442nd RCT near Saint-Dié 1944-11-13.jpg', 'Japanese American soldiers of the 442nd Regimental Combat Team in France, November 1944.', 'U.S. Army.'),
('doolittle', 'USS Hornet (CV-8) launching B-25B Mitchell bomber during the Doolittle Raid on 18 April 1942', 'An Army B-25 bomber takes off from the carrier Hornet, April 18, 1942.', NAVY),
('doolittle', 'Doolittle Raid crew of Lt Hoover in China 1942.jpg', 'One of the bomber crews in China with the people who helped them, April 1942.', 'U.S. Air Force.'),
('coral-sea', 'Large explosion aboard USS Lexington (CV-2), 8 May 1942 (80-G-16651).jpg', 'An explosion aboard the carrier Lexington after she was abandoned, May 8, 1942.', NAVY),
('coral-sea', 'USS Lexington (CV-2) being abandoned on 8 May 1942, with destroyers standing by (80-G-7403).', 'The crew of the Lexington leave the ship as destroyers stand by.', NAVY),
('midway', 'USS Yorktown (CV-5) is hit by a torpedo on 4 June 1942.jpg', 'The carrier Yorktown is hit by a Japanese torpedo, June 4, 1942.', NAVY),
('midway', 'Japanese aircraft carrier Hiryu burning on 5 June 1942 (NH 73064).jpg', 'The Japanese carrier Hiryu, burning and abandoned, on the morning of June 5, 1942.', 'Japanese navy photograph. U.S. Naval History and Heritage Command.'),
('midway', 'SBD-3 Dauntless bombers of VS-8 over the burning Japanese cruiser Mikuma on 6 June 1942.jpg', 'American dive bombers over a burning Japanese cruiser, June 6, 1942.', NAVY),
('kokoda-buna', 'Australian 39th Battalion after the Kokoda Track campaign 1942 (AWM 013289).jpg', 'Men of the Australian 39th Battalion on parade after weeks of fighting on the Kokoda Track, September 1942.', 'Damien Parer. Australian War Memorial.'),
('kokoda-buna', 'Australian soldiers and Papuan carriers crossing the Brown River in October 1942.JPG', 'Australian soldiers and Papuan carriers cross a river on the Kokoda Track, October 1942.', 'Australian War Memorial.'),
('guadalcanal', 'United States Marines patrol on Guadalcanal in August 1942.jpg', 'A Marine patrol on Guadalcanal, August 1942.', 'U.S. Marine Corps.'),
('guadalcanal', 'View of Henderson Field on Guadalcanal, in September 1942.jpg', 'Henderson Field, the airstrip the battle was fought for, September 1942.', NAVY),
('tarawa', 'Marines take cover behind seawall at Red Beach no. 3, Tarawa.JPEG', 'Marines shelter behind the log sea wall on the beach at Tarawa, November 1943.', 'U.S. Marine Corps.'),
('tarawa', 'Tarawa Atoll aerial photo Sept 1943.jpg', 'Betio Island from the air two months before the landing. The airstrip fills most of the island.', NAVY),
('imphal-kohima', 'IND 003698 Garrison Hill Kohima.jpg', 'Garrison Hill at Kohima after the battle, 1944.', IWM),
('imphal-kohima', 'INDIAN TROOPS IN BURMA, 1944.jpg', 'Indian infantry of the 7th Rajput Regiment on patrol, 1944.', IWM),
('saipan', 'Marines on Red Beach 2. Saipan. 15 June, 1944. (52305682420).jpg', 'Marines on the beach at Saipan, June 15, 1944.', 'U.S. Marine Corps. ' + NARA),
('saipan', 'Navajo Indian communication men with the Marines on Saipan landed with the first assault wav', 'Navajo code talkers with the Marines on Saipan, June 1944.', 'U.S. Marine Corps. ' + NARA),
('saipan', 'Fighter plane contrails in the sky.jpg', 'Sailors watch the trails of fighter planes overhead during the Battle of the Philippine Sea, June 19, 1944.', NAVY),
('leyte', 'Douglas MacArthur lands Leyte1.jpg', 'General MacArthur wades ashore at Leyte, October 20, 1944.', 'U.S. Army Signal Corps. ' + NARA),
('leyte', 'Explosion on USS St. Lo (CVE-63) during Battle off Samar, 25 October 1944 (80-G-270516).jpg', 'The escort carrier St. Lo explodes after a kamikaze hit, October 25, 1944. She was the first large ship sunk by a suicide plane.', NAVY),
('manila', 'Santo Tomas Internment Camp Liberation .jpg', 'Freed civilian prisoners at Santo Tomas University in Manila, February 1945.', 'U.S. Army.'),
('manila', 'Manila Walled City Destruction May 1945.jpg', 'The old walled city of Manila in May 1945.', 'U.S. Army.'),
('iwo-jima', 'A Marine assault squad on beach at Iwo Jima awaits orders to move out. Wrecked planes on landin', 'Marines on the black sand beach at Iwo Jima wait for the order to move, February 1945.', 'U.S. Marine Corps.'),
('iwo-jima', 'First Iwo Jima Flag Raising.jpg', 'The first flag raised on Mount Suribachi, February 23, 1945. A larger flag replaced it that afternoon, and the photograph of the second raising became famous.', 'Staff Sgt. Louis R. Lowery, U.S. Marine Corps.'),
('tokyo', 'Incendaries-b29.jpg', 'B-29 bombers drop firebombs over Japan, May 1945.', 'U.S. Army Air Forces.'),
('tokyo', 'USAAF photo of Tokyo after the 10 March air raid.jpg', 'Tokyo from the air after the raid of March 10, 1945. The light areas are burned out.', 'U.S. Army Air Forces.'),
('okinawa', 'SC 205191 - INVASION OF OKINAWA. Men of 7th Infantry Division head for the beaches of Okinawa i', 'Soldiers of the 7th Infantry Division head for the beach at Okinawa, April 1, 1945.', 'U.S. Army Signal Corps. ' + NARA),
('okinawa', 'USS Bunker Hill hit by two Kamikazes.jpg', 'The carrier Bunker Hill burns after two kamikaze planes hit her within thirty seconds, May 11, 1945.', NAVY),
('okinawa', 'A Marine signals his comrade to hold fire as a Japanese civilian emerges from a cave on Okin', 'A Marine signals to hold fire as a civilian comes out of a cave on Okinawa, 1945.', 'U.S. Marine Corps.'),
('hiroshima', 'Atomic cloud over Hiroshima - NARA 542192 - Edit.jpg', 'The cloud over Hiroshima, photographed from one of the three planes on the mission, August 6, 1945.', 'U.S. Army Air Forces. ' + NARA),
('hiroshima', 'Hiroshima aftermath.jpg', 'Hiroshima after the bomb. The pilot of the plane that dropped it signed this print years later.', 'U.S. Navy.'),
('hiroshima', 'Atomic cloud over Nagasaki from Koyagi-jima.jpeg', 'The cloud over Nagasaki, photographed from an island six miles away, August 9, 1945.', 'Hiromichi Matsuda.'),
('manchuria', 'Soviet soldiers posing at the throne of Emperor Kangde, Sep 1945.jpg', 'Soviet soldiers at the throne of the emperor of Manchukuo, September 1945.', 'Public domain.'),
('surrender', 'Shigemitsu-signs-surrender 2.jpg', 'Foreign Minister Shigemitsu signs the surrender for Japan aboard the Missouri, September 2, 1945.', 'U.S. Army Signal Corps.'),
('surrender', 'Douglas MacArthur signs formal surrender.jpg', 'General MacArthur signs for the Allies. Behind him stand General Wainwright, freed from a prison camp days earlier, and the British general who surrendered Singapore.', 'U.S. Navy.'),
]
def res(p):
    m = [f for f in rows if f.startswith(p)]
    if not m: raise SystemExit('MISSING ' + p)
    return m[0]
for k, p, n, c in PS: P[k] = (res(p), n, c)
I = {}
for b, p, cap, cr in SEL: I.setdefault(b, []).append((res(p), cap, cr))
open(os.path.join(HERE, 'images.py'), 'w').write('# Written by images_src.py.\nPORTRAITS = ' + pprint.pformat(P, width=400) + '\nIMAGES = ' + pprint.pformat(I, width=400) + '\n')
print(len(P), 'portraits,', sum(len(v) for v in I.values()), 'images,', len(I), 'entries')
