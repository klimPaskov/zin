# Portraits for the rulers of the new realms of roster v2: the list

**Status:** worker list, 22 November 2026, for the lead. Not canon, and it changes nothing in the game or the data.
It answers the lead's first task: every ruler of a new realm of roster v2 that has no portrait and no fitting pool member, with the people, look and story of each.
Sources: `docs/world/roster/roster_v2.json` (the 132 on-map realms marked new, of which 119 are realms and 13 are the unowned wilds with no ruler), `tools/content/data/world/roster_v2_overlay.json` (the 119 new realms, which is the list used here), `tools/content/data/world/roster_v2_courts/*.json` (advisors and commanders only: rulers are not in the courts), `tools/content/data/world/portrait_pools.json`, `portrait_kinds.json` and `portrait_anatomy.json`, `docs/plans/roster_v2_build/art_owed.md`, `k54_women.md` and `pass13_realms.md`.

## 1. The rule used

A new realm's ruler is listed when no pool member fits him. A pool fits when it has the same culture, the same people and the same sex, and at least one member (the rule of `07_peoples_appearance.md`: every culture has its own pool, and no culture borrows another's).
Sex follows K54 (leaders are men) and the owner's twelve kept women (answer 104): the Wind-Wife of Ilvaro, the Lady of Taloro and the storm-queen of Zirqaal are the only women among the new rulers, and `k54_women.md` keeps all three.
Rulers are read from the overlay; the courts hold no rulers, so the advisors and commanders of the courts are outside this list.
Pool capacity (characters per portrait) is not part of the test, so a full pool still counts as fitting; the appendix shows the loads.
Pass 13 (`pass13_realms.md`) is held: its rulers are not drawn until the lead says, and its reshaped realms are shown in section 4.

## 2. The count

| Group | Realms |
| --- | ---: |
| New realms in the overlay (the 119 on the map) | 119 |
| Ruler-less (Dreamland: "none that wakes"; no portrait owed) | 1 |
| Rulers already served by a fitting pool member | 105 |
| Rulers with no fitting pool member | 13 |
| of which held by pass 13 (Wardon, not on the map at the start) | 1 |
| of which drawn in the first batch of ten | 10 |
| of which held for the lead or owner (Taloro, Zirqaal) | 2 |

The 86 new rulers of continued realms (`art_owed.md` section 2a) are not new realms and are not on this list.
The eight K128 held characters (SKO, SKB, KVT, NTL, RIX, ZRG, LBH, GLT) are not roster v2 new realms and are outside this list; their pictures belong to the K128 turn.

## 3. The first ten (drawn in this batch; the batch stops after them)

These ten are chosen so that the owner judges several peoples at once: two ogres, two dwarves, a man, a dark elf, two dead, a fire-folk man and a storm spirit.
Where a people or sex is open (Krumbazg, Irunell, the Wind-Wife, the Drowned Speaker) the entry says what the draw assumes, so the owner can correct it before the rest is drawn.

| # | Tag | Ruler | Realm (land, seat) | People, culture, sex | Look | Story | Open point |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | GHL | Gut-King Ruggash (the biggest eater of the caves) | Ghulmogh (Dark Lands, seat Mukdurg) | ogres, culture ogre_clans, male | Ogre anatomy (`portrait_anatomy.json`, ogres): heavy sloping brow, large lower tusks, coarse skin, sloping shoulders; 2.8 to 3.5 m, so a scale cue at the frame edge. Not an orc, not a troll with a human face. | The ogres of the eastern caves who did not walk into the Meat Moot in 4A 1222 and keep their own Gut-King. Wants meat, pay and a hard winter survived; fears hunger and the Meat Moot swallowing them. | none |
| 2 | GOU | the Black Marshal Corvell Ammon (the commandery's roll, first cut by the lords of the Bent Years) | Gornlur (Ember Lands, seat Gornlur) | men, culture grave_hosts, male (living Dark Knights) | A living man of Volgan's order of knights: plate and black cloth of the commandery, a grave and disciplined face, no skeleton, no ghost. The chapter says "men of many lands, the Dark Knights". | Volgan's order of knights, whose commandery holds Vez's north shore facing Fornoro. Wants Mirolon humbled and the founders' lands back; fears Volgan's contempt and Mirolon's watch on its own kin. | grave_hosts has pools only for the dead, goblins, ogres, orcs and spirits; no men pool exists under that culture. |
| 3 | HRS | Hold-Lord Brundar (the Hrodmaug, "pass-clan") | Hrodost (Magical Lands, seat Hrodbek) | dwarves, culture vale_folk, male | Dwarf anatomy (`portrait_anatomy.json`, dwarves): very long thick beard, broad nose, deep-set eyes, heavy brow, stocky body; 1.3 to 1.5 m. Not a scaled-down human face. | The clan that left the Wall in the Third Age and holds the passes of the Crown Mountains. Wants Kingson's iron trade; fears the old tunnels and the Wall holds' grudge. | vale_folk has men pools only; the dwarf pools sit under ice_clans and north_delvers. |
| 4 | DOA | Hrolm Dalkund, Lord of the Wall Hall (Dalkund) | Dolmahrim (Middle Lands, seat Vornkerm) | dwarves, culture vale_folk, male | As Brundar: dwarf anatomy, very long thick beard, broad nose, deep-set eyes, heavy brow; the hold's wardens are armoured in old Wall mail. | A hold of dwarves who keep the sealed northern doors of the deep roads and are the only hold that admits men, as sworn guards in its outer halls. Trades guard-wages with Valdaren for beacon warnings. Wants the northern doors shut; fears what the dwarves fled. | As Brundar. Dolmahrim is merged with Hrakam in the chapter; the name kept is Dolmahrim. |
| 5 | KRN | the Raven-Father Nyelath (the unweired, no house) | Kurneth (Magical Lands, seat Kurlund) | Nuril (people dark_elves, culture nuril), male | Nuril look A, the K128 look (`docs/plans/new_peoples/04_flags_and_portraits.md`): ink-black veins under a living pallor at the temples, round the eyes and down the throat; matte black eyes with no catchlight; grey-violet lips; black hair; mourning wool in black and lake-green, tarnished silver and lead. Never grey or blue skin, white hair, red eyes, spikes or harness. The accepted sample (`docs/assets/new_peoples/source_png/dark_elves_look_a_ink-v1.png`) is a finish reference only. | The Nuril who cut their dead loose from the Weir after 3A 1260. Wants to be left alone, and every Nuril who asks is freed; fears the Still Court and the stillness on the sea. | no pool for the nuril culture; no dark_elves anatomy sheet exists (the look above stands in). |
| 6 | HNT | the Huntsman (none known) | The Hunt of Grukzel (Dark Lands, seat Wuldoal) | the dead (the Dumbgul, the dark company), culture dondor_brutes, male | Skeletal, per the owner's rule for the dead (`portrait_anatomy.json`, the_dead): bare skull with empty eye sockets, armour and grave cloth on bone, a helm with no crown, old Dondric gear. Human size. Not a rotting corpse, not spectral. | On the longest nights a hunt rides out of the deep Dark Forests along their edge; whoever calls to it rides with it ever after. Wants to ride; turns back at running water. | dondor_brutes has men pools only; the dead pools sit under grave_hosts. |
| 7 | CUS | the Drowned Speaker (the game shows the title; the roster names no ruler) | The Cursed Square (Tritons' Islands, the drowned harbour) | the dead (the drowned of the reef), culture corsair_lords, male | Skeletal dead of the league's last fleet, as the owner's rule for the dead (not the translucent drowned ghost of `nyelith`): armour of the last fleet, water-stained bone, a title, not a crown. The draw assumes the title is shown in the game. | The dead of the Holy Harbour and of the league's last fleet, who brought the Grey Breath home and were shut in by their own kin. Lamps burn on the broken moles that no living hand has lit. Wants the Roads sworn again; fears nothing living. | The roster says "none" for the ruler. OPEN: does the game show a ruler for this realm? If not, no portrait is owed and the draw is spent. |
| 8 | BAZ | Warlord Krumbazg (the Hell coast's war-roll) | Bazgor (Ember Lands, seat Bazdurg) | ogres per the overlay (culture ogre_clans), male; the chapter says "orcs and ogres, the war-host" | Ogre anatomy as Ruggash: heavy sloping brow, large lower tusks, coarse skin, sloping shoulders. The draw assumes an ogre warlord at the head of an orc host; the iron_clans orc anatomy would be the other reading. | The orc host Volgan rebuilt behind the Veil, camped in the Hell Forest and Death Forest under the Demonic Mountains. Wants the march north; fears the demons' beasts and being spent first. | OPEN: the overlay says ogres, the chapter says orcs and ogres. ogre_clans has no pool. |
| 9 | ARI | the Kiln-Father Irunell (speaks for the Kindler, the eldest of the iruen) | Ardiru (Ember Lands, the Kiln) | men of the Kiln-folk (the chapter), culture abyss_folk, male; the overlay says nurioth | A human man of the Kiln-folk, Old Nan's smiths: soot-dark hands, leather apron, fire-glow from the vents behind. The iruen are not drawn: they are living fire with no body, and the chapter gives them no face. The nurioth anatomy (a salamander folk) is not used, because the chapter describes men. | In the vents of the Ember Isle east of the Abyss live the iruen, true fire spirits older than the demons, living fire with no body. A few hundred men, the Kiln-folk, work the glass and speak for the Kindler through the Kiln-Father. | OPEN: overlay people nurioth against chapter men. abyss_folk has no pool. |
| 10 | ILV | the Wind-Wife, the Mother of the Knots (none) | Ilvaro (Cold Lands, seat Vindstaenn) | a Lesser Spirit of the storm in an old woman's shape, female (owner answer 104 keeps her), culture vindael_seafarers; the overlay says men | An old woman's shape with a cord of three knots, with a storm's stillness in the face: grave, weathered, not a young face and not a beauty. The overlay people reads men; the chapter and the owner's kept list make her a woman, so the draw follows the chapter. | A Lesser Spirit of the storm bound to the outermost cape of the Vindael arm, who sells winds tied in a cord of three knots; the herders' oldest songs know her. Wants to be paid in her own coin, a lock of hair and a year's silence; fears the fire-keepers, who call her a devil. | OPEN: overlay people men against the female kept by the owner. vindael_seafarers has no female pool. The spirit anatomy (`spirits`) is not used for an old woman. |

The first ten are drawn one request at a time through `hoi4_imagegen` (provider `chatgpt_login`, model `gpt-6-luna`), each with its own K118 references, and then shown as one sheet of whole pictures and in-game crops at 1x and 2x.
Nothing is installed or wired.

## 4. Held: not drawn until the lead says

| Tag | Ruler | Realm | Why held |
| --- | --- | --- | --- |
| TAO | the Lady of Taloro, whose name is not known | Taloro (Ember Lands, the Garden) | A gorgon: whatever sees her turns to stone, and she is a woman by kind and by her pact (`k54_women.md`). A portrait would need her face, which the chapter keeps unseen; the owner decides whether she is drawn or shown as an emblem (as the Gloam Rings and the Mushroom Forest are). |
| ZIR | the storm-queen's binding; her name the zir do not let be said | Zirqaal (South Lands, the drowned palace) | No living ruler: bound storm-spirits with no body, about 300 zir, writing in sand, and a dead queen whose name is not said. The ruler's form is a decision for the lead. The overlay people is demons, the culture wahatud, and the queen is kept a woman. |
| WRD | the Eldest Watcher, a title | Wardon (Middle Lands, Dardan's ruin) | Pass 13 section 4: not a realm on the map at the start; released later when the watchers wake. Held by the pass 13 hold. |

**Pass 13 new realms (not in the overlay, so not on this list):** Gromost, Kennhrim, Glimrik, Zikkrit, the Mukrom Galleries (section 3.2); Zelona and Tazon (section 3.3); Haltuum, Ushsheek, Chaelis, Semerek, Velmeth, Naambiir, Kalenis and Qadurum (section 3.4). Their rulers are in `pass13_realms.md`; none is drawn.

**Pass 13 reshapes of new realms that already have a fitting pool member** (so they are in the appendix, not here): Ambareth (AME), Amvel (AMV), Hozoson (HOZ), Hesmar (HSM), Rakhud (RAH), Selmoth (SLM), Tessaroth (TEA), Valdaren (VLD), and Sevaron (SEO), which pass 13 takes off the map at the start. Their pool service stands unless the lead decides otherwise.

## 5. Observations for the lead

- `art_owed.md` predates the K54 sweep. Its names Elder-Mother Saenna, Hill-Lady Hallka, Glen-Lady Ylka and Lady Doalna are now Elder Saenivaer, Hill-Lord Hallkar, Glen-Lord Ylkan and Lord Doalmar in the overlay and roster, which this list follows.
- The pools are heavily shared: ice_clans men carry 61 characters on 19 portraits, caravan_princes 46 on 12, chart_islanders 49 on 13. The fitting test passes them anyway, as the rule says; a capacity review is separate.
- The people fields disagree with the chapters for four realms (Krumbazg, Irunell, the Wind-Wife, Gornlur's own people is clear). Each is marked open above, and the draw assumes the chapter's reading where it is clearer.
- Dreamland has no ruler ("none that wakes"), so no portrait is owed.

## 6. Appendix: the 119 new realms and their pool status

| Tag | Realm | Land | Ruler (overlay) | Status | Pool (members, characters) |
| --- | --- | --- | --- | --- | --- |
| BEO | Belor | cold_lands | Eldest Keeper Solvid | served by a pool | ice_clans.men.male (19, 61) |
| ESE | Essenus | cold_lands | Moot-Elder Viiru | served by a pool | ice_clans.men.male (19, 61) |
| ETO | Etoses | cold_lands | Elder Saenivaer | served by a pool | ice_clans.men.male (19, 61) |
| FAE | Faaennar | cold_lands | Oath-Captain Aldim | served by a pool | ice_clans.men.male (19, 61) |
| GDN | Gaadon | cold_lands | Moot-Elder Kervanen | served by a pool | ice_clans.men.male (19, 61) |
| GRI | Grindok | cold_lands | Shore-Lord Brandok | served by a pool | ice_clans.men.male (19, 61) |
| HEN | Hendair | cold_lands | Hill-Lord Hallkar | served by a pool | ice_clans.men.male (19, 61) |
| HOZ | Hozoson | west_lands | Glen-Lord Ylkan | served by a pool | ice_clans.men.male (19, 61) |
| ILV | Ilvaro | cold_lands | the Wind-Wife, the Mother of the Knots | LISTED (first ten) | - |
| NMM | Nimm | cold_lands | Skipper-Lord Haldan | served by a pool | ice_clans.men.male (19, 61) |
| UDR | Udrav | cold_lands | Moot-Speaker Corvel, born in Merandor, who ran in 4A 1722 | served by a pool | ice_clans.men.male (19, 61) |
| GHL | Ghulmogh | dark_lands | Gut-King Ruggash | LISTED (first ten) | - |
| GDR | Gord | dark_lands | Lord Doalmar | served by a pool | dondor_brutes.men.male (11, 22) |
| KEH | Kerhav | dark_lands | Staple-Master Ommund | served by a pool | dondor_brutes.men.male (11, 22) |
| KRH | Krahgul | dark_lands | Chief Gorzuk | served by a pool | iron_clans.orcs.male (10, 45) |
| HNT | The Hunt of Grukzel | dark_lands | the Huntsman | LISTED (first ten) | - |
| URD | The Urdung | dark_lands | Lord Garmok | served by a pool | dondor_brutes.men.male (11, 22) |
| AIS | Aiseth | east_lands | the Salt-Provost Ithael, chosen by the boiling-guilds | served by a pool | caravan_princes.men.male (12, 46) |
| AME | Ambareth | east_lands | Prince Sarnemel, of the house of the Sealed Quay | served by a pool | caravan_princes.men.male (12, 46) |
| AMV | Amvel | east_lands | Prince Ivareth, of the lamp-house | served by a pool | caravan_princes.men.male (12, 46) |
| DUR | Duroruk | east_lands | the Mound-Father Urunek, of the line of the first mound | served by a pool | caravan_princes.men.male (12, 46) |
| FUR | Furro | east_lands | Consul Stavro Lacco, of the house of Lacco | served by a pool | caravan_princes.men.male (12, 46) |
| GRV | Grova | east_lands | the Pass-Warden Lavelon, of the clan of Ohitai | served by a pool | caravan_princes.men.male (12, 46) |
| HSL | Hesilek | east_lands | the clan-chief Ilkesh, of the clan of Hesilek | served by a pool | caravan_princes.men.male (12, 46) |
| HSM | Hesmar | east_lands | the Zek Tolumar, of the clan of Uzanuk, elected by the clan council for the length of a war | served by a pool | caravan_princes.men.male (12, 46) |
| ILK | Ilkenis | east_lands | the Harbour-Master Kaelis, of the house of the Grey Quay | served by a pool | caravan_princes.men.male (12, 46) |
| IMR | Imrethoth | east_lands | Ammathis the Exile, of the Elder Line of Imreth | served by a pool | caravan_princes.men.male (12, 46) |
| ITM | Ithmeroth | east_lands | King Rhesoros II, of the house of Chaeleth | served by a pool | caravan_princes.men.male (12, 46) |
| NSR | Nisaria | east_lands | King Nisenas IV, of the house of the River-Mouth | served by a pool | caravan_princes.men.male (12, 46) |
| OLR | Olor | east_lands | Consul Brio Olvio, of the house of Olvio | served by a pool | caravan_princes.men.male (12, 46) |
| ORT | Oreton | east_lands | Consul Pleno Oretto, of the house of Venta | served by a pool | caravan_princes.men.male (12, 46) |
| RAH | Rakhud | east_lands | the Guide-Chief Saabuq, of the Red-Well clan | served by a pool | caravan_princes.men.male (12, 46) |
| RIS | Ristel | east_lands | the Stair-Lord Haunemel, of the house of the Cedar Stair | served by a pool | caravan_princes.men.male (12, 46) |
| SAL | Saelia | east_lands | First Terrace Neithael, of the terrace-house of Saelar | served by a pool | caravan_princes.men.male (12, 46) |
| SED | Sedo | east_lands | the Eldest Ammaris, chosen by the temple college | served by a pool | caravan_princes.men.male (12, 46) |
| SLM | Selmoth | east_lands | the Watch-King Selmaris IV, of the house of the Burnt Hall | served by a pool | caravan_princes.men.male (12, 46) |
| SHR | Shaarud | east_lands | the Ice-Warden Shaarek, of the snow-house of Qaar-Shaar | served by a pool | caravan_princes.men.male (12, 46) |
| SOE | Sorkethia | east_lands | the Keeper of the Rolls Envaris, chosen by the villages; the Unforgiving bear no house names | served by a pool | caravan_princes.men.male (12, 46) |
| SRA | Stravio | east_lands | the Pledge-Prior Callon, appointed by the Faith's eastern council | served by a pool | caravan_princes.men.male (12, 46) |
| TEA | Tessaroth | east_lands | the Canyon-Speaker Obraenas, of the house of the Black Glass | served by a pool | caravan_princes.men.male (12, 46) |
| THM | Tholmis | east_lands | the Maker-Father Olmaris, of the first potter's line | served by a pool | river_kings.men.male (10, 40) |
| TLM | Tolmaruk | east_lands | the clan-chief Morduk, of the clan of Tolmaruk | served by a pool | caravan_princes.men.male (12, 46) |
| TRE | Tralvea | east_lands | the Resin-Chief Velto, of the clan of the first tap | served by a pool | caravan_princes.men.male (12, 46) |
| URV | Uravia | east_lands | the Fire-Walker Uraenas, eldest of the walkers | served by a pool | caravan_princes.men.male (12, 46) |
| ZAU | Zaunoth | east_lands | the Diadem-Heir Rhabenas, of the house of Barzoth, the last Kalioth king's line | served by a pool | caravan_princes.men.male (12, 46) |
| ARI | Ardiru | ember_lands | the Kindler, the eldest of the iruen; its Kiln-folk speak for it through the Kiln-Father Irunell | LISTED (first ten) | - |
| BAZ | Bazgor | ember_lands | Warlord Krumbazg | LISTED (first ten) | - |
| GEL | Gelon | magical_lands | Speaker Ardell of the Green Moot | served by a pool | ember_freeholds.men.male (7, 21) |
| GOU | Gornlur | ember_lands | the Black Marshal Corvell Ammon | LISTED (first ten) | - |
| LMN | Luminor | magical_lands | Lamp-Lord Fornell | served by a pool | ember_freeholds.men.male (7, 21) |
| NZR | Nezerun | ember_lands | Ochrun, the younger crown | served by a pool | netherborn.demons.male (6, 17) |
| TAO | Taloro | ember_lands | the Lady of Taloro, whose name is not known | LISTED (held) | - |
| IRU | Iruwan | islands_of_the_south | Chief Irunan, of the first paddy | served by a pool | southern_islanders.men.male (15, 46) |
| MNG | Meng | islands_of_the_south | Chief Mengin, of the beach-house | served by a pool | southern_islanders.men.male (15, 46) |
| ONA | Ongaru | islands_of_the_south | the Drum-Chief Ongawan, of the ridge clans' drum-house | served by a pool | southern_islanders.men.male (15, 46) |
| RUW | Ruwa Tali | islands_of_the_south | the Tally-Keeper Taliyan, of the families who came back | served by a pool | southern_islanders.men.male (15, 46) |
| TAW | Tawa Ruwa | islands_of_the_south | the Steersman Ruwan, chosen by the canoe-moot for a year | served by a pool | southern_islanders.men.male (15, 46) |
| YNG | Yangwan | islands_of_the_south | Chief Iwangun, of the landing-house | served by a pool | southern_islanders.men.male (15, 46) |
| DRM | Dreamland | lands_of_the_sun | none that wakes; the Sunhot say the Savalia answer to the Dreamer, whom no one has seen | ruler-less: no portrait owed | - |
| GLA | Gulia | lands_of_the_sun | the Gate-Keeper Ilun, of the gate-house | served by a pool | sunhot_western.sun_elves.male (6, 19) |
| GUU | Guuden | islands_of_the_south | the Chief Guwan, of the steading-council | served by a pool | goodin_sunfolk.men.male (7, 7) |
| NLL | Nolalia | lands_of_the_sun | the Noon-Singer Ilasan, of the choir-house | served by a pool | sunhot_western.sun_elves.male (6, 19) |
| SNU | Sensun | lands_of_the_sun | the Sky-Reader Ossen, of the mirror-house | served by a pool | sunhot_western.sun_elves.male (6, 19) |
| SNW | Sunweli | lands_of_the_sun | the Herd-Father Welin, of the herd-house of the white mares | served by a pool | sunhot_western.sun_elves.male (6, 19) |
| SUG | The Sun God Land | lands_of_the_sun | the Keeper of the Silence Enayan, chosen by the keepers | served by a pool | sunhot_western.sun_elves.male (6, 19) |
| AAH | Aatah | tritons_islands | Seal-Keeper Ainei | served by a pool | chart_islanders.men.male (13, 49) |
| HIO | Hiohon | tritons_islands | Speaker Nauei of the Heulai | served by a pool | chart_islanders.men.male (13, 49) |
| KIM | Kim | tritons_islands | Wreck-Lord Tanei | served by a pool | chart_islanders.men.male (13, 49) |
| KUU | Kusu | tritons_islands | Articles-Captain Ruskos | served by a pool | chart_islanders.men.male (13, 49) |
| CUS | The Cursed Square | tritons_islands | none; the game shows the title "the Drowned Speaker" | LISTED (first ten) | - |
| URB | Urbolon | tritons_islands | Shipwright-Master Derwos | served by a pool | chart_islanders.men.male (13, 49) |
| AUR | Aurawelo | magical_lands | the Dawn-Warden Welaer | served by a pool | forest_council_elves.elves.male (11, 22) |
| BRO | Brogmar | magical_lands | Gera Ruklug | served by a pool | iron_clans.orcs.male (10, 45) |
| GHR | Ghrimdurg | magical_lands | Gera Ghrumvak | served by a pool | iron_clans.orcs.male (10, 45) |
| HRS | Hrodost | magical_lands | Hold-Lord Brundar | LISTED (first ten) | - |
| IUK | Irukir | magical_lands | the Eldest of the Blood, Aurath | served by a pool | teste_valley_folk.men.male (7, 13) |
| KRN | Kurneth | magical_lands | the Raven-Father Nyelath | LISTED (first ten) | - |
| ONL | Ondelor | magical_lands | the Lamp-Master Aldric Wend | served by a pool | teste_valley_folk.men.male (7, 13) |
| SKD | Skurmdurg | magical_lands | Gera Ruzgor | served by a pool | iron_clans.orcs.male (10, 45) |
| THL | Thalakorin | magical_lands | the Sea-Warden Korinaeth | served by a pool | forest_council_elves.elves.male (11, 22) |
| ADO | Ardelon | middle_lands | First Councillor Nerin Salvar | served by a pool | lake_aenoran.men.male (15, 51) |
| DOA | Dolmahrim | middle_lands | Hrolm Dalkund, Lord of the Wall Hall | LISTED (first ten) | - |
| DOV | Doravel | middle_lands | Hill-Speaker Telor Ambren | served by a pool | lake_aenoran.men.male (15, 51) |
| DRI | Dreniel | middle_lands | Saelion, Eldest of the Company | served by a pool | stayed_houses.elves.male (6, 6) |
| GRM | Gerimon | middle_lands | King Ivaren | served by a pool | lake_aenoran.men.male (15, 51) |
| KRO | Krokkum | middle_lands | King Smash | served by a pool | troll_tribes.trolls.male (6, 6) |
| LIR | Lirena | middle_lands | Prince Tirovan | served by a pool | lake_aenoran.men.male (15, 51) |
| RNE | Ren | middle_lands | Lord Imrun of Ren | served by a pool | lake_aenoran.men.male (15, 51) |
| SRE | Sarenor | middle_lands | Guild-Master Orunard | served by a pool | lake_aenoran.men.male (15, 51) |
| SEO | Sevaron | middle_lands | High Warden Ardovel | served by a pool | lake_aenoran.men.male (15, 51) |
| VLD | Valdaren | middle_lands | Lord Halven Senmar | served by a pool | lake_aenoran.men.male (15, 51) |
| VOT | Vothrim | middle_lands | Lord Osren Merivel | served by a pool | lake_aenoran.men.male (15, 51) |
| WRD | Wardon | middle_lands | the Eldest Watcher, a title | LISTED (held) | - |
| BGL | Belg | north_lands | King Gerulf | served by a pool | leren_sea_kings.men.male (11, 32) |
| FLO | Floodskar | north_lands | Lord Ermund | served by a pool | leren_sea_kings.men.male (11, 32) |
| KRV | Kravskar | north_lands | the Seer | served by a pool | leren_sea_kings.men.male (11, 32) |
| NLS | Neelskar | north_lands | Isle-Speaker Oddin Skarson | served by a pool | leren_sea_kings.men.male (11, 32) |
| PEA | Pertawn | north_lands | Alderman Brennek | served by a pool | leren_sea_kings.men.male (11, 32) |
| RAG | Raggar | north_lands | Lord Hallmund | served by a pool | leren_sea_kings.men.male (11, 32) |
| SLK | Silkarun | north_lands | Lord Durvin | served by a pool | north_delvers.dwarves.male (7, 19) |
| IBB | Ibbaru | south_lands | the Herd-Chief Kurru, of the clan of the long horns | served by a pool | wahatud_oasis_folk.men.male (7, 7) |
| SMM | Semmat | south_lands | the Glass-Elder Dummayu, of the blowers' house | served by a pool | wahatud_oasis_folk.men.male (7, 7) |
| UST | Ussat | south_lands | the Smoke-Father Ussanu, of the house of the first tree | served by a pool | wahatud_oasis_folk.men.male (7, 7) |
| WDD | Wadduma | south_lands | the Drum-Keeper Waddu, of the harbour-house of the flood-drum | served by a pool | wahatud_oasis_folk.men.male (7, 7) |
| YAW | Yawadhat | south_lands | the Well-Keeper Ayyawu, of the keepers' line of Dhuwah | served by a pool | wahatud_oasis_folk.men.male (7, 7) |
| ZIR | Zirqaal | south_lands | the storm-queen's binding; her name the zir do not let be said | LISTED (held) | - |
| BDO | Brenn-Dorth | west_lands | Gap-Chief Stennic | served by a pool | gunwyn_clans.men.male (11, 39) |
| CNK | Canako | west_lands | Lock-Master Tavo of the Nine Locks | served by a pool | gunwyn_clans.men.male (11, 39) |
| DLW | Dolw-Heith | west_lands | King Gwedyn | served by a pool | gunwyn_clans.men.male (11, 39) |
| ESK | Eskaro | west_lands | Meadow-Lord Iselo Eskaro | served by a pool | gunwyn_clans.men.male (11, 39) |
| FRB | Forbo | west_lands | Harbour-Elder Melo Tavrin | served by a pool | gunwyn_clans.men.male (11, 39) |
| GRW | Grewnith | west_lands | Lake-Chief Faennic | served by a pool | gunwyn_clans.men.male (11, 39) |
| HAV | Havro | west_lands | Harbour-Speaker Aldo Pellan | served by a pool | gunwyn_clans.men.male (11, 39) |
| KAG | Karne-Grei | west_lands | Fire-Keeper Cadwyric of the Grey Barrows | served by a pool | gunwyn_clans.men.male (11, 39) |
| LOH | Lothoro | west_lands | Reeve Branow Lothor | served by a pool | gunwyn_clans.men.male (11, 39) |
| MUE | Maune | west_lands | Gap-Captain Tero Hennow | served by a pool | gunwyn_clans.men.male (11, 39) |
| PEO | Pernogon | west_lands | Bend-Reeve Kele Avro | served by a pool | gunwyn_clans.men.male (11, 39) |
| SRU | Sarudon | west_lands | Master of the Vats Meran Orvo | served by a pool | gunwyn_clans.men.male (11, 39) |
| TUG | Tumm-Gwit | west_lands | Eldest Lawspeaker Gwaddyn | served by a pool | gunwyn_clans.men.male (11, 39) |
