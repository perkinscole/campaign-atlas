/* ------------------------------------------------------------------
   Campaign Atlas — data pack: World War II in Asia and the Pacific,
   1937–1945
   Every quotation was copied from the linked text and carries
   `verified: true` with a `ref` to that text. The sources are government
   records: speeches, orders, court opinions, official histories, and
   captured documents translated during the war. Longitudes east of the
   date line are written as 180 to 250 so the Pacific draws as one map.
   Images are public-domain photographs on Wikimedia Commons.
   ------------------------------------------------------------------ */

(function () {
  const img = Atlas.img;
  const IA = (id, q) => 'https://archive.org/details/' + id + (q ? '?q=' + encodeURIComponent('"' + q + '"') : '');
  const HANSARD = 'https://api.parliament.uk/historic-hansard/commons/';

  const PORTRAITS = {
    churchill: img('Sir Winston Churchill - 19086236948.jpg', 'Winston Churchill', 'Yousuf Karsh, 1941. Library and Archives Canada'),
    dewitt: img('John L. DeWitt crop.jpg', 'John L. DeWitt', 'U.S. Army'),
    fdr: img('Franklin D. Roosevelt - NARA - 196898.jpg', 'Franklin D. Roosevelt', 'U.S. National Archives'),
    macarthur: img('MacArthur Manila (cropped).jpg', 'Douglas MacArthur', 'U.S. Army, 1945'),
    marshall: img('General George C. Marshall, LOC portrait.jpg', 'George C. Marshall', 'Library of Congress, about 1944'),
    murphy: img('Justice Frank Murphy.jpg', 'Frank Murphy', 'Library of Congress'),
    nimitz: img('Chester Nimitz-fleet-admiral.jpg', 'Chester W. Nimitz', 'U.S. Navy, about 1945'),
    truman: img('Harry S Truman, bw half-length photo portrait, facing front, 1945-crop.jpg', 'Harry S. Truman', 'Library of Congress, 1945'),
    wainwright: img('Jonathan M. Wainwright - Official Portrait.jpg', 'Jonathan Wainwright', 'U.S. Army, 1946')
  };

  const BATTLES = [
    {
      id: 'shanghai-nanjing',
      name: 'Shanghai and Nanking',
      start: '1937-08-13', end: '1938-01-31',
      lat: 32.06, lng: 118.8,
      place: 'Shanghai and Nanking, China',
      theater: 'China, Burma, and India',
      result: 'japan',
      sideLabels: { allied: 'China', japan: 'Japan' },
      commanders: { allied: 'Generalissimo Chiang Kai-shek; Gen. Tang Shengzhi at Nanking', japan: 'Gen. Iwane Matsui' },
      forces: { allied: 'about 700,000 at Shanghai', japan: 'about 300,000 at Shanghai' },
      casualties: { allied: 250000, japan: 60000, kind: '(the battle for Shanghai)', note: 'Rough estimates for three months of fighting at Shanghai. They do not count the people killed at Nanking after the city fell: upwards of 100,000 in six weeks according to one passage of the postwar tribunal\'s judgment, more than 200,000 according to another, and 300,000 by China\'s count.' },
      summary: 'Japan had taken Manchuria from China in 1931. In July 1937 a clash near Peiping grew into full war. China\'s leader, Chiang Kai-shek, chose to fight for Shanghai, the country\'s greatest port, where the world\'s reporters could watch. Three months of street fighting cost him his best divisions. The Japanese then drove nearly 200 miles up the Yangtze River to the capital, Nanking, which fell on December 13. For six weeks afterward Japanese soldiers murdered prisoners and civilians and assaulted women throughout the city. About twenty Westerners who had stayed, among them American missionaries and a German businessman, marked off a safety zone that sheltered some 200,000 people.',
      significance: 'China did not surrender. Its government moved a thousand miles inland to Chungking and fought on for eight years, tying down most of Japan\'s army. What happened at Nanking is still a source of anger between China and Japan, where some politicians and writers have played it down or denied it.',
      images: [
        img('A Chinese squad deployed outside Shanghai.jpg', 'Chinese soldiers outside Shanghai, 1937.', 'Public domain.'),
        img('Some members of the International Committee for Nanking Safety Zone on Dec 13, 1937.jpg', 'Members of the committee of foreigners who set up the Nanking Safety Zone, December 13, 1937. John Rabe is at the center.', 'Public domain.'),
        img('USS Panay sinking after Japanese air attack.jpg', 'The American gunboat Panay sinks in the Yangtze River near Nanking after Japanese planes bombed it, December 12, 1937.', 'U.S. Navy.')
      ],
      journal: [
        {
          quote: 'Although the extent of the atrocities was denied by Japanese witnesses the contrary evidence of neutral witnesses of different nationalities and undoubted responsibility is overwhelming. This orgy of crime started with the capture of the City on the 12th December 1937 and did not cease until early in February 1938.',
          who: 'International Military Tribunal for the Far East', role: 'Judges from eleven Allied countries, who tried Japan\'s wartime leaders in Tokyo from 1946 to 1948. From their verdict on General Matsui, who was hanged.', side: 'allied',
          date: 'November 1948', source: 'Judgment of the International Military Tribunal for the Far East (1948)',
          verified: true, ref: IA('cia-readingroom-document-cia-rdp83-00415r002100050004-8', 'the contrary evidence of neutral witnesses of different nationalities'), refTitle: 'Judgment of the International Military Tribunal for the Far East (1948), verdicts, as released by the U.S. government'
        }
      ]
    },
    {
      id: 'pearl-harbor',
      name: 'Pearl Harbor',
      start: '1941-12-07', end: '1941-12-07',
      lat: 21.36, lng: 202.05,
      place: 'Pearl Harbor, Oahu, Hawaii',
      theater: 'Central Pacific',
      result: 'japan',
      campaign: 'kido-butai',
      commanders: { allied: 'Adm. Husband Kimmel, Lt. Gen. Walter Short', japan: 'Adm. Isoroku Yamamoto, Vice Adm. Chuichi Nagumo, Cmdr. Mitsuo Fuchida' },
      forces: { allied: '8 battleships and about 90 other ships in harbor; about 390 aircraft on the island', japan: '6 aircraft carriers and 353 attacking aircraft' },
      casualties: { allied: 3581, japan: 65, note: '2,403 Americans were killed, 1,177 of them aboard the battleship Arizona. Japan lost 29 aircraft and five small submarines.' },
      summary: 'By 1941 the United States had cut off Japan\'s oil to force it out of China. Japan decided instead to seize the oil of the Dutch East Indies, and to cripple the one force that could stop it: the American fleet at Pearl Harbor. Just before 8 a.m. on a Sunday, the first of 353 planes from six carriers reached the harbor. In two hours they sank or damaged all eight battleships and destroyed most of the aircraft on the island, parked wingtip to wingtip against sabotage. The three American aircraft carriers were at sea and were not touched. Neither were the fuel tanks and repair yards.',
      significance: 'A great success that lost Japan the war. It united a divided country overnight: Congress declared war the next day with one vote against. Germany declared war on the United States four days later.',
      images: [
        img('The USS Arizona (BB-39) burning after the Japanese attack on Pearl Harbor - NARA 195617 - Edit.jpg', 'The battleship Arizona burns after her ammunition exploded, December 7, 1941.', 'U.S. National Archives.'),
        img('USS SHAW exploding Pearl Harbor Nara 80-G-16871 2.jpg', 'The destroyer Shaw explodes during the second wave of the attack.', 'U.S. Navy. U.S. National Archives.'),
        img('Shokaku Pearl Harbor 1st Wave.jpg', 'Japanese planes warm up on the carrier Shokaku before taking off for Pearl Harbor.', 'Japanese navy photograph. U.S. Naval History and Heritage Command.')
      ],
      journal: [
        {
          quote: 'The Japanese Government regrets to have to notify hereby the American Government that in view of the attitude of the American Government it cannot but consider that it is impossible to reach an agreement through further negotiations.',
          who: 'Government of Japan', role: 'Last sentence of the note its ambassador handed to the Secretary of State in Washington. It was meant to arrive half an hour before the attack; decoding it took too long, and it was delivered an hour after. It does not mention war.', side: 'japan',
          date: 'December 7, 1941', source: 'Foreign Relations of the United States: Japan, 1931–1941, volume II (U.S. Government Printing Office, 1943)',
          verified: true, ref: IA('foreign-relations-of-the-united-states-1931-1941-volume-joseph-v-fuller-tyler-de', 'impossible to reach an agreement through further negotiations'), refTitle: 'Foreign Relations of the United States: Japan, 1931–1941, volume II (U.S. Government Printing Office, 1943)'
        },
        {
          quote: 'In all my fifty years of public service I have never seen a document that was more crowded with infamous falsehoods and distortions—infamous falsehoods and distortions on a scale so huge that I never imagined until today that any Government on this planet was capable of uttering them.',
          who: 'Cordell Hull', role: 'Secretary of State, to the Japanese ambassador after reading the note. He already knew that Pearl Harbor had been attacked.', side: 'allied',
          date: 'December 7, 1941', source: 'Memorandum of the conversation, printed in Foreign Relations of the United States: Japan, 1931–1941, volume II (U.S. Government Printing Office, 1943)',
          verified: true, ref: IA('foreign-relations-of-the-united-states-1931-1941-volume-joseph-v-fuller-tyler-de', 'In all my fifty years of public service'), refTitle: 'Foreign Relations of the United States: Japan, 1931–1941, volume II (U.S. Government Printing Office, 1943)'
        },
        {
          quote: 'Yesterday, December 7th, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan. … No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.',
          who: 'President Franklin D. Roosevelt', role: 'Asking Congress to declare war', side: 'allied',
          date: 'December 8, 1941', source: 'Address to a joint session of Congress', portrait: 'fdr',
          verified: true, ref: 'https://en.wikisource.org/wiki/Pearl_Harbor_speech', refTitle: 'Pearl Harbor speech (Wikisource)'
        }
      ]
    },
    {
      id: 'malaya-singapore',
      name: 'Malaya and the Fall of Singapore',
      start: '1941-12-08', end: '1942-02-15',
      lat: 1.35, lng: 103.82,
      place: 'Malaya and Singapore',
      theater: 'Southeast Asia',
      result: 'japan',
      campaign: 'malaya',
      sideLabels: { allied: 'Britain, India, and Australia', japan: 'Japan' },
      commanders: { allied: 'Lt. Gen. Arthur Percival', japan: 'Lt. Gen. Tomoyuki Yamashita' },
      forces: { allied: 'about 140,000 over the campaign', japan: 'about 70,000' },
      casualties: { allied: 138000, japan: 9800, note: 'About 130,000 of the Allied losses were prisoners, the largest surrender in British history. Many later died building a railway in Burma for their captors. After the surrender the Japanese army killed many thousands of Chinese residents of Singapore.' },
      summary: 'Singapore was Britain\'s great naval base in Asia, guarding the sea road between the Indian Ocean and the Pacific. Its big guns faced the sea. The Japanese came by land. They landed in northern Malaya about an hour before the attack on Pearl Harbor, and two days later their planes sank the only two British battleships in the region. In ten weeks they came 600 miles down the peninsula, going around each British line through the jungle, many of them on bicycles. On February 15, 1942, short of water and with a million civilians in the city, the British commander surrendered to an army a third the size of his own.',
      significance: 'Britain\'s worst defeat of the war. In all of Southeast Asia it ended the belief that European empires could not be beaten, and after 1945 the colonies did not accept their old rulers back for long.',
      images: [
        img('The Sinking of HMS Prince of Wales by Japanese Aircraft Off Malaya, December 1941 HU2675.jpg', 'Sailors leave the sinking battleship Prince of Wales, December 10, 1941.', 'Imperial War Museums.'),
        img('Surrender Singapore.jpg', 'General Percival, at right, walks to surrender Singapore under a white flag, February 15, 1942.', 'Imperial War Museums.')
      ],
      journal: [
        {
          quote: 'Singapore was, of course, a naval base rather than a fortress. It depended upon the command of the sea, which again depends upon the command of the air. Its permanent fortifications and batteries were constructed from a naval point of view. The various defence lines which had been constructed in Johore were not successfully held. The field works constructed upon the island itself to defend the fortress were not upon a sufficiently large scale.',
          who: 'Winston Churchill', role: 'Prime Minister of Britain, to Parliament nine days after the surrender', side: 'allied',
          date: 'February 24, 1942', source: 'Speech in the House of Commons', portrait: 'churchill',
          verified: true, ref: HANSARD + '1942/feb/24/ministerial-changes', refTitle: 'Hansard, House of Commons, 24 February 1942'
        }
      ]
    },
    {
      id: 'bataan',
      name: 'Bataan and Corregidor',
      start: '1941-12-08', end: '1942-05-06',
      lat: 14.55, lng: 120.45,
      place: 'Luzon, Philippines',
      theater: 'Southwest Pacific',
      result: 'japan',
      campaign: 'homma',
      sideLabels: { allied: 'United States and the Philippines', japan: 'Japan' },
      commanders: { allied: 'Gen. Douglas MacArthur, then Lt. Gen. Jonathan Wainwright; Maj. Gen. Edward King on Bataan', japan: 'Lt. Gen. Masaharu Homma' },
      forces: { allied: 'about 80,000 on Bataan, most of them Filipino', japan: 'about 75,000 by the final attack' },
      casualties: { allied: 0, japan: 0, hideBars: true, heading: 'Losses', kind: '', note: 'About 76,000 American and Filipino soldiers surrendered on Bataan and 11,000 more on Corregidor. On the march out of Bataan, between 5,000 and 18,000 Filipinos and about 600 Americans died, and thousands more died in the prison camp in the weeks after.' },
      summary: 'Hours after Pearl Harbor, Japanese bombers caught General MacArthur\'s planes on the ground near Manila. When the Japanese army landed, MacArthur pulled his American and Filipino troops back into the Bataan Peninsula and the island fort of Corregidor. There was not enough food for them there, and with the fleet wrecked no help could come. In March President Roosevelt ordered MacArthur to Australia. Starving and sick with malaria, the men on Bataan surrendered on April 9. Their captors marched them 65 miles in the heat with little food or water, beating and killing those who fell behind. Corregidor held out until May 6.',
      significance: 'The largest surrender in American history, and the longest stand anyone made against Japan\'s first offensive. When news of the march reached the United States in 1944, it hardened feeling against Japan. General Homma was tried and executed after the war.',
      images: [
        img('The March of Death. Along the March (on which) these prisoners were photographed, they have their hands tied behind... - NARA - 532548.tif', 'American prisoners on the march out of Bataan, their hands tied behind them, April 1942.', 'Photograph captured from the Japanese. U.S. National Archives.'),
        img('Malinta Tunnel Surrender, Corregidor Island (1942).jpeg', 'American and Filipino soldiers surrender at the mouth of the tunnel on Corregidor, May 1942.', 'Photograph captured from the Japanese. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'With broken heart and head bowed in sadness but not in shame … I report … that today I must arrange terms for the surrender of the fortified islands of Manila Bay. … Please say to the nation that my troops and I have accomplished all that is humanly possible and that we have upheld the best traditions of the United States and its Army. … With profound regret and with continued pride in my gallant troops, I go to meet the Japanese commander.',
          who: 'Lt. Gen. Jonathan Wainwright', role: 'American commander in the Philippines, in his last radio message to President Roosevelt from Corregidor', side: 'allied',
          date: 'May 6, 1942', source: 'Radio message, quoted in Louis Morton, The Fall of the Philippines (U.S. Army official history, 1953)', portrait: 'wainwright',
          verified: true, ref: IA('TheFallOfThePhilippines', 'With broken heart and head bowed in sadness'), refTitle: 'Louis Morton, The Fall of the Philippines (U.S. Army official history, 1953)'
        },
        {
          quote: 'Denied food and water, robbed of their personal possessions and equipment, forced to march under the hot sun and halt in areas where even the most primitive sanitary facilities were lacking, clubbed, beaten, and bayoneted by their Japanese conquerors, General King\'s men made their way into captivity.',
          who: 'Louis Morton', role: 'U.S. Army historian, summing up the evidence given at General Homma\'s trial. This is a historian\'s account, written eleven years later, not an eyewitness\'s.', side: 'allied',
          date: 'Written in 1953, of April 1942', source: 'Louis Morton, The Fall of the Philippines (U.S. Army official history, 1953)',
          verified: true, ref: IA('TheFallOfThePhilippines', 'clubbed, beaten, and bayoneted by their Japanese conquerors'), refTitle: 'Louis Morton, The Fall of the Philippines (U.S. Army official history, 1953)'
        }
      ]
    },
    {
      id: 'incarceration',
      name: 'The Incarceration of Japanese Americans',
      start: '1942-02-19', end: '1945-09-04',
      lat: 36.73, lng: 241.93,
      place: 'The West Coast of the United States, and ten camps inland',
      theater: 'United States',
      result: 'none', resultLabel: 'Removal and confinement',
      sideLabels: { allied: 'Japanese Americans', japan: 'U.S. government and Army' },
      commanders: { allied: 'Community leaders were arrested by the FBI in the first days of the war', japan: 'President Franklin D. Roosevelt; Lt. Gen. John L. DeWitt, Western Defense Command' },
      forces: { allied: 'about 120,000 people, two-thirds of them United States citizens and about half of them children', japan: 'The Army carried out the removal. A civilian agency, the War Relocation Authority, ran the camps.' },
      casualties: { allied: 0, japan: 0, hideBars: true, heading: 'The cost', kind: '', note: 'No Japanese American living in the United States was ever convicted of spying or sabotage for Japan. Families lost homes, farms, and businesses. In 1988 Congress apologized and paid $20,000 to each surviving person who had been confined.' },
      summary: 'After Pearl Harbor, fear of invasion mixed with old prejudice on the West Coast. On February 19, 1942, President Roosevelt signed an order letting the Army remove anyone it chose from military areas. That spring the Army ordered every person of Japanese descent out of California and the western parts of Oregon and Washington. Families had days to sell or store what they owned. They were held first at fairgrounds and racetracks, some in horse stalls, and then sent to ten camps in deserts and swamps inland, behind barbed wire and guard towers. Nothing like it was done to German or Italian Americans as groups. Meanwhile some 33,000 Japanese Americans served in the American armed forces, many of them from the camps. The Army lifted the last of its orders in September 1945, and the last camp closed in March 1946.',
      significance: 'The Supreme Court upheld the removal in 1944. In 1983 a commission set up by Congress found that it had not been a military necessity; its causes were race prejudice, war hysteria, and a failure of political leadership.',
      images: [
        img('JapaneseAmericanGrocer1942.jpg', 'The day after Pearl Harbor, the owner of this store in Oakland, a University of California graduate, put up this sign. The store was closed when its owners were removed.', 'Dorothea Lange, March 1942. Library of Congress.'),
        img('Photograph of Members of the Mochida Family Awaiting Evacuation - NARA - 537505.jpg', 'The Mochida family of Hayward, California, wait with their baggage for the bus, May 8, 1942. Each person wears an identification tag.', 'Dorothea Lange. U.S. National Archives.'),
        img('Photograph of Dust Storm at Manzanar War Relocation Authority Center, 07-03-1942 - NARA - 539961.jpg', 'A dust storm at the Manzanar camp in the California desert, July 3, 1942.', 'Dorothea Lange. U.S. National Archives.'),
        img('2nd Battalion, 442nd RCT near Saint-Dié 1944-11-13.jpg', 'Japanese American soldiers of the 442nd Regimental Combat Team in France, November 1944.', 'U.S. Army.')
      ],
      journal: [
        {
          quote: 'The successful prosecution of the war requires every possible protection against espionage and against sabotage … I hereby authorize and direct the Secretary of War, and the Military Commanders whom he may from time to time designate, whenever he or any designated Commander deems such action necessary or desirable, to prescribe military areas in such places and of such extent as he or the appropriate Military Commander may determine, from which any or all persons may be excluded',
          who: 'President Franklin D. Roosevelt', role: 'Executive Order 9066. The order names no group; the Army applied it to people of Japanese descent.', side: 'allied',
          date: 'February 19, 1942', source: 'Executive Order 9066', portrait: 'fdr',
          verified: true, ref: 'https://en.wikisource.org/wiki/Executive_Order_9066', refTitle: 'Executive Order 9066 (Wikisource)'
        },
        {
          quote: 'In the war in which we are now engaged racial affinities are not severed by migration. The Japanese race is an enemy race and while many second and third generation Japanese born on United States soil, possessed of United States citizenship, have become “Americanized”, the racial strains are undiluted.',
          who: 'Lt. Gen. John L. DeWitt', role: 'Army commander on the West Coast, recommending the removal to the Secretary of War. Quoted here as evidence of the reasoning behind the policy.', side: 'allied',
          date: 'February 14, 1942', source: 'Final Report: Japanese Evacuation from the West Coast, 1942 (U.S. Government Printing Office, 1943)', portrait: 'dewitt',
          verified: true, ref: IA('japaneseevacuati00dewi', 'The Japanese race is an enemy race'), refTitle: 'Final Report: Japanese Evacuation from the West Coast, 1942 (1943)'
        },
        {
          quote: 'Such exclusion goes over “the very brink of constitutional power,” and falls into the ugly abyss of racism. … I dissent, therefore, from this legalization of racism. Racial discrimination in any form and in any degree has no justifiable part whatever in our democratic way of life.',
          who: 'Justice Frank Murphy', role: 'One of three Supreme Court justices who voted against the removal in the case of Fred Korematsu, a welder from Oakland who had refused to go', side: 'civilian',
          date: 'December 18, 1944', source: 'Dissenting opinion, Korematsu v. United States', portrait: 'murphy',
          verified: true, ref: 'https://en.wikisource.org/wiki/Korematsu_v._United_States/Dissent_Murphy', refTitle: 'Korematsu v. United States, dissent of Justice Murphy (Wikisource)'
        },
        {
          quote: 'If, in the judgment of military and Federal authorities, evacuation of Japanese residents from the West coast is a primary step toward assuring the safety of this Nation, we will have no hesitation in complying with the necessities implicit in that judgment. But, if, on the other hand, such evacuation is primarily a measure whose surface urgency cloaks the desires of political or other pressure groups who want us to leave merely from motives of self-interest, we feel that we have every right to protest and to demand equitable judgment on our merits as American citizens.',
          who: 'Mike Masaoka', role: 'Age 26, national secretary of the Japanese American Citizens League, testifying to a committee of Congress in San Francisco four days after the order. Other Japanese Americans thought the League should have refused to cooperate.', side: 'civilian',
          date: 'February 23, 1942', source: 'Hearings of the House Select Committee Investigating National Defense Migration, part 29 (1942)',
          verified: true, ref: IA('nationaldefensem29unit', 'we will have no hesitation in complying with the necessities implicit in that judgment'), refTitle: 'National Defense Migration: Hearings, part 29 (U.S. House of Representatives, 1942)'
        }
      ]
    },
    {
      id: 'doolittle',
      name: 'The Doolittle Raid',
      start: '1942-04-18', end: '1942-04-18',
      lat: 35.68, lng: 139.76,
      place: 'Tokyo and four other Japanese cities',
      theater: 'Japan',
      result: 'allied', resultLabel: 'Raid carried out',
      campaign: 'doolittle',
      commanders: { allied: 'Lt. Col. James Doolittle, Vice Adm. William Halsey', japan: 'Gen. Hideki Tojo, prime minister and war minister' },
      forces: { allied: '16 B-25 bombers and 80 airmen, launched from the carrier Hornet', japan: 'fighters and anti-aircraft guns, taken by surprise' },
      casualties: { allied: 0, japan: 0, hideBars: true, heading: 'Losses', kind: '', note: 'Of the 80 airmen, 3 died in crash landings and 8 were captured, of whom 3 were executed and 1 died in prison. About 50 people were killed in Japan. Searching for the airmen, Japanese troops laid waste the Chinese provinces where they had come down; by some estimates as many as 250,000 Chinese were killed.' },
      summary: 'Four months after Pearl Harbor the news was all bad, and President Roosevelt wanted Japan bombed. No American airfield was in range. So sixteen Army bombers, far too big to land on a ship, were lashed to the deck of an aircraft carrier and taken across the Pacific. Spotted by a patrol boat, they took off 650 miles from Japan, farther out than planned. They bombed Tokyo and four other cities at midday and flew on toward China. All ran out of fuel. Chinese villagers and soldiers helped most of the crews to safety.',
      significance: 'The damage was slight and the effect was large. Americans had their first good news of the war. Japan\'s admirals, shamed that the emperor\'s capital had been bombed, pressed ahead with a plan to push their defenses out to Midway.',
      images: [
        img('USS Hornet (CV-8) launching B-25B Mitchell bomber during the Doolittle Raid on 18 April 1942.jpg', 'An Army B-25 bomber takes off from the carrier Hornet, April 18, 1942.', 'U.S. Navy. U.S. National Archives.'),
        img('Doolittle Raid crew of Lt Hoover in China 1942.jpg', 'One of the bomber crews in China with the people who helped them, April 1942.', 'U.S. Air Force.')
      ],
      journal: [
        {
          quote: 'With the apparent certainty of being forced to land in enemy territory or to perish at sea, General Doolittle personally led a squadron of Army bombers, manned by volunteer crews, in a highly destructive raid on the Japanese mainland.',
          who: 'Medal of Honor citation for James H. Doolittle', role: 'Read at the White House when President Roosevelt gave him the medal. “Highly destructive” was generous: the raid did little damage.', side: 'allied',
          date: 'May 1942', source: 'Medal of Honor Recipients, 1863–1973 (U.S. Senate, 1973)',
          verified: true, ref: IA('medalofhonorreci00wash', 'General Doolittle personally led a squadron of Army'), refTitle: 'Medal of Honor Recipients, 1863–1973 (U.S. Senate, 1973)'
        }
      ]
    },
    {
      id: 'coral-sea',
      name: 'The Coral Sea',
      start: '1942-05-04', end: '1942-05-08',
      lat: -15.2, lng: 155.5,
      place: 'Coral Sea, between Australia and the Solomon Islands',
      theater: 'Southwest Pacific',
      result: 'allied', resultLabel: 'Japanese invasion turned back',
      commanders: { allied: 'Rear Adm. Frank Jack Fletcher, Rear Adm. Aubrey Fitch', japan: 'Vice Adm. Shigeyoshi Inoue, Vice Adm. Takeo Takagi' },
      forces: { allied: '2 aircraft carriers and about 130 planes', japan: '3 aircraft carriers and about 130 planes' },
      casualties: { allied: 656, japan: 966, heading: 'Deaths', kind: '', note: 'The United States lost the carrier Lexington, a destroyer, and a tanker. Japan lost a small carrier, and its two large carriers were too damaged or too short of planes to fight at Midway a month later.' },
      summary: 'A Japanese fleet set out to land troops at Port Moresby, on the south coast of New Guinea, within bombing range of Australia. American codebreakers had read enough of its orders to have two carriers waiting. For the first time in history, a sea battle was fought by ships that never saw each other: every blow was struck by aircraft. On May 7 American planes sank a small Japanese carrier. On May 8 each side found the other\'s big carriers. The Lexington was hit and later torn apart by explosions of her own gasoline fumes. The invasion fleet turned back.',
      significance: 'The first time a Japanese advance was stopped. Japan then tried to take Port Moresby by land, over the Kokoda Track.',
      images: [
        img('Large explosion aboard USS Lexington (CV-2), 8 May 1942 (80-G-16651).jpg', 'An explosion aboard the carrier Lexington after she was abandoned, May 8, 1942.', 'U.S. Navy. U.S. National Archives.'),
        img('USS Lexington (CV-2) being abandoned on 8 May 1942, with destroyers standing by (80-G-7403).jpg', 'The crew of the Lexington leave the ship as destroyers stand by.', 'U.S. Navy. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'Fire fighting efforts were still being made until the engineering plant was abandoned, when all water pressure was gone. At this time I asked Admiral Fitch for destroyers to come alongside and pass over fire hoses, thinking we might control the fire if we got water. … However, by this time the fire was beyond control.',
          who: 'Capt. Frederick C. Sherman', role: 'Commanding officer of the carrier Lexington, in his report on her loss. He was the last man off the ship.', side: 'allied',
          date: 'May 8, 1942', source: 'The Battle of the Coral Sea (U.S. Navy, Office of Naval Intelligence, 1943)',
          verified: true, ref: IA('BattleOfTheCoralSea', 'thinking we might control the fire if we got water'), refTitle: 'The Battle of the Coral Sea (U.S. Navy, Office of Naval Intelligence, 1943)'
        }
      ]
    },
    {
      id: 'midway',
      name: 'Midway',
      start: '1942-06-04', end: '1942-06-07',
      lat: 29.5, lng: 181.8,
      place: 'Northwest of Midway Atoll, central Pacific',
      theater: 'Central Pacific',
      result: 'allied',
      campaign: 'midway-us',
      commanders: { allied: 'Adm. Chester Nimitz, Rear Adm. Frank Jack Fletcher, Rear Adm. Raymond Spruance', japan: 'Adm. Isoroku Yamamoto, Vice Adm. Chuichi Nagumo' },
      forces: { allied: '3 aircraft carriers and about 360 planes, counting those on Midway', japan: '4 aircraft carriers and about 250 planes, with a large fleet following' },
      casualties: { allied: 307, japan: 3057, heading: 'Deaths', kind: '', note: 'Japan lost all four carriers and a cruiser. The United States lost the carrier Yorktown and a destroyer.' },
      summary: 'Admiral Yamamoto meant to take the island of Midway and destroy the American carriers when they came out to defend it. American codebreakers had worked out his plan, and three carriers were already waiting. On the morning of June 4, wave after wave of American torpedo planes attacked the Japanese carriers and were shot down without scoring a hit. But they drew the Japanese fighters down to the water. At that moment dive bombers arrived high overhead, unseen. In five minutes three Japanese carriers, their decks crowded with fueled and armed planes, were on fire. The fourth was sunk that afternoon, after its planes had crippled the Yorktown.',
      significance: 'Six months after Pearl Harbor, Japan lost the striking force that had carried out the attack, and with it the best of its pilots. It never went on the offensive again.',
      images: [
        img('USS Yorktown (CV-5) is hit by a torpedo on 4 June 1942.jpg', 'The carrier Yorktown is hit by a Japanese torpedo, June 4, 1942.', 'U.S. Navy. U.S. National Archives.'),
        img('Japanese aircraft carrier Hiryu burning on 5 June 1942 (NH 73064).jpg', 'The Japanese carrier Hiryu, burning and abandoned, on the morning of June 5, 1942.', 'Japanese navy photograph. U.S. Naval History and Heritage Command.'),
        img('SBD-3 Dauntless bombers of VS-8 over the burning Japanese cruiser Mikuma on 6 June 1942.jpg', 'American dive bombers over a burning Japanese cruiser, June 6, 1942.', 'U.S. Navy. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'But their group commander, Lt. Comdr. Clarence W. McClusky, Jr., making “the most important decision of the entire action,” turned northward. After searching for 45 minutes from an altitude of 19,000 feet, he sighted the Japanese force at 1002.',
          who: 'U.S. Navy, Office of Naval Intelligence', role: 'The Navy\'s first written account of the battle, printed for its own officers and marked confidential. McClusky led the dive bombers of the carrier Enterprise; he had not found the enemy where he expected and was low on fuel.', side: 'allied',
          date: 'Written in 1943, of June 4, 1942', source: 'The Battle of Midway (U.S. Navy, Office of Naval Intelligence, 1943)',
          verified: true, ref: IA('BattleOfMidwayJune1942', 'the most important decision of the entire action'), refTitle: 'The Battle of Midway (U.S. Navy, Office of Naval Intelligence, 1943)'
        },
        {
          quote: 'The loss of 4 of their finest aircraft carriers, together with 250 aircraft and some 100 of their first-line pilots deprived them of the powerful striking force with which they had achieved their conquests … from this date the balance of power in the Pacific shifted steadily to the United States side.',
          who: 'United States Strategic Bombing Survey', role: 'American naval officers who, after the war, read the Japanese records of the battle and questioned the officers who had fought it', side: 'allied',
          date: '1946', source: 'The Campaigns of the Pacific War (U.S. Strategic Bombing Survey, 1946)',
          verified: true, ref: IA('campaignsofpacif46unit', 'the balance of power in the Pacific shifted steadily to the United States side'), refTitle: 'The Campaigns of the Pacific War (U.S. Strategic Bombing Survey, 1946)'
        }
      ]
    },
    {
      id: 'kokoda-buna',
      name: 'Kokoda and Buna',
      start: '1942-07-21', end: '1943-01-22',
      lat: -8.88, lng: 147.74,
      place: 'Papua, New Guinea',
      theater: 'Southwest Pacific',
      result: 'allied',
      campaign: 'macarthur',
      sideLabels: { allied: 'Australia and the United States', japan: 'Japan' },
      commanders: { allied: 'Gen. Douglas MacArthur, Gen. Sir Thomas Blamey, Lt. Gen. Robert Eichelberger', japan: 'Maj. Gen. Tomitaro Horii' },
      forces: { allied: 'about 30,000 Australians and Americans over the campaign', japan: 'about 20,000' },
      casualties: { allied: 8500, japan: 13000, note: 'Battle casualties. Malaria and other diseases put far more Allied soldiers in the hospital than wounds did. Most of the Japanese losses were deaths, many from hunger.' },
      summary: 'In July 1942 Japanese troops landed on the north coast of Papua to take Port Moresby, the Allied base facing Australia, by walking over the mountains. The only way across was the Kokoda Track, a footpath through rain forest and over a 7,000-foot range. Young Australian soldiers fought a two-month retreat along it, to within thirty miles of Port Moresby. There the Japanese, starving at the end of their supply line, were ordered back. Australians and newly arrived Americans followed them to the coast and spent two more months attacking log bunkers in the swamps around Buna. Papuan carriers brought the supplies up the track and the wounded down.',
      significance: 'With Guadalcanal, the first defeat of the Japanese army on land, and the end of the threat to Australia. Its cost convinced MacArthur to go around Japanese strongholds from then on instead of attacking them.',
      images: [
        img('Australian 39th Battalion after the Kokoda Track campaign 1942 (AWM 013289).jpg', 'Men of the Australian 39th Battalion on parade after weeks of fighting on the Kokoda Track, September 1942.', 'Damien Parer. Australian War Memorial.'),
        img('Australian soldiers and Papuan carriers crossing the Brown River in October 1942.JPG', 'Australian soldiers and Papuan carriers cross a river on the Kokoda Track, October 1942.', 'Australian War Memorial.')
      ],
      journal: [
        {
          quote: 'With the dawn the enemy starts shooting all over. All I can do is shed tears of resentment. Now we are waiting only for death. The news that reinforcement had come turned out to be a rumor. All day we stay in the bunkers. We are filled with vexation. Comrades, are you going to stand by and watch us die? Even the invincible Imperial Army is at a loss.',
          who: 'A Japanese soldier at Buna', role: 'Diary found on the battlefield and translated by Allied intelligence. His name was not recorded.', side: 'japan',
          date: 'December 1942', source: 'Papuan Campaign: The Buna-Sanananda Operation (U.S. War Department, 1944)',
          verified: true, ref: IA('PapuanCampaign', 'All I can do is shed tears of resentment'), refTitle: 'Papuan Campaign: The Buna-Sanananda Operation (U.S. War Department, 1944)'
        }
      ]
    },
    {
      id: 'guadalcanal',
      name: 'Guadalcanal',
      start: '1942-08-07', end: '1943-02-09',
      lat: -9.43, lng: 160.05,
      place: 'Guadalcanal, Solomon Islands',
      theater: 'Southwest Pacific',
      result: 'allied',
      commanders: { allied: 'Maj. Gen. Alexander Vandegrift, Maj. Gen. Alexander Patch, Vice Adm. William Halsey', japan: 'Lt. Gen. Harukichi Hyakutake, Adm. Isoroku Yamamoto' },
      forces: { allied: 'about 60,000 Marines and soldiers over six months', japan: 'about 36,000' },
      casualties: { allied: 7100, japan: 31000, heading: 'Deaths', kind: '', note: 'About 1,600 Americans died in the fighting on land and nearly 5,000 at sea. Some 9,000 of the Japanese dead were killed by hunger and disease. Each navy lost two dozen warships.' },
      summary: 'The Japanese were building an airfield on Guadalcanal, from which bombers could cut the sea road between America and Australia. On August 7, 1942, Marines landed and took the unfinished field. Two nights later Japanese cruisers sank four Allied cruisers offshore, and the supply ships left with half their cargo still aboard. For six months the Marines, and later Army troops, held a few square miles around the airfield. The Japanese landed men by night from fast destroyers and threw them at the American lines. By the end they were starving, and their soldiers called the place Starvation Island.',
      significance: 'The first American offensive of the war. Japan lost ships, planes, and trained men here that it could not replace, and from now on it fought to hold what it had.',
      images: [
        img('United States Marines patrol on Guadalcanal in August 1942.jpg', 'A Marine patrol on Guadalcanal, August 1942.', 'U.S. Marine Corps.'),
        img('View of Henderson Field on Guadalcanal, in September 1942.jpg', 'Henderson Field, the airstrip the battle was fought for, September 1942.', 'U.S. Navy. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'In a fierce frontal attack with the Japanese blasting his guns with grenades and mortar fire, one of Sergeant Basilone\'s sections, with its gun crews, was put out of action, leaving only two men able to carry on. Moving an extra gun into position, he placed it in action, then, under continual fire, repaired another and personally manned it, gallantly holding his line until replacements arrived.',
          who: 'Medal of Honor citation for Sgt. John Basilone', role: 'Marine machine-gun sergeant from Raritan, New Jersey, for the night a Japanese division attacked the airfield. He was killed on Iwo Jima in 1945.', side: 'allied',
          date: 'October 24–25, 1942', source: 'Medal of Honor Recipients, 1863–1973 (U.S. Senate, 1973)',
          verified: true, ref: IA('medalofhonorreci00wash', 'leaving only two men able to carry on'), refTitle: 'Medal of Honor Recipients, 1863–1973 (U.S. Senate, 1973)'
        }
      ]
    },
    {
      id: 'tarawa',
      name: 'Tarawa',
      start: '1943-11-20', end: '1943-11-23',
      lat: 1.355, lng: 172.92,
      place: 'Betio Island, Tarawa Atoll, Gilbert Islands',
      theater: 'Central Pacific',
      result: 'allied',
      campaign: 'nimitz',
      commanders: { allied: 'Maj. Gen. Julian Smith, Col. David Shoup', japan: 'Rear Adm. Keiji Shibasaki' },
      forces: { allied: 'about 18,000 Marines', japan: 'about 4,800, including 1,200 Korean laborers' },
      casualties: { allied: 3300, japan: 4690, note: 'About 1,000 Marines and sailors were killed in 76 hours. Of the defenders, 17 Japanese and 129 Korean laborers were taken alive.' },
      summary: 'Betio is a coral island two miles long and half a mile wide. The Japanese had packed it with guns, concrete bunkers, and log barricades. The tide on the morning of the landing was lower than the planners had counted on. Landing boats stuck on the reef 500 yards out, and Marines waded in through chest-deep water under machine-gun fire. Only the tracked landing vehicles could cross the reef, and most of those were knocked out. It took three days to cross an island smaller than New York\'s Central Park.',
      significance: 'The first American assault on a heavily defended beach, and a shock at home when the casualty lists and photographs were published. What went wrong was studied closely: later landings had more tracked vehicles, longer bombardments, and swimmers sent ahead to scout the reefs.',
      images: [
        img('Marines take cover behind seawall at Red Beach no. 3, Tarawa.JPEG', 'Marines shelter behind the log sea wall on the beach at Tarawa, November 1943.', 'U.S. Marine Corps.'),
        img('Tarawa Atoll aerial photo Sept 1943.jpg', 'Betio Island from the air two months before the landing. The airstrip fills most of the island.', 'U.S. Navy. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'These operations opened a phase of warfare new to most of our troops. The enemy was concentrated within restricted areas, heavily fortified in pillboxes, and protected by mines and beach obstacles. Landing forces faced intense cross-fires. The enemy could be dislodged only by shattering bombardment and powerful hand-to-hand infantry assault.',
          who: 'Gen. George C. Marshall', role: 'Chief of Staff of the U.S. Army, in his official report to the Secretary of War', side: 'allied',
          date: 'Report dated September 1, 1945', source: 'Biennial Report of the Chief of Staff of the United States Army, July 1, 1943, to June 30, 1945', portrait: 'marshall',
          verified: true, ref: IA('in.ernet.dli.2015.238204', 'These operations opened a phase of warfare new to most of our troops'), refTitle: 'Biennial Report of the Chief of Staff of the United States Army, July 1, 1943, to June 30, 1945'
        }
      ]
    },
    {
      id: 'imphal-kohima',
      name: 'Imphal and Kohima',
      start: '1944-03-08', end: '1944-07-03',
      lat: 25.67, lng: 94.11,
      place: 'Manipur and the Naga Hills, northeast India',
      theater: 'China, Burma, and India',
      result: 'allied',
      campaign: 'mutaguchi',
      sideLabels: { allied: 'Britain and India', japan: 'Japan' },
      commanders: { allied: 'Lt. Gen. William Slim, Lt. Gen. Geoffry Scoones, Lt. Gen. Montagu Stopford', japan: 'Lt. Gen. Renya Mutaguchi' },
      forces: { allied: 'about 120,000 at the height, most of them Indian soldiers', japan: 'about 85,000, with several thousand men of the Indian National Army' },
      casualties: { allied: 16500, japan: 55000, note: 'More than half of the Japanese losses came from hunger and disease during the retreat. It was the worst defeat the Japanese army had yet suffered on land.' },
      summary: 'Japan had held Burma since 1942. In March 1944 its army crossed the mountains into India, hoping to capture British supply bases and to set off a revolt against British rule; Indians who wanted independence marched with it. The Japanese surrounded the town of Imphal and, farther north, the hill village of Kohima, where 1,500 men held a single ridge for two weeks. British and Indian troops were supplied entirely by air. The Japanese had brought food for three weeks. When the monsoon rains came they were still there, and starving.',
      significance: 'The turning point of the war in Burma, and the largest battle fought by the Indian Army, which by 1945 was the biggest volunteer army in history. A memorial at Kohima reads: “When you go home, tell them of us and say, for your tomorrow we gave our today.”',
      images: [
        img('IND 003698 Garrison Hill Kohima.jpg', 'Garrison Hill at Kohima after the battle, 1944.', 'Imperial War Museums.'),
        img('INDIAN TROOPS IN BURMA, 1944.jpg', 'Indian infantry of the 7th Rajput Regiment on patrol, 1944.', 'Imperial War Museums.')
      ],
      journal: [
        {
          quote: 'The bungalow of District Commissioner Charles Pawsey—he was one of the heroes of the siege—was among the bloodiest of the battlefields. The lines of his tennis court separated the fighting troops. These lines could still be traced after many days of slaughter. British tanks and Japanese batteries fought one another over open sights at 100 yards.',
          who: 'Frank Owen', role: 'British officer and journalist, writing the official account of the campaign for the Allied command in Southeast Asia', side: 'allied',
          date: 'Written in 1945, of April and May 1944', source: 'The Campaign in Burma (His Majesty\'s Stationery Office, 1946)',
          verified: true, ref: IA('campaignburma', 'The lines of his tennis court separated the fighting troops'), refTitle: 'The Campaign in Burma (His Majesty\'s Stationery Office, 1946)'
        }
      ]
    },
    {
      id: 'saipan',
      name: 'Saipan and the Philippine Sea',
      start: '1944-06-15', end: '1944-07-09',
      lat: 15.19, lng: 145.75,
      place: 'Saipan, Mariana Islands, and the sea to the west',
      theater: 'Central Pacific',
      result: 'allied',
      campaign: 'nimitz',
      commanders: { allied: 'Adm. Raymond Spruance, Lt. Gen. Holland Smith, Vice Adm. Marc Mitscher', japan: 'Lt. Gen. Yoshitsugu Saito, Vice Adm. Chuichi Nagumo, Vice Adm. Jisaburo Ozawa' },
      forces: { allied: 'about 71,000 Marines and soldiers, with 15 aircraft carriers offshore', japan: 'about 30,000 on the island, and 9 aircraft carriers at sea' },
      casualties: { allied: 16500, japan: 29000, note: 'About 3,400 Americans were killed. Nearly all of the island\'s defenders died, and so did thousands of its civilians. In the sea battle Japan lost three aircraft carriers and about 400 planes in two days.' },
      summary: 'Saipan was Japanese territory, with Japanese towns and sugar farms, and it lay within bomber range of Tokyo. When the Americans landed, Japan sent its rebuilt carrier fleet to destroy them. Its barely trained pilots were shot down so fast, on June 19, that Americans called it a turkey shoot. On the island the fighting lasted three weeks and ended with the largest suicide charge of the war. Then, at the cliffs on the northern tip, hundreds of civilian families who had been told that Americans would torture them killed themselves as interpreters begged them to stop. Navajo Marines had radioed the battle\'s messages in a code built on their own language.',
      significance: 'From airfields on Saipan and the islands beside it, the new B-29 bombers could reach every city in Japan. Japan\'s government fell within days, and some of its leaders now knew the war was lost. It went on for thirteen more months.',
      images: [
        img('Marines on Red Beach 2. Saipan. 15 June, 1944. (52305682420).jpg', 'Marines on the beach at Saipan, June 15, 1944.', 'U.S. Marine Corps. U.S. National Archives.'),
        img('Navajo Indian communication men with the Marines on Saipan landed with the first assault waves to his the beach. - NARA - 532526.tif', 'Navajo code talkers with the Marines on Saipan, June 1944.', 'U.S. Marine Corps. U.S. National Archives.'),
        img('Fighter plane contrails in the sky.jpg', 'Sailors watch the trails of fighter planes overhead during the Battle of the Philippine Sea, June 19, 1944.', 'U.S. Navy. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'The war is drawing close to the lines vital to our national defense. … Officers and men of the decisive battle force must trust in God, train thoroughly in the art of warfare and in one battle determine the fate of the Empire.',
          who: 'Adm. Soemu Toyoda', role: 'Message to his officers on taking command of Japan\'s Combined Fleet, six weeks before the battle; translated by the U.S. Navy after the war', side: 'japan',
          date: 'May 1944', source: 'The Campaigns of the Pacific War (U.S. Strategic Bombing Survey, 1946)',
          verified: true, ref: IA('campaignsofpacif46unit', 'in one battle determine the fate of the Empire'), refTitle: 'The Campaigns of the Pacific War (U.S. Strategic Bombing Survey, 1946)'
        },
        {
          quote: 'Interpreters, using public address systems, pleaded with people in caves to come out. … The primary reason for this failure was that the people had been saturated with Japanese propaganda to the effect that the Americans intended to torture and kill them. This had been repeated so often that the people came to believe it.',
          who: 'Maj. Carl W. Hoffman', role: 'Marine officer who fought on Saipan and later wrote the Marine Corps history of the battle', side: 'allied',
          date: 'Written in 1950, of July 1944', source: 'Maj. Carl W. Hoffman, Saipan: The Beginning of the End (U.S. Marine Corps, 1950)',
          verified: true, ref: IA('Saipan', 'pleaded with people in caves to come out'), refTitle: 'Maj. Carl W. Hoffman, Saipan: The Beginning of the End (U.S. Marine Corps, 1950)'
        }
      ]
    },
    {
      id: 'leyte',
      name: 'Leyte and Leyte Gulf',
      start: '1944-10-20', end: '1944-12-26',
      lat: 11.17, lng: 125.0,
      place: 'Leyte and the waters around it, Philippines',
      theater: 'Southwest Pacific',
      result: 'allied',
      campaign: 'macarthur',
      commanders: { allied: 'Gen. Douglas MacArthur, Lt. Gen. Walter Krueger, Adm. William Halsey, Vice Adm. Thomas Kinkaid', japan: 'Gen. Tomoyuki Yamashita, Adm. Soemu Toyoda, Vice Adm. Takeo Kurita' },
      forces: { allied: 'about 200,000 soldiers and more than 200 warships', japan: 'about 65,000 soldiers on Leyte by the end, and 64 warships' },
      casualties: { allied: 18500, japan: 60000, note: 'Japan lost about 49,000 soldiers on Leyte. In the sea battle of October 23 to 26 it lost four aircraft carriers, three battleships, and about 12,000 sailors.' },
      summary: 'Two and a half years after leaving the Philippines, MacArthur waded ashore on the island of Leyte beside the Philippine president. Japan sent nearly every warship it had left, in three groups, to smash the landing. The result was the largest naval battle ever fought. A decoy force of empty carriers drew the main American fleet away to the north, and Japanese battleships got through to the landing area, where a handful of small escort ships fought them until they turned back. On October 25 Japanese pilots began crashing their planes into ships on purpose.',
      significance: 'The Japanese navy was finished as a fighting fleet, and Japan was cut off from the oil of the East Indies. The kamikaze was what it had left.',
      images: [
        img('Douglas MacArthur lands Leyte1.jpg', 'General MacArthur wades ashore at Leyte, October 20, 1944.', 'U.S. Army Signal Corps. U.S. National Archives.'),
        img('Explosion on USS St. Lo (CVE-63) during Battle off Samar, 25 October 1944 (80-G-270516).jpg', 'The escort carrier St. Lo explodes after a kamikaze hit, October 25, 1944. She was the first large ship sunk by a suicide plane.', 'U.S. Navy. U.S. National Archives.')
      ],
      journal: [
        {
          quote: 'To the people of the Philippines: I have returned. By the grace of Almighty God our forces stand again on Philippine soil—soil consecrated in the blood of our two peoples. We have come, dedicated and committed, to the task of destroying every vestige of enemy control over your daily lives, and of restoring, upon a foundation of indestructible strength, the liberties of your people. … The hour of your redemption is here.',
          who: 'Gen. Douglas MacArthur', role: 'Allied commander in the Southwest Pacific, broadcasting from the beach at Leyte a few hours after the first troops landed', side: 'allied',
          date: 'October 20, 1944', source: 'Proclamation, reproduced in the U.S. Army official history', portrait: 'macarthur',
          verified: true, ref: IA('LeyteTheReturnToThePhilippines', 'I have returned. By the grace of Almighty God'), refTitle: 'M. Hamlin Cannon, Leyte: The Return to the Philippines (U.S. Army official history, 1954)'
        }
      ]
    },
    {
      id: 'manila',
      name: 'The Battle of Manila',
      start: '1945-02-03', end: '1945-03-03',
      lat: 14.59, lng: 120.98,
      place: 'Manila, Philippines',
      theater: 'Southwest Pacific',
      result: 'allied',
      campaign: 'macarthur',
      sideLabels: { allied: 'United States and the Philippines', japan: 'Japan' },
      commanders: { allied: 'Gen. Douglas MacArthur, Lt. Gen. Oscar Griswold', japan: 'Rear Adm. Sanji Iwabuchi' },
      forces: { allied: 'about 35,000 American soldiers and 3,000 Filipino guerrillas', japan: 'about 17,000 sailors and soldiers' },
      casualties: { allied: 6500, japan: 16000, note: 'About 1,000 Americans were killed. An estimated 100,000 Filipino civilians died, some in the shelling and many murdered by Japanese troops.' },
      summary: 'American columns raced into Manila on February 3 to free nearly 4,000 civilians, most of them American, who had been held for three years in a university. The Japanese general in the Philippines had taken his army into the mountains and ordered the city left alone. The admiral in command of its naval base stayed and fought. For a month the battle went house by house. MacArthur forbade air attacks to spare the city, but artillery leveled whole districts, and Japanese troops, trapped, turned on the people of the city. The old Spanish walled town was destroyed.',
      significance: 'The only battle of the Pacific war fought inside a great city, and one of the most destructive of the whole war. General Yamashita was tried and hanged for what troops in the Philippines had done, on the principle that a commander answers for the crimes of his men.',
      images: [
        img('Santo Tomas Internment Camp Liberation .jpg', 'Freed civilian prisoners at Santo Tomas University in Manila, February 1945.', 'U.S. Army.'),
        img('Manila Walled City Destruction May 1945.jpg', 'The old walled city of Manila in May 1945.', 'U.S. Army.')
      ],
      journal: [
        {
          quote: 'Millions upon millions of dollars\' worth of damage had been done and, as a final shocking note of tragedy, an estimated 100,000 Filipino civilians had lost their lives during the battle. In brief, Manila\'s economic, political, and social life would have to start over almost from scratch.',
          who: 'Robert Ross Smith', role: 'U.S. Army historian. This is a historian\'s summing-up, written from the Army\'s records.', side: 'allied',
          date: 'Written in 1963, of March 1945', source: 'Triumph in the Philippines (U.S. Army official history, 1963)',
          verified: true, ref: IA('TriumphInThePhilippines', 'an estimated 100,000 Filipino civilians had lost their lives during the battle'), refTitle: 'Robert Ross Smith, Triumph in the Philippines (U.S. Army official history, 1963)'
        }
      ]
    },
    {
      id: 'iwo-jima',
      name: 'Iwo Jima',
      start: '1945-02-19', end: '1945-03-26',
      lat: 24.78, lng: 141.32,
      place: 'Iwo Jima, Volcano Islands',
      theater: 'Central Pacific',
      result: 'allied',
      campaign: 'nimitz',
      commanders: { allied: 'Adm. Raymond Spruance, Lt. Gen. Holland Smith, Maj. Gen. Harry Schmidt', japan: 'Lt. Gen. Tadamichi Kuribayashi' },
      forces: { allied: 'about 70,000 Marines', japan: 'about 21,000' },
      casualties: { allied: 26000, japan: 20000, note: 'About 6,800 Americans were killed. It was the only battle of the Marines\' Pacific war in which their losses were greater than the defenders\'. About 1,000 of the 21,000 Japanese survived.' },
      summary: 'Iwo Jima is eight square miles of volcanic rock halfway between the American bomber bases and Tokyo. Its commander knew he could not win and meant to make the Americans pay. He dug eleven miles of tunnels, forbade the usual suicide charges, and told each man to kill ten of the enemy before he died. The Marines landed on beaches of soft black ash under guns they could not see. On the fifth day they raised a flag on the island\'s one mountain, a moment caught in the most famous photograph of the war. The battle went on for another month.',
      significance: 'The island\'s airfields gave damaged bombers a place to land, and more than two thousand did. What it cost to take eight square miles made American planners dread an invasion of Japan itself.',
      images: [
        img('A Marine assault squad on beach at Iwo Jima awaits orders to move out. Wrecked planes on landing strip in background. (53409940181).jpg', 'Marines on the black sand beach at Iwo Jima wait for the order to move, February 1945.', 'U.S. Marine Corps.'),
        img('First Iwo Jima Flag Raising.jpg', 'The first flag raised on Mount Suribachi, February 23, 1945. A larger flag replaced it that afternoon, and the photograph of the second raising became famous.', 'Staff Sgt. Louis R. Lowery, U.S. Marine Corps.')
      ],
      journal: [
        {
          quote: 'Among the Americans who served on Iwo Island uncommon valor was a common virtue.',
          who: 'Adm. Chester W. Nimitz', role: 'Commander of the Pacific Fleet, in a statement issued when the island was declared secure', side: 'allied',
          date: 'March 1945', source: 'Quoted in Iwo Jima: Amphibious Epic (U.S. Marine Corps, 1954)', portrait: 'nimitz',
          verified: true, ref: IA('IwoJimaAmphibiousEpic-nsia', 'uncommon valor was a common virtue'), refTitle: 'Lt. Col. Whitman S. Bartley, Iwo Jima: Amphibious Epic (U.S. Marine Corps, 1954)'
        },
        {
          quote: 'The fighting was exceptionally heavy and it was a month before organized resistance terminated. The Japanese defense grew more desperate as our advance moved toward the shores of their homeland.',
          who: 'Gen. George C. Marshall', role: 'Chief of Staff of the U.S. Army, in his official report to the Secretary of War', side: 'allied',
          date: 'Report dated September 1, 1945', source: 'Biennial Report of the Chief of Staff of the United States Army, July 1, 1943, to June 30, 1945', portrait: 'marshall',
          verified: true, ref: IA('in.ernet.dli.2015.238204', 'The Japanese defense grew more desperate as our advance moved'), refTitle: 'Biennial Report of the Chief of Staff of the United States Army, July 1, 1943, to June 30, 1945'
        }
      ]
    },
    {
      id: 'tokyo',
      name: 'The Firebombing of Tokyo',
      start: '1945-03-09', end: '1945-03-10',
      lat: 35.7, lng: 139.8,
      place: 'Tokyo, Japan',
      theater: 'Japan',
      result: 'allied', resultLabel: 'City burned',
      sideLabels: { allied: 'U.S. Army Air Forces', japan: 'Tokyo' },
      commanders: { allied: 'Maj. Gen. Curtis LeMay', japan: 'The city\'s fire brigades and neighborhood associations' },
      forces: { allied: '334 B-29 bombers carrying about 1,665 tons of firebombs', japan: 'few night fighters, and no shelters that could withstand fire' },
      casualties: { allied: 0, japan: 0, hideBars: true, heading: 'The dead', kind: '', note: 'Between 80,000 and 100,000 people died in one night, nearly all of them civilians, and about a million were left homeless. Fourteen bombers were lost.' },
      summary: 'For months B-29s from the Mariana Islands had bombed Japanese factories from high altitude and mostly missed. A new commander changed everything about the method. On the night of March 9 the bombers came in low, one at a time, loaded with firebombs, and aimed at the most crowded district of Tokyo, a square of wooden houses and small workshops. Wind joined the fires into one. It burned sixteen square miles and boiled the water in the canals where people had jumped to escape. Over the next five months the same method burned out more than sixty Japanese cities.',
      significance: 'More people died that night than in any other air raid of the war. It drew little protest in America at the time, which shows how far four years of war had moved people\'s sense of what could be done to an enemy\'s cities.',
      images: [
        img('Incendaries-b29.jpg', 'B-29 bombers drop firebombs over Japan, May 1945.', 'U.S. Army Air Forces.'),
        img('USAAF photo of Tokyo after the 10 March air raid.jpg', 'Tokyo from the air after the raid of March 10, 1945. The light areas are burned out.', 'U.S. Army Air Forces.')
      ],
      journal: [
        {
          quote: 'One thousand six hundred and sixty-seven tons of bombs were dropped on Tokyo in the first attack. The chosen areas were saturated. Fifteen square miles of Tokyo\'s most densely populated area were burned to the ground. The weight and intensity of this attack caught the Japanese by surprise. No subsequent urban area attack was equally destructive.',
          who: 'United States Strategic Bombing Survey', role: 'A team of American civilians and officers sent to Japan in 1945 to measure what the bombing had done', side: 'allied',
          date: 'July 1, 1946', source: 'United States Strategic Bombing Survey, Summary Report (Pacific War), July 1, 1946',
          verified: true, ref: IA('summaryreportpac00unit', 'The chosen areas were saturated'), refTitle: 'United States Strategic Bombing Survey, Summary Report (Pacific War), July 1, 1946'
        }
      ]
    },
    {
      id: 'okinawa',
      name: 'Okinawa',
      start: '1945-04-01', end: '1945-06-22',
      lat: 26.2, lng: 127.72,
      place: 'Okinawa, Ryukyu Islands, Japan',
      theater: 'Japan',
      result: 'allied',
      campaign: 'nimitz',
      commanders: { allied: 'Lt. Gen. Simon Bolivar Buckner Jr., killed June 18; Adm. Raymond Spruance', japan: 'Lt. Gen. Mitsuru Ushijima' },
      forces: { allied: 'about 183,000 soldiers and Marines in the landing force, and 1,300 ships', japan: 'about 100,000, including more than 20,000 Okinawans drafted on the island' },
      casualties: { allied: 49000, japan: 110000, note: 'About 12,500 Americans were killed, 4,900 of them sailors, most by kamikaze planes. About 110,000 Japanese and Okinawan troops died. Okinawan civilians caught between the armies died in numbers estimated from 40,000 to more than 100,000.' },
      summary: 'Okinawa is 350 miles from Japan, close enough to be the base for an invasion. The landing on April 1 met almost no one. The Japanese were waiting in the south of the island, in lines of caves and tunnels around an old castle, and it took 82 days of fighting in rain and mud to break them. Offshore, nearly two thousand kamikaze planes dived on the fleet. The island\'s people were trapped in the middle. The Japanese army drafted them, students included, took their food and shelters, and told them the Americans would torture them. Many families killed themselves.',
      significance: 'The last and bloodiest battle of the Pacific war. Its cost weighed heavily when American leaders decided how to end the war. The United States kept Okinawa until 1972, and American bases cover a large part of the island today.',
      images: [
        img('SC 205191 - INVASION OF OKINAWA. Men of 7th Infantry Division head for the beaches of Okinawa in LVTs.jpg', 'Soldiers of the 7th Infantry Division head for the beach at Okinawa, April 1, 1945.', 'U.S. Army Signal Corps. U.S. National Archives.'),
        img('USS Bunker Hill hit by two Kamikazes.jpg', 'The carrier Bunker Hill burns after two kamikaze planes hit her within thirty seconds, May 11, 1945.', 'U.S. Navy. U.S. National Archives.'),
        img('A Marine signals his comrade to hold fire as a Japanese civilian emerges from a cave on Okinawa. (49685458348).jpg', 'A Marine signals to hold fire as a civilian comes out of a cave on Okinawa, 1945.', 'U.S. Marine Corps.')
      ],
      journal: [
        {
          quote: 'The price paid for Okinawa was dear. The final toll of American casualties was the highest experienced in any campaign against the Japanese. Total American battle casualties were 49,151, of which 12,520 were killed or missing and 36,631 wounded.',
          who: 'U.S. Army historians on Okinawa', role: 'Four soldier-historians who went through the battle with the troops and then wrote the Army\'s official history of it', side: 'allied',
          date: 'Written in 1947', source: 'Roy E. Appleman and others, Okinawa: The Last Battle (U.S. Army official history, 1948)',
          verified: true, ref: IA('OkinawaTheLastBattle', 'The price paid for Okinawa was dear'), refTitle: 'Roy E. Appleman and others, Okinawa: The Last Battle (U.S. Army official history, 1948)'
        },
        {
          quote: 'About 17,000 Okinawans between the ages of seventeen and forty-five were drafted to serve as Boeitai. In addition, about 750 male students of the middle schools, fourteen years of age and over, were organized into Blood and Iron for the Emperor Duty Units and trained for guerilla warfare.',
          who: 'U.S. Army historians on Okinawa', role: 'From the same history, on how the Japanese army filled its ranks before the battle. “Boeitai” were a home guard used as laborers and soldiers.', side: 'allied',
          date: 'Written in 1947, of early 1945', source: 'Roy E. Appleman and others, Okinawa: The Last Battle (U.S. Army official history, 1948)',
          verified: true, ref: IA('OkinawaTheLastBattle', 'male students of the middle schools, fourteen years of age and over'), refTitle: 'Roy E. Appleman and others, Okinawa: The Last Battle (U.S. Army official history, 1948)'
        },
        {
          quote: 'Private Doss refused to seek cover and remained in the fire-swept area with the many stricken, carrying them one by one to the edge of the escarpment and there lowering them on a rope-supported litter down the face of a cliff to friendly hands.',
          who: 'Medal of Honor citation for Pfc. Desmond T. Doss', role: 'Army medic from Lynchburg, Virginia. His religion forbade him to carry a weapon. The citation counts about 75 wounded men on that cliff.', side: 'allied',
          date: 'April 29 to May 21, 1945', source: 'Medal of Honor Recipients, 1863–1973 (U.S. Senate, 1973)',
          verified: true, ref: IA('medalofhonorreci00wash', 'lowering them on a rope-supported litter down the face of a cliff'), refTitle: 'Medal of Honor Recipients, 1863–1973 (U.S. Senate, 1973)'
        }
      ]
    },
    {
      id: 'hiroshima',
      name: 'Hiroshima and Nagasaki',
      start: '1945-08-06', end: '1945-08-09',
      lat: 34.395, lng: 132.455,
      place: 'Hiroshima and Nagasaki, Japan',
      theater: 'Japan',
      result: 'allied', resultLabel: 'Two cities destroyed',
      sideLabels: { allied: 'United States', japan: 'Hiroshima and Nagasaki' },
      commanders: { allied: 'President Harry S. Truman; Col. Paul Tibbets, pilot of the Enola Gay; Maj. Charles Sweeney, pilot of Bockscar', japan: 'Field Marshal Shunroku Hata, whose army headquarters was in Hiroshima' },
      forces: { allied: 'two bombs, each carried by a single B-29', japan: 'about 300,000 people in Hiroshima and 260,000 in Nagasaki' },
      casualties: { allied: 0, japan: 0, hideBars: true, heading: 'The dead', kind: '', note: 'About 70,000 to 80,000 people died in Hiroshima on the first day and about 40,000 in Nagasaki. By the end of 1945, burns and radiation sickness had raised the totals to roughly 140,000 and 70,000. Among the dead were thousands of Korean forced laborers and a few American prisoners of war.' },
      summary: 'American, British, and refugee scientists had worked in secret for three years to build a bomb from the energy inside atoms. On July 26, 1945, the Allies warned Japan to surrender or face “prompt and utter destruction.” Japan\'s government did not answer. At 8:15 on the morning of August 6, one bomb exploded over the center of Hiroshima, and a city of 300,000 was mostly gone. On August 8 the Soviet Union declared war on Japan. On August 9 a second bomb destroyed much of Nagasaki. Six days later the emperor announced that Japan would surrender.',
      significance: 'The only times nuclear weapons have been used in war. Whether the bombs were needed to end the war without an invasion, and whether using them on cities was right, have been argued ever since. The three sources here do not agree.',
      images: [
        img('Atomic cloud over Hiroshima - NARA 542192 - Edit.jpg', 'The cloud over Hiroshima, photographed from one of the three planes on the mission, August 6, 1945.', 'U.S. Army Air Forces. U.S. National Archives.'),
        img('Hiroshima aftermath.jpg', 'Hiroshima after the bomb. The pilot of the plane that dropped it signed this print years later.', 'U.S. Navy.'),
        img('Atomic cloud over Nagasaki from Koyagi-jima.jpeg', 'The cloud over Nagasaki, photographed from an island six miles away, August 9, 1945.', 'Hiromichi Matsuda.')
      ],
      journal: [
        {
          quote: 'Suddenly—the time is approximately 8:14—the whole valley is filled by a garish light which resembles the magnesium light used in photography, and I am conscious of a wave of heat. I jump to the window to find out the cause of this remarkable phenomenon, but I see nothing more than that brilliant yellow light. … I am sprayed by fragments of glass. The entire window frame has been forced into the room.',
          who: 'Father John A. Siemes', role: 'German Jesuit priest and professor, living about two kilometers outside Hiroshima. He spent the day carrying the injured out of the city.', side: 'civilian',
          date: 'August 6, 1945', source: 'Eyewitness account printed in The Atomic Bombings of Hiroshima and Nagasaki (Manhattan Engineer District, U.S. Army, 1946)',
          verified: true, ref: IA('14110660R.nlm.nih.gov', 'the whole valley is filled by a garish light'), refTitle: 'The Atomic Bombings of Hiroshima and Nagasaki (Manhattan Engineer District, U.S. Army, 1946)'
        },
        {
          quote: 'The world will note that the first atomic bomb was dropped on Hiroshima, a military base. That was because we wished in this first attack to avoid, in so far as possible, the killing of civilians. … I realize the tragic significance of the atomic bomb. Its production and its use were not lightly undertaken by this Government.',
          who: 'President Harry S. Truman', role: 'Radio address to the American people on the day of the second bomb. Hiroshima held an army headquarters; it was also a city of about 300,000 people.', side: 'allied',
          date: 'August 9, 1945', source: 'Radio report to the nation, printed in the Department of State Bulletin', portrait: 'truman',
          verified: true, ref: IA('sim_department-of-state-bulletin_1945-08-12_13_320', 'the first atomic bomb was dropped on Hiroshima, a military base'), refTitle: 'Department of State Bulletin, August 12, 1945'
        },
        {
          quote: 'Based on a detailed investigation of all the facts, and supported by the testimony of the surviving Japanese leaders involved, it is the Survey\'s opinion that certainly prior to 31 December 1945, and in all probability prior to 1 November 1945, Japan would have surrendered even if the atomic bombs had not been dropped, even if Russia had not entered the war, and even if no invasion had been planned or contemplated.',
          who: 'United States Strategic Bombing Survey', role: 'The government\'s own study of the air war, a year later. Many historians think this conclusion was too confident.', side: 'allied',
          date: 'July 1, 1946', source: 'United States Strategic Bombing Survey, Summary Report (Pacific War), July 1, 1946',
          verified: true, ref: IA('summaryreportpac00unit', 'Japan would have surrendered even if the atomic bombs had not been dropped'), refTitle: 'United States Strategic Bombing Survey, Summary Report (Pacific War), July 1, 1946'
        }
      ]
    },
    {
      id: 'manchuria',
      name: 'The Soviet Invasion of Manchuria',
      start: '1945-08-09', end: '1945-08-20',
      lat: 45.75, lng: 126.65,
      place: 'Manchuria, northern Korea, Sakhalin, and the Kurile Islands',
      theater: 'China, Burma, and India',
      result: 'allied',
      campaign: 'soviet',
      sideLabels: { allied: 'Soviet Union and Mongolia', japan: 'Japan' },
      commanders: { allied: 'Marshal Aleksandr Vasilevsky', japan: 'Gen. Otozo Yamada' },
      forces: { allied: 'about 1.5 million', japan: 'about 700,000 Japanese troops, many of them new recruits, and 200,000 local troops' },
      casualties: { allied: 36000, japan: 84000, note: 'The Soviet figure is the army\'s own count of about 12,000 dead and 24,000 wounded. The Japanese figure is a Soviet estimate of the dead. About 600,000 Japanese soldiers were taken prisoner and held for years in Soviet labor camps, where some 60,000 died.' },
      summary: 'The Soviet Union had stayed out of the war against Japan while it fought Germany. At a meeting with Roosevelt and Churchill early in 1945, Stalin promised to join in three months after Germany\'s defeat. Three months to the day, on August 8, two days after Hiroshima, the Soviet Union declared war. Its armies crossed into Manchuria from three sides and broke the Japanese army there in under two weeks. They also took northern Korea, the southern half of Sakhalin, and the Kurile Islands.',
      significance: 'Japan\'s leaders had been hoping the Soviet Union would help them bargain for better peace terms. That hope ended overnight. Many historians think the Soviet attack counted as much as the atomic bombs in Japan\'s decision to surrender. It also left Korea divided, and Soviet troops handed captured Japanese weapons to China\'s Communists.',
      images: [
        img('Soviet soldiers posing at the throne of Emperor Kangde, Sep 1945.jpg', 'Soviet soldiers at the throne of the emperor of Manchukuo, September 1945.', 'Public domain.')
      ],
      journal: [
        {
          quote: 'I have only a simple announcement to make. I can\'t hold a regular press conference today, but this announcement is so important I thought I would call you in. Russia has declared war on Japan. That is all.',
          who: 'President Harry S. Truman', role: 'To reporters called into his office at the White House', side: 'allied',
          date: 'August 8, 1945', source: 'Statement printed in the Department of State Bulletin', portrait: 'truman',
          verified: true, ref: IA('sim_department-of-state-bulletin_1945-08-12_13_320', 'Russia has declared war on Japan'), refTitle: 'Department of State Bulletin, August 12, 1945'
        },
        {
          quote: 'This action of the Soviet Government should materially shorten the war and save the loss of many lives.',
          who: 'James F. Byrnes', role: 'Secretary of State, in a statement the same afternoon, two days after the first atomic bomb and one day before the second', side: 'allied',
          date: 'August 8, 1945', source: 'Statement printed in the Department of State Bulletin',
          verified: true, ref: IA('sim_department-of-state-bulletin_1945-08-12_13_320', 'should materially shorten the war and save the loss of many lives'), refTitle: 'Department of State Bulletin, August 12, 1945'
        }
      ]
    },
    {
      id: 'surrender',
      name: 'Japan Surrenders',
      start: '1945-08-15', end: '1945-09-02',
      lat: 35.35, lng: 139.76,
      place: 'Tokyo Bay, Japan',
      theater: 'Japan',
      result: 'allied',
      sideLabels: { allied: 'Allied powers', japan: 'Japan' },
      commanders: { allied: 'Gen. Douglas MacArthur, Supreme Commander for the Allied Powers; Adm. Chester Nimitz', japan: 'Emperor Hirohito; Foreign Minister Mamoru Shigemitsu; Gen. Yoshijiro Umezu' },
      forces: { allied: 'more than 250 Allied warships in Tokyo Bay', japan: 'about 7 million men still under arms, in Japan and across Asia' },
      casualties: { allied: 0, japan: 0, hideBars: true, heading: 'The cost of the war', kind: '', note: 'The war in Asia and the Pacific killed an estimated 25 to 30 million people. More than half were Chinese, and most were civilians. More than 2 million Japanese servicemen and several hundred thousand Japanese civilians died, and about 111,000 Americans.' },
      summary: 'After the second atomic bomb and the Soviet attack, Japan\'s six top leaders split three to three on whether to surrender. They asked the emperor to decide, something that was almost never done, and he chose to end the war. That night young army officers tried to seize the palace and stop the announcement, and failed. At noon on August 15 the people of Japan heard their emperor\'s voice on the radio for the first time. On September 2, on the deck of the battleship Missouri in Tokyo Bay, Japanese officials signed the surrender in a ceremony that took twenty-three minutes.',
      significance: 'The end of the Second World War. American forces occupied Japan for seven years. The emperor kept his throne but not his power, and a new constitution gave up the right to make war.',
      images: [
        img('Shigemitsu-signs-surrender 2.jpg', 'Foreign Minister Shigemitsu signs the surrender for Japan aboard the Missouri, September 2, 1945.', 'U.S. Army Signal Corps.'),
        img('Douglas MacArthur signs formal surrender.jpg', 'General MacArthur signs for the Allies. Behind him stand General Wainwright, freed from a prison camp days earlier, and the British general who surrendered Singapore.', 'U.S. Navy.')
      ],
      journal: [
        {
          quote: 'We command all Our people forthwith to cease hostilities, to lay down their arms and faithfully to carry out all the provisions of Instrument of Surrender and the General Orders issued by the Japanese Imperial Government and the Japanese Imperial General Headquarters hereunder.',
          who: 'Emperor Hirohito', role: 'Proclamation issued in Tokyo on the day of the surrender ceremony, in the official English translation. An emperor speaks of himself as “We.”', side: 'japan',
          date: 'September 2, 1945', source: 'Proclamation printed in the Department of State Bulletin',
          verified: true, ref: IA('sim_department-of-state-bulletin_1945-09-09_13_324', 'We command all Our'), refTitle: 'Department of State Bulletin, September 9, 1945'
        },
        {
          quote: 'There on that small piece of American soil anchored in Tokyo Harbor the Japanese have just officially laid down their arms. They have signed terms of unconditional surrender. … It was a long road to Tokyo—and a bloody one. We shall not forget Pearl Harbor. The Japanese militarists will not forget the U.S.S. Missouri.',
          who: 'President Harry S. Truman', role: 'Radio address to the American people as the ceremony ended', side: 'allied',
          date: 'September 1, 1945, in Washington', source: 'Address printed in the Department of State Bulletin', portrait: 'truman',
          verified: true, ref: IA('sim_department-of-state-bulletin_1945-09-02_13_323', 'We shall not forget Pearl Harbor'), refTitle: 'Department of State Bulletin, September 2, 1945'
        }
      ]
    }
  ];

  const CAMPAIGNS = [
    {
      id: 'kido-butai', name: 'The Pearl Harbor Strike Force', side: 'japan',
      army: 'First Air Fleet: six aircraft carriers and their escorts', commander: 'Chuichi Nagumo',
      start: '1941-11-26', end: '1941-12-23',
      description: 'Six aircraft carriers crossed 3,500 miles of the empty North Pacific in radio silence, refueling at sea in winter storms, to launch 350 planes at the American fleet in Hawaii.',
      path: [
        [45.0, 147.7, '1941-11-26', 'Hitokappu Bay, Kurile Islands'],
        [42.5, 168.0, '1941-12-01', 'North Pacific, in radio silence'],
        [40.5, 184.0, '1941-12-04', 'Refueling at sea'],
        [32.0, 202.5, '1941-12-06', 'Turn south at high speed'],
        [26.0, 202.0, '1941-12-07', 'Launch point, 230 miles north of Oahu'],
        [34.0, 170.0, '1941-12-15', 'Return across the North Pacific'],
        [34.0, 132.4, '1941-12-23', 'Home waters, Japan']
      ]
    },
    {
      id: 'malaya', name: 'Yamashita\'s Drive on Singapore', side: 'japan',
      army: 'Japanese Twenty-fifth Army', commander: 'Tomoyuki Yamashita',
      start: '1941-12-08', end: '1942-02-15',
      description: 'Landing in southern Thailand an hour before the attack on Pearl Harbor, Yamashita\'s army went 600 miles down the Malay Peninsula in ten weeks, many of its soldiers on bicycles, and took Singapore from behind.',
      path: [
        [7.2, 100.6, '1941-12-08', 'Landing at Singora, Thailand'],
        [6.27, 100.42, '1941-12-12', 'Jitra'],
        [4.6, 101.08, '1941-12-28', 'Ipoh'],
        [3.83, 101.4, '1942-01-07', 'Slim River'],
        [3.14, 101.69, '1942-01-11', 'Kuala Lumpur'],
        [1.47, 103.76, '1942-01-31', 'Johore, across the strait from Singapore'],
        [1.29, 103.85, '1942-02-15', 'Singapore surrenders']
      ]
    },
    {
      id: 'homma', name: 'The Conquest of the Philippines', side: 'japan',
      army: 'Japanese Fourteenth Army', commander: 'Masaharu Homma',
      start: '1941-12-18', end: '1942-05-06',
      description: 'Homma\'s army landed north of Manila two weeks after Pearl Harbor and expected to finish in fifty days. The American and Filipino defenders pulled back into the Bataan Peninsula and held out for five months.',
      path: [
        [22.6, 120.3, '1941-12-18', 'Takao, Formosa'],
        [16.1, 120.2, '1941-12-22', 'Landing at Lingayen Gulf'],
        [14.6, 120.98, '1942-01-02', 'Manila'],
        [14.55, 120.45, '1942-04-09', 'Bataan surrenders'],
        [14.38, 120.57, '1942-05-06', 'Corregidor surrenders']
      ]
    },
    {
      id: 'doolittle', name: 'The Doolittle Raid', side: 'allied',
      army: 'USS Hornet, carrying sixteen Army bombers', commander: 'James Doolittle',
      start: '1942-04-02', end: '1942-04-19',
      description: 'An aircraft carrier took Army bombers, which had never before flown from a ship, to within 650 miles of Japan. They bombed Tokyo and flew on toward China, because they could not land back on the carrier.',
      path: [
        [37.8, 237.6, '1942-04-02', 'San Francisco'],
        [38.0, 180.5, '1942-04-13', 'Meets the carrier Enterprise north of Midway'],
        [35.5, 153.0, '1942-04-18', 'Bombers launched, 650 miles from Japan'],
        [35.68, 139.69, '1942-04-18', 'Tokyo'],
        [28.97, 118.87, '1942-04-19', 'Crash landings in eastern China']
      ]
    },
    {
      id: 'midway-japan', name: 'Nagumo\'s Carriers at Midway', side: 'japan',
      army: 'First Carrier Striking Force: four aircraft carriers', commander: 'Chuichi Nagumo',
      start: '1942-05-27', end: '1942-06-05',
      description: 'Four of the six carriers that had attacked Pearl Harbor sailed to seize Midway Island and draw out what was left of the American fleet. None of the four came back.',
      path: [
        [34.0, 132.4, '1942-05-27', 'Hashirajima anchorage, Japan'],
        [33.5, 150.0, '1942-05-30', 'North Pacific'],
        [35.0, 170.0, '1942-06-02', 'Hidden in fog'],
        [30.6, 180.7, '1942-06-04', 'Northwest of Midway: three carriers hit in five minutes'],
        [31.5, 180.9, '1942-06-05', 'The fourth carrier sinks']
      ]
    },
    {
      id: 'midway-us', name: 'The American Carriers at Midway', side: 'allied',
      army: 'Task Forces 16 and 17: three aircraft carriers', commander: 'Frank Jack Fletcher and Raymond Spruance',
      start: '1942-05-28', end: '1942-06-06',
      description: 'American codebreakers had read enough of the Japanese plan to know where and when. Three carriers, one of them patched up in three days after the Coral Sea, waited northeast of Midway where the Japanese did not expect them.',
      path: [
        [21.35, 202.05, '1942-05-28', 'Pearl Harbor'],
        [32.0, 187.0, '1942-06-02', '“Point Luck,” northeast of Midway'],
        [31.3, 183.5, '1942-06-04', 'Dive bombers launched'],
        [30.8, 181.5, '1942-06-06', 'Pursuit, then return to Pearl Harbor']
      ]
    },
    {
      id: 'macarthur', name: 'MacArthur\'s Road Back', side: 'allied',
      army: 'Southwest Pacific Area: American and Australian forces', commander: 'Douglas MacArthur',
      start: '1942-07-20', end: '1945-03-03',
      description: 'Ordered out of the Philippines in 1942, MacArthur promised to return. It took two and a half years: over the mountains of Papua, then in leaps along the north coast of New Guinea, each one landing where the Japanese were weakest and leaving their strong garrisons cut off behind.',
      path: [
        [-27.47, 153.03, '1942-07-20', 'Headquarters at Brisbane, Australia'],
        [-9.44, 147.18, '1942-09-25', 'Port Moresby'],
        [-8.65, 148.4, '1943-01-22', 'Buna'],
        [-6.73, 147.0, '1943-09-16', 'Lae'],
        [-2.53, 140.7, '1944-04-22', 'Hollandia'],
        [-1.18, 136.08, '1944-05-27', 'Biak'],
        [2.05, 128.3, '1944-09-15', 'Morotai'],
        [11.17, 125.0, '1944-10-20', 'Leyte'],
        [16.1, 120.3, '1945-01-09', 'Lingayen Gulf'],
        [14.6, 120.98, '1945-03-03', 'Manila']
      ]
    },
    {
      id: 'nimitz', name: 'The Central Pacific Drive', side: 'allied',
      army: 'U.S. Pacific Fleet, with Marine and Army divisions', commander: 'Chester Nimitz',
      start: '1943-11-10', end: '1945-04-01',
      description: 'A new fleet built since Pearl Harbor crossed the Pacific one island group at a time. Each step put American airfields closer to Japan: the Gilberts, the Marshalls, the Marianas, Iwo Jima, Okinawa.',
      path: [
        [21.35, 202.05, '1943-11-10', 'Pearl Harbor'],
        [1.43, 172.98, '1943-11-20', 'Tarawa'],
        [9.19, 167.42, '1944-01-31', 'Kwajalein'],
        [11.5, 162.3, '1944-02-17', 'Eniwetok'],
        [15.19, 145.75, '1944-06-15', 'Saipan'],
        [13.45, 144.78, '1944-07-21', 'Guam'],
        [7.0, 134.25, '1944-09-15', 'Peleliu'],
        [24.78, 141.32, '1945-02-19', 'Iwo Jima'],
        [26.4, 127.75, '1945-04-01', 'Okinawa']
      ]
    },
    {
      id: 'mutaguchi', name: 'The March on India', side: 'japan',
      army: 'Japanese Fifteenth Army', commander: 'Renya Mutaguchi',
      start: '1944-03-08', end: '1944-07-20',
      description: 'Three Japanese divisions crossed the mountains from Burma into India carrying three weeks of food, counting on captured British supplies for the rest. They captured none.',
      path: [
        [23.2, 94.3, '1944-03-08', 'Across the Chindwin River'],
        [25.1, 94.36, '1944-03-21', 'Ukhrul'],
        [25.67, 94.11, '1944-04-04', 'Kohima'],
        [24.95, 94.2, '1944-06-22', 'The road to Imphal is reopened'],
        [23.2, 94.3, '1944-07-20', 'Retreat to the Chindwin']
      ]
    },
    {
      id: 'slim', name: 'The Road Back into Burma', side: 'allied',
      army: 'British Fourteenth Army: Indian, British, and African divisions', commander: 'William Slim',
      start: '1944-11-15', end: '1945-05-03',
      description: 'Most of the soldiers of the Fourteenth Army were Indian. Supplied by air, it followed the beaten Japanese across the Chindwin and the Irrawaddy, took Mandalay, and reached Rangoon just before the monsoon.',
      path: [
        [24.8, 93.94, '1944-11-15', 'Imphal'],
        [23.2, 94.3, '1944-12-04', 'Kalewa, on the Chindwin'],
        [21.2, 94.9, '1945-02-14', 'Across the Irrawaddy'],
        [20.88, 95.86, '1945-03-04', 'Meiktila'],
        [21.97, 96.08, '1945-03-20', 'Mandalay'],
        [16.8, 96.15, '1945-05-03', 'Rangoon']
      ]
    },
    {
      id: 'soviet', name: 'The Soviet Invasion of Manchuria', side: 'allied',
      army: 'Soviet Far East Command', commander: 'Aleksandr Vasilevsky',
      start: '1945-08-09', end: '1945-08-22',
      description: 'A million and a half Soviet soldiers, many moved across Siberia after the defeat of Germany, struck Japanese-held Manchuria from three sides. Tank columns crossed desert and mountains the Japanese had thought impassable.',
      path: [
        [49.6, 117.4, '1945-08-09', 'Across the border from Mongolia and Siberia'],
        [46.0, 121.0, '1945-08-12', 'Over the Greater Khingan Mountains'],
        [43.88, 125.32, '1945-08-19', 'Hsinking, capital of Manchukuo'],
        [41.8, 123.43, '1945-08-20', 'Mukden'],
        [38.85, 121.25, '1945-08-22', 'Port Arthur']
      ]
    }
  ];

  const EVENTS = [
    { date: '1937-07-07', title: 'Fighting at the Marco Polo Bridge near Peiping begins the war between Japan and China' },
    { date: '1938-10-27', title: 'Japan takes Hankow and Canton; China\'s government retreats inland to Chungking' },
    { date: '1939-09-01', title: 'Germany invades Poland; war begins in Europe' },
    { date: '1940-09-27', title: 'Japan signs the Tripartite Pact with Germany and Italy' },
    { date: '1941-07-26', title: 'The United States freezes Japan\'s funds, cutting off its oil' },
    { date: '1941-12-08', title: 'The United States and Britain declare war on Japan' },
    { date: '1941-12-25', title: 'Hong Kong surrenders to Japan' },
    { date: '1942-03-09', title: 'The Dutch East Indies surrender to Japan' },
    { date: '1942-03-11', title: 'General MacArthur leaves the Philippines for Australia' },
    { date: '1943-04-18', title: 'American fighters shoot down Admiral Yamamoto\'s plane' },
    { date: '1943-05-30', title: 'American troops retake Attu in the Aleutian Islands of Alaska' },
    { date: '1943-11-22', title: 'Roosevelt, Churchill, and Chiang Kai-shek meet at Cairo' },
    { date: '1944-07-18', title: 'General Tojo resigns as Japan\'s prime minister' },
    { date: '1944-11-24', title: 'B-29 bombers from Saipan raid Tokyo for the first time' },
    { date: '1945-04-12', title: 'President Roosevelt dies; Harry Truman takes office' },
    { date: '1945-05-08', title: 'Germany surrenders' },
    { date: '1945-07-16', title: 'The first atomic bomb is tested in New Mexico' },
    { date: '1945-07-26', title: 'The Potsdam Declaration demands Japan\'s surrender' }
  ];

  const SOURCES = [
    { title: 'Foreign Relations of the United States: Japan, 1931–1941, volume II', author: 'U.S. Department of State', year: 1943, url: 'https://archive.org/details/foreign-relations-of-the-united-states-1931-1941-volume-joseph-v-fuller-tyler-de' },
    { title: 'The Department of State Bulletin, 1945', author: 'U.S. Department of State', year: 1945, url: 'https://archive.org/details/sim_department-of-state-bulletin_1945-08-12_13_320' },
    { title: 'Hansard: debates of the House of Commons, 1942', author: 'UK Parliament', year: 1942, url: 'https://api.parliament.uk/historic-hansard/sittings/1942' },
    { title: 'Executive Order 9066', author: 'Franklin D. Roosevelt', year: 1942, url: 'https://en.wikisource.org/wiki/Executive_Order_9066' },
    { title: 'Final Report: Japanese Evacuation from the West Coast, 1942', author: 'Lt. Gen. John L. DeWitt, Western Defense Command', year: 1943, url: 'https://archive.org/details/japaneseevacuati00dewi' },
    { title: 'National Defense Migration: Hearings, part 29 (San Francisco)', author: 'U.S. House Select Committee Investigating National Defense Migration', year: 1942, url: 'https://archive.org/details/nationaldefensem29unit' },
    { title: 'Korematsu v. United States, 323 U.S. 214: dissent of Justice Murphy', author: 'Supreme Court of the United States', year: 1944, url: 'https://en.wikisource.org/wiki/Korematsu_v._United_States/Dissent_Murphy' },
    { title: 'The Fall of the Philippines (United States Army in World War II)', author: 'Louis Morton', year: 1953, url: 'https://archive.org/details/TheFallOfThePhilippines' },
    { title: 'The Battle of the Coral Sea (Combat Narrative)', author: 'U.S. Navy, Office of Naval Intelligence', year: 1943, url: 'https://archive.org/details/BattleOfTheCoralSea' },
    { title: 'The Battle of Midway (Combat Narrative)', author: 'U.S. Navy, Office of Naval Intelligence', year: 1943, url: 'https://archive.org/details/BattleOfMidwayJune1942' },
    { title: 'Papuan Campaign: The Buna-Sanananda Operation', author: 'U.S. War Department, Military Intelligence Division', year: 1944, url: 'https://archive.org/details/PapuanCampaign' },
    { title: 'Medal of Honor Recipients, 1863–1973', author: 'U.S. Senate, Committee on Veterans\' Affairs', year: 1973, url: 'https://archive.org/details/medalofhonorreci00wash' },
    { title: 'Biennial Report of the Chief of Staff of the United States Army, July 1, 1943, to June 30, 1945', author: 'Gen. George C. Marshall', year: 1945, url: 'https://archive.org/details/in.ernet.dli.2015.238204' },
    { title: 'The Campaign in Burma', author: 'Frank Owen, for South East Asia Command', year: 1946, url: 'https://archive.org/details/campaignburma' },
    { title: 'Saipan: The Beginning of the End', author: 'Maj. Carl W. Hoffman, U.S. Marine Corps', year: 1950, url: 'https://archive.org/details/Saipan' },
    { title: 'The Campaigns of the Pacific War', author: 'U.S. Strategic Bombing Survey, Naval Analysis Division', year: 1946, url: 'https://archive.org/details/campaignsofpacif46unit' },
    { title: 'Leyte: The Return to the Philippines (United States Army in World War II)', author: 'M. Hamlin Cannon', year: 1954, url: 'https://archive.org/details/LeyteTheReturnToThePhilippines' },
    { title: 'Triumph in the Philippines (United States Army in World War II)', author: 'Robert Ross Smith', year: 1963, url: 'https://archive.org/details/TriumphInThePhilippines' },
    { title: 'Iwo Jima: Amphibious Epic', author: 'Lt. Col. Whitman S. Bartley, U.S. Marine Corps', year: 1954, url: 'https://archive.org/details/IwoJimaAmphibiousEpic-nsia' },
    { title: 'Okinawa: The Last Battle (United States Army in World War II)', author: 'Roy E. Appleman, James M. Burns, Russell A. Gugeler, and John Stevens', year: 1948, url: 'https://archive.org/details/OkinawaTheLastBattle' },
    { title: 'Summary Report (Pacific War)', author: 'U.S. Strategic Bombing Survey', year: 1946, url: 'https://archive.org/details/summaryreportpac00unit' },
    { title: 'The Atomic Bombings of Hiroshima and Nagasaki', author: 'Manhattan Engineer District, U.S. Army', year: 1946, url: 'https://archive.org/details/14110660R.nlm.nih.gov' },
    { title: 'Judgment of the International Military Tribunal for the Far East: verdicts', author: 'International Military Tribunal for the Far East', year: 1948, url: 'https://archive.org/details/cia-readingroom-document-cia-rdp83-00415r002100050004-8' }
  ];

  const TOURS = [
    {
      id: 'from-china-to-tokyo-bay', title: 'How Did the War Begin, and How Did It End?', grades: '6–9', minutes: 35,
      question: 'The war in Asia lasted eight years and crossed a third of the globe. What were its turning points?',
      summary: 'Nine stops from Shanghai in 1937 to Tokyo Bay in 1945. Students watch Japan\'s empire spread across the map and then shrink, and meet the people who gave the orders and the people who lived through them.',
      stops: [
        { title: 'A war already four years old', battle: 'shanghai-nanjing', entry: 0,
          text: 'For China the war began in 1937. Start the timeline and watch how long Japan and China fight before anyone else joins.',
          ask: ['Who wrote this source, and when? What were they trying to decide?', 'Why might a tribunal put more weight on “neutral witnesses”?'] },
        { title: 'December 7', battle: 'pearl-harbor', entry: 0,
          text: 'Japan needs oil and decides to take it. First it has to deal with the American fleet. Play the route of the six carriers.',
          ask: ['Read the Japanese note. Does it say that Japan is going to war?', 'Now read what Hull and Roosevelt said. Which words show how they wanted Americans to see the attack?'] },
        { title: 'Six months of victories', campaign: 'malaya',
          text: 'In the same hours as Pearl Harbor, Japan attacks Malaya, the Philippines, and Hong Kong. Watch the map turn red.',
          ask: ['How far did this army travel in ten weeks? What does the map show about why Singapore mattered?'] },
        { title: 'Five minutes at Midway', battle: 'midway', entry: 1,
          text: 'Six months after Pearl Harbor, four of the carriers that attacked it are sunk in a day.',
          ask: ['What did Japan lose here besides ships?', 'The first source calls one pilot\'s choice “the most important decision of the entire action.” What was it?'] },
        { title: 'Island by island', campaign: 'nimitz',
          text: 'The American fleet crosses the Pacific in jumps. Each one brings airfields closer to Japan.',
          ask: ['Why go around some islands instead of capturing every one?', 'Find Saipan. Why did its capture matter more than most?'] },
        { title: '“The fate of the Empire”', battle: 'saipan', entry: 0,
          text: 'Japan\'s admiral stakes everything on one battle, and loses it.',
          ask: ['What is Toyoda asking of his men? What does he seem to know about Japan\'s chances?', 'Read the second source. Why did so many civilians refuse to surrender?'] },
        { title: 'The last battle', battle: 'okinawa', entry: 0,
          text: 'Okinawa is the last stop before Japan itself.',
          ask: ['How old were the students in the second source? What does it mean that an army was drafting them?', 'How might these numbers have looked to someone planning an invasion of Japan?'] },
        { title: 'August 6', battle: 'hiroshima', entry: 0,
          text: 'One plane, one bomb.',
          ask: ['What does Father Siemes notice first? What does he not yet understand?', 'Compare what Truman says about Hiroshima with the facts in the entry.'] },
        { title: 'Tokyo Bay', battle: 'surrender', entry: 0,
          text: 'Six years and one day after the war began in Europe, it ends on the deck of a battleship.',
          ask: ['Why does the emperor command his people to obey the surrender? Who might not have?', 'Truman links two ships and two harbors. Why?'] }
      ]
    },
    {
      id: 'loyalty-and-fear', title: 'Who Counts as an American in Wartime?', grades: '7–12', minutes: 30,
      question: 'In 1942 the government confined 120,000 people without charge or trial. How was that decision made, and who objected?',
      summary: 'Five stops, four of them documents from one entry: the president\'s order, the general\'s reasoning, a young citizen\'s testimony, and a Supreme Court justice\'s dissent.',
      stops: [
        { title: 'The day after', battle: 'pearl-harbor', entry: 2,
          text: 'Start with the mood of December 1941.',
          ask: ['What feelings is Roosevelt speaking to? How might they spill over onto neighbors who looked like the enemy?'] },
        { title: 'The order', battle: 'incarceration', entry: 0,
          text: 'Ten weeks later the president signs Executive Order 9066.',
          ask: ['Whom does the order name? Whom does it not name?', 'What power does it hand over, and to whom?'] },
        { title: 'The reasoning', battle: 'incarceration', entry: 1,
          text: 'The general who carried out the order explains why he thought it was needed.',
          ask: ['What is his evidence? What does he assume?', 'By his reasoning, could any citizen of Japanese descent ever prove loyalty?'] },
        { title: 'A citizen answers', battle: 'incarceration', entry: 3,
          text: 'Four days after the order, a 26-year-old speaks to a committee of Congress.',
          ask: ['What does Masaoka agree to, and on what condition?', 'What choices did he have? What would you have advised him to say?'] },
        { title: 'The dissent', battle: 'incarceration', entry: 2,
          text: 'In 1944 the Supreme Court upholds the removal, six to three.',
          ask: ['Which of DeWitt\'s ideas is Murphy answering?', 'Murphy lost the vote. Why read a losing opinion?', 'Look at the last photograph in this entry. What does it add to the argument?'] }
      ]
    },
    {
      id: 'ending-the-war', title: 'Was There Another Way to End It?', grades: '9–12', minutes: 35,
      question: 'In 1945 Japan was beaten but would not surrender. What did American leaders know, what did they choose, and what do the sources say about whether it was necessary?',
      summary: 'Seven stops through the last six months, ending with three sources on Hiroshima that disagree with one another.',
      stops: [
        { title: 'Eight square miles', battle: 'iwo-jima', entry: 1,
          text: 'The closer the Americans come to Japan, the harder the defense.',
          ask: ['What pattern does Marshall see? What might he expect of an invasion of Japan itself?'] },
        { title: 'Fire', battle: 'tokyo', entry: 0,
          text: 'Five months before Hiroshima, one raid kills as many people as either atomic bomb did on its first day.',
          ask: ['What words does the report use for the people of Tokyo? What words does it not use?', 'Why might this raid have drawn so little protest at the time?'] },
        { title: 'The price', battle: 'okinawa', entry: 0,
          text: 'Okinawa shows both sides what an invasion would cost.',
          ask: ['Multiply this battle by the size of Japan. What would planners have feared?'] },
        { title: 'The warning and the bomb', battle: 'hiroshima', entry: 1,
          text: 'Three days after Hiroshima, the president explains the decision.',
          ask: ['What reasons does Truman give? What does he say about civilians?', 'Check his description of Hiroshima against the entry. Why might he have put it that way?'] },
        { title: 'The other shock', battle: 'manchuria', entry: 1,
          text: 'Between the two bombs, the Soviet Union enters the war.',
          ask: ['What does Byrnes expect this to do?', 'If both things happened in the same week, how can a historian tell which one mattered more?'] },
        { title: 'The government\'s own doubt', battle: 'hiroshima', entry: 2,
          text: 'A year later a government study reaches a surprising conclusion.',
          ask: ['What exactly does the Survey claim? What is its evidence?', 'What did Truman know in August 1945 that the Survey could not, and the other way around?'] },
        { title: 'The decision in Tokyo', battle: 'surrender', entry: 0,
          text: 'In the end the emperor decides.',
          ask: ['After everything in this tour, what do you think ended the war? What evidence would change your mind?'] }
      ]
    }
  ];

  const VOCAB = [
    { term: 'Allies', def: 'The countries that fought Japan: chiefly China, the United States, Britain and its empire (including India and Australia), the Netherlands, and, in the last week, the Soviet Union.' },
    { term: 'Empire of Japan', def: 'Japan and the lands it ruled. In 1941 these already included Korea, Taiwan, Manchuria, and the coast of China.' },
    { term: 'Colony', def: 'A territory ruled by a distant country. In 1941 most of Southeast Asia was held by Britain, France, the Netherlands, or the United States.' },
    { term: 'Embargo', def: 'A ban on trade. In 1941 the United States, Britain, and the Netherlands stopped selling Japan oil, which it could not fight without.' },
    { term: 'Co-Prosperity Sphere', def: 'Japan\'s name for the empire it was building, the “Greater East Asia Co-Prosperity Sphere.” It promised Asia for Asians and delivered rule from Tokyo.' },
    { term: 'Aircraft carrier', def: 'A warship with a flat deck from which planes take off and land. In this war carriers replaced battleships as the most important ships.' },
    { term: 'Amphibious landing', def: 'An attack from the sea, with soldiers carried to a defended shore in small boats and tracked vehicles.' },
    { term: 'Island hopping', def: 'The Allied plan of capturing a few key islands and going around the rest, leaving the Japanese troops on them cut off from supplies.' },
    { term: 'Atoll', def: 'A ring of low coral islands around a lagoon. Tarawa and Kwajalein are atolls.' },
    { term: 'Code talkers', def: 'Navajo and other Native American Marines and soldiers who sent radio messages in their own languages, which the Japanese could not decode.' },
    { term: 'Incarceration', def: 'Imprisonment. About 120,000 people of Japanese descent were removed from the West Coast and confined in camps. The government called it “evacuation” and “relocation”; “internment” is also used.' },
    { term: 'Issei and Nisei', def: 'Issei were immigrants born in Japan, whom the law barred from becoming citizens. Nisei were their American-born children, citizens by birth.' },
    { term: 'Executive order', def: 'An order issued by the president that has the force of law without a vote in Congress.' },
    { term: 'Prisoner of war', def: 'A soldier captured by the enemy. International agreements required humane treatment; Japan\'s army did not follow them.' },
    { term: 'Banzai charge', def: 'What Americans called a last mass attack by Japanese soldiers who chose death over surrender. “Banzai” is a cheer meaning “ten thousand years.”' },
    { term: 'Kamikaze', def: 'A pilot who deliberately crashed his plane into a ship. The word means “divine wind,” after storms that wrecked invading fleets in the 1200s.' },
    { term: 'B-29', def: 'The largest American bomber, able to carry bombs 1,500 miles and return. It flew from China and then from the Mariana Islands.' },
    { term: 'Firebombing', def: 'Dropping incendiary bombs, which start fires, in order to burn a city. Japanese cities were built largely of wood and paper.' },
    { term: 'Atomic bomb', def: 'A bomb that releases the energy of splitting atoms. One bomb destroyed most of a city. Radiation went on sickening and killing survivors afterward.' },
    { term: 'Unconditional surrender', def: 'Giving up with no terms or promises from the winner. The Allies demanded it of both Germany and Japan.' },
    { term: 'Occupation', def: 'Control of a defeated country by the winner\'s army. The United States occupied Japan from 1945 to 1952.' }
  ];

  const ADVISORY = [
    'This atlas includes mass killings of civilians and prisoners: at Nanking in 1937, on the Bataan Death March, and in Manila in 1945. The entries say what happened without graphic detail. Preview them, and plan time to talk.',
    'The entry on the incarceration of Japanese Americans quotes a general\'s official report calling an entire people an “enemy race.” It is quoted as evidence of the reasoning behind the policy, beside a Supreme Court justice\'s answer to it.',
    'The entries for Saipan and Okinawa describe civilians and soldiers who killed themselves rather than surrender. The entries for Tokyo, Hiroshima, and Nagasaki describe the destruction of cities.',
    'American sources of the time often used insulting words for the Japanese, and Japanese sources for Americans. Where such a word appears in a quotation it has been left as written.',
    'Students of Japanese, Chinese, Korean, or Filipino descent may have family histories tied to these events. So may the grandchildren of American, Australian, and British veterans and prisoners.',
    'Japanese names are given here in the Western order, family name last, as American sources of the time printed them. Chinese place names use the spellings of the 1940s: Nanking for Nanjing, Chungking for Chongqing, Peiping for Beijing.',
    'Most Japanese-language records quoted here are translations made by American military translators during or just after the war.',
    'The war in China lasted eight years and took more lives than any other part of this story, perhaps fifteen million or more. It is thinly covered here because few of its sources are available in English in the public domain.'
  ];

  const NOTES = {
    quotes: 'Every quotation in this atlas was copied directly from the linked text, so all of them are verified. They come from government records: speeches, orders, court opinions, official histories written by the Army, Navy, and Marine Corps, reports of the United States Strategic Bombing Survey, and Japanese orders and diaries captured and translated during the war.',
    numbers: 'Figures combine killed, wounded, and missing unless an entry says otherwise. Japanese losses on the islands were mostly deaths, because few soldiers surrendered. Counts of civilian dead in China, the Philippines, and the bombed cities of Japan are estimates and are still argued over.',
    images: 'All are photographs made during the war and now in the public domain, most of them taken by military photographers and held by the U.S. National Archives, the Naval History and Heritage Command, the Library of Congress, the Imperial War Museums, or the Australian War Memorial. The pictures of the incarceration camps were taken for the government by Dorothea Lange and others; many of Lange\'s were kept from the public until after the war.'
  };

  Atlas.register({
    meta: {
      id: 'world-war-2-pacific',
      title: 'World War II in Asia and the Pacific',
      years: '1937–1945',
      range: { start: '1937-07-01', end: '1945-09-10' },
      bounds: [[-36.0, 90.0], [52.0, 245.0]],
      minZoom: 2,
      sides: [
        { id: 'allied', name: 'Allied', color: '#2b5797' },
        { id: 'japan', name: 'Japan', color: '#a32a2a' }
      ],
      theaters: ['China, Burma, and India', 'Southeast Asia', 'Southwest Pacific', 'Central Pacific', 'Japan', 'United States'],
      intro: 'Fleet and army routes draw themselves as the war moves, and a marker appears for each battle as it begins. The map is centered on the Pacific Ocean, so Asia is on the left and North America on the right.'
    },
    PORTRAITS, BATTLES, CAMPAIGNS, EVENTS, SOURCES, TOURS, VOCAB, ADVISORY, NOTES
  });
})();
