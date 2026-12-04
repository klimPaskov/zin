# Alternate legs for Turn His Road (proposal)

**Status:** Proposal, written 13 November 2026 for the lead's T3 disposition "Turn His Road built as Close the Fords: Restore" ([tranches.md](tranches.md)) under owner decision K131. **Nothing in this file is canon.** Every alternate below is a proposal for the lead to check and the owner to accept, change or reject, and each one names the vault passage that leaves room for it. The default leg of every stage stays the leg the journey runs today, and the historical path never turns his road.

**Read for this proposal:** the journey spec ([einar_journey.md](../../specs/04_mechanics/einar_journey.md), stages 1 to 12 and the divergences), the watch spec ([einar_watch.md](../../specs/04_mechanics/einar_watch.md), Bend, Driving and Names), the journey data (`tools/content/data/mech_journey_einar.json`) and the watch data (`tools/content/data/mech_watch.json`, `legs`), the vault's Canon Policy and the notes on Einar's road (`07 - History/The Journey of Einar.md`, `07 - History/The Fourth Age of Aoaz.md` sections IV to VIII, `07 - History/Fourth Age Chronology.md`, `07 - History/Fourth Age Canon Register.md`, `03 - Figures/Einar.md`, `03 - Figures/Luisa of Selen.md`, `03 - Figures/Lerion.md`, `08 - Artifacts/Castle of Yeldenne and Glo.md`, `09 - Development/Open Questions.md`), the integration decisions K2, K100, K119, K124, K126, K128 and K131, the geography model (`tools/content/data/geography/import/aoaz.geography.json`), the resolved key sites (`tools/content/data/sites_resolved.json`), the roster (`tools/content/data/world/roster.json`), the event data `events_world_einar_1.json` to `_3.json`, and the modules listed under "What reads the route today". The private drawings in `docs/reference/originals/` and `docs/lore/vault/Maps/` were not opened.

**Names.** Realm names follow the roster: Gunwyn (data key `gunwaith`, vault text "Gunwaith"), Melkgard (data key `isengard`), Hirolon (data key `hiloron`), Lerion (identifier `zin_lorien`). The heir is Einar.

**Borders.** The realms a leg "borders" are the watch's road: the host and the host's land neighbours (`zin_watch_new_leg` fills `global.zin_watch_road` through `every_neighbor_country`). The neighbour lists below were computed read-only from today's working-tree map (`map/provinces.bmp`, `map/definition.csv`, `history/states`, `map/adjacencies.csv`; a `~` marks a strait crossing). The map is still being revised (K128) and other sessions have uncommitted state changes, so the lists are a snapshot. Three pairs look like map artefacts and are left out: Vindael with ESI and OST, Verde with Saopon, Aenor with Wennarith.

## How a turned road fits the engine today

The watch knows one true place per leg: the capital of his host (`global.zin_watch_place`), or 0 while he is at sea or between hosts. Between hosts the road is empty, so only envoys, seers and ports can see him. An alternate route can therefore change the watch in only three ways, and every alternate below says which it uses:

- **A waypoint host:** a realm that hosts him for a set number of days before the stage's own host (its capital becomes the place, its neighbours the road).
- **A different stage host:** the alternate replaces the host rule the stage uses (the wreck island, the landing state).
- **A different port pool:** on a sea leg, the alternate replaces the regions the ports of call are drawn from.

A turn also moves the true place away from the place a watcher on old tidings believes, so a strike made on the old route lands on nothing (`zin_watch_resolve_strike` compares `zin_watch_seen_place` with `global.zin_watch_place`). That is the main thing a friendly turn buys: it throws off hunters who are working from old news.

**Who chooses.** The Bend table gives the act to the host or a neighbour with the Trail. On a sea leg there is no host, so this proposal gives the choice to the last realm that hosted him before he took ship (the departure host, Gala, or the last port of call), and states that per stage. On the historical path the AI never turns his road, so canon stays the default.

## Stage by stage

### Stage 1 — The Man in the Ice

**Canonical leg.** He wakes in Einar's Ice (state 2485, owned by Kvittumm, KVI), far north-west in the Cold Lands, and stays with the clan that nurses him. Host: the ice's owner (`zin_einar_ice_host`). Road: Kvittumm and its neighbours Coldor (CLD), Nivaros (NIV), Orewele (ORW), Tinton (TIN) and Vindael (VND). Coldor and Melkgard hear "Talk of a Man from the Ice" 60 days later and may summon him.

**Room for an alternate:** none. **Why:** a fixed host and a fixed place. The vault places the waking at one spot ("Far to the northwest, beyond most of Aenor's knowledge, ancient ice released a man", `07 - History/The Fourth Age of Aoaz.md`, section IV), and he does not travel during the stage. The one movement the stage allows, a summons to court, is already the journey's Coldor and Melkgard summons and the watch's *Summon Him to Court*.

### Stage 2 — The Road South

**Canonical leg.** West Lands traders take him from the ice down the Neck Road (`pass_neck_road`): Coldor's Fandanar, the Neridor Gap (`pass_neridor_gap`, Horidor and Glimkit), the Worlond Forest (Worlond) and down to Bulligon, Gunwyn's capital. Then the three proposed episodes, 45 days apart: the Bridge of the Three Oaths (state 424, Gunwyn), Girdon's Winter Ford (state 427 Arligon, Girdon) on the Grey Ford (`pass_grey_ford`, `river_grey`), and the trial in Bulligon. The event text names the Neck Road ("before the snows close the Neck Road", `zin_einar.12`; "come over the Neck Road", `.152`). Hosts: Gunwyn, Girdon, Gunwyn; the realms of the Neck Road itself are not hosts, so the road is empty during the passage. Road at Gunwyn: Girdon, Glimkit, Lambin, Murth-Doun, Sterr-Chalwe, Thenon, Ulvark, Ulw-Moruk, Werlendor, Worlond. Road at Girdon: Daskund, Gunwyn, Lambin, Welce-Gwit, Werlendor.

**Room for an alternate:** yes. The vault does not say how the travellers went south ("later entrusted him to western travelers moving south", `07 - History/The Fourth Age of Aoaz.md`, section IV), and it marks the episodes as provisional ("These places, incidents, and names are proposals pending geography review.", same section). The Neck Road is the journey spec's choice, not the vault's.

**Alternate `s2_pandar_coast` — The Pandar Coasters (proposal; confidence medium).**

- **Route.** By coasting ship from the ice coast south along the Pandar (`sea_pandar_frozen_seas`) and the Norrai Sea (`sea_tritons_ocean`), past the Vindael arm, to the Bay of Bulligon (`sea_bay_bay_of_bulligon`) and Gunwyn's capital. The three episodes follow in their usual order.
- **Waypoint hosts.** Vindael (the Vindael ice arm), then Werlendor (the Erg finger and the north-west coast), for a short stay each.
- **Borders instead.** Vindael's road: Kvittumm, Xison. Werlendor's road: Daskund, Girdon, Gunwyn, Thenon. Coldor, Horidor, Glimkit and Worlond do not see him pass.
- **What it changes.** The west-coast realms gain the Trail and can be the first to watch. Coldor loses him early: the Neck Road hooks (`.152` to Coldor with `zin_cold_neck_road`, and `zin_cold_reward_ice_host`) have nothing to read, and Coldor's wardens (`zin_cold_send_wardens`) lose their thread. A hostile turn onto this route is how a Neck Road realm keeps him out of its land.
- **Vault room.** The passage above names travellers, not a road; the snows that close the Neck Road are a journey-spec detail.

**Alternate `s2_poloto_kulolo` — By Poloto and the Kulolo (proposal; confidence low).**

- **Route.** Down the Fandan valley (`river_fandan`) through the Neridor Gap to Poloto Head (`cape_poloto`), a coaster across the Suddmarg (`sea_cold_ocean`) to the Kulolo mouth (`river_kulolo`, Saopon), and up the Kulolo to the Girdon plain.
- **Waypoint hosts.** Poloto (the Poloto plain), then Saopon (the Kulolo mouth).
- **Borders instead.** Poloto's road: Horidor, Worlond. Saopon's road: Bethu-Lun, Corogon, Gromkerm, Lambin, Welce-Gwit.
- **What it changes.** The episode order turns round: Girdon's Winter Ford first, then the bridge, then the trial in Gunwyn. Girdon, the second crown of the Grey Ford, meets him first, and Gunwyn judges a man whose deeds it has already heard of. The eastern downs (Lambin) and the Kulolo realms gain the Trail.
- **Vault room.** As above. Low confidence because it changes the order of three proposed episodes that the chronology lists in one row (`07 - History/Fourth Age Chronology.md`, 4A 1750), and because the stage 2 runner fires the bridge first.

### Stage 3 — The War-King

**Canonical leg.** The Grey Ford Confederation's leader hosts him (the West Lands realm other than Gunwyn and Girdon with the highest Regard, `zin_einar_form_confederation`), and he stands between the armies at the Grey Ford in the Western Crossing's Grey Ford Feud. Road: the leader and its neighbours, which depend on who leads.

**Room for an alternate:** no route alternate. **Why:** a fixed crossing and a canon event that depends on it. The war-kingship answers the breaking of the truce at the ford ("When the Truce of the Grey Ford breaks, a western confederation", `07 - History/Fourth Age Chronology.md`, 4A 1750), and the feud is the Western Crossing's war (`zin_west_grey_ford_war`, `zin_west_on_war_king`). What the vault leaves open, which rulers made him war-king and where the kingship lay (`09 - Development/Open Questions.md`: "Einar's western temporary kingdom located?"), is already a choice of host: the leader is computed by Regard, and *Invite Him* lets a realm bid for him. A route alternate would add nothing the host choice does not already give.

### Stage 4 — The Storm

**Canonical leg.** He asks for passage to Aenor from the leader's coast (`zin_einar_departure_host`, else a random coastal West Lands realm), sails into the central sea and is carried south by storms. Wreck host: Howan (Lamowan, the Great Isle's south; `zin_einar_wreck_host`), road Enhis Is Rond, Suyotamo, Verde. The Reef of Drowned Voices goes to Nara or Verde (the Night Reef, `coast_nara_reef`); the Shrine Beneath the Tide to Enhis Is Rond (Suyowan, state 1899; road Howan, Verde). While he is at sea the road is empty.

**Room for an alternate:** yes, for the port he sails from and therefore the island where he is wrecked. The storm and the Islands of the South are canon, and stay fixed. The vault fixes the destination he intended and the region he reached, not the port or the island ("He planned to sail to Aenor, but a violent sequence of storms", and "After wreck and hardship he reached the Islands of the South", `07 - History/The Fourth Age of Aoaz.md`, section IV). Howan as the wreck island is the journey spec's proposal. **Chooser:** the departure host, or a neighbour of it with the Trail, before he sails.

**Alternate `s4_varlibo` — The Varlibo Sailing (proposal; confidence medium).**

- **Route.** From Varlibo on the Varnondor peninsula (`site_varnondor_staging`) through the Corogon Narrows (`strait_corogon`) into the Crown Sea (`sea_crown_ocean`); the storm drives the ship south-east through the Seas of Lusain (`sea_lusain_seas`) onto Nara's long island Ancha, by the Night Reef.
- **Hosts.** Departure: Varnondor (road Wennarith, Corogon by the narrows). Wreck: Nara (road Korasuna, Yongyong) in place of Howan.
- **What it changes.** The reef episode belongs to the wreck host itself, and the shrine lies "farther south" exactly as the vault tells it. Varlibo is the proposed staging port of the Western Crossing, so he walks its yards: in stage 8 he can speak of the West's crossing from what he saw, and Varnondor and Wennarith join the watch. Howan never meets him; the Worshipdom's early hunters (`zin_glo_dispatch_hunters`, `zin_einar.46`) go to Nara.
- **Vault room.** The passages above. Medium confidence because Varlibo as the Crossing's port is itself an open owner question (`site_varnondor_staging`: "owner question").

**Alternate `s4_bolbin` — The Guild Towns' Ship (proposal; confidence low).**

- **Route.** From Bolbin, the capital of Kradlon's league of guild towns (`site_kradlon`), out through the Kradlon Sea (`sea_kradlon_ocean`) and east toward the central sea; the storm takes the ship south-west by the Amarelo Seas (`sea_amarelo_seas`) to the Great Isle's west.
- **Hosts.** Departure: Kradlon (road Brundahrim, Ronbo, Tumm-Melk). Wreck: Verde (Pelo Tamo, the Verde Mangroves; road Enhis Is Rond, Howan, Nuwanuwa, Suyotamo).
- **What it changes.** The traders' league that may have carried him south gives him his ship, so the merchants' realm holds the Trail. A wreck on the west of the Great Isle puts him nearest to Gala, and Verde can be both wreck host and reef island.
- **Vault room.** As above. Low confidence: Kradlon's sea opens south-west, away from Aenor, so a captain bound for Parim would have to round Varnondor first; the guild towns as traders are a roster proposal, not vault canon.

### Stage 5 — Gala

**Canonical leg.** He crosses from the islands to Gala (Sodoli, state 2267) on a boat the islanders give him ("Carry the Old Tales to Gala", `.45`). Host: Gala (`zin_einar_gala_host`), the established host. Road: God Forest, Hailasang, the Lands of Light. The crossing has no host and no road.

**Room for an alternate:** yes, for the approach, not the host. Gala and Lerion are canon and stay the stage's host. The vault does not say how he reached them ("hearing accounts of the long-lived elves who dwelt farther to the southwest", and "The stranger eventually traveled to the Lands of the Sun.", `07 - History/The Fourth Age of Aoaz.md`, section IV). **Chooser:** the wreck host, which gives him the boat and the chart, or a neighbour of it with the Trail.

**Alternate `s5_elvana_shore` — By the Cape of Elvana (proposal; confidence medium).**

- **Route.** Across the Ihuy Sea (`sea_ihuy_seas`) into the Gulf of Googavis (`sea_gulf_gulf_of_googavis`), ashore at Googavis under the Cape of Elvana (`site_elvana`, `cape_sun`), then along the Elvini shore to Sodoli.
- **Waypoint host.** Elvana (sun elves), for a short stay before Gala.
- **Borders instead.** Elvana's road: the Lunts, Tamoyyan.
- **What it changes.** A court of sun elves meets him before Gala does and can send word ahead (Gala then has the Trail before he arrives) or keep quiet. If Gala turns him away for a season, he waits in Elvana rather than at sea. The Hidden Council's Houses in the Lands of the Sun get a second realm to hear from.
- **Vault room.** The passages above: "eventually traveled" leaves the way open.

**Alternate `s5_ihuy_isles` — By the Ihuy Isles (proposal; confidence low).**

- **Route.** West through the Ihuy Sea island by island, by the Ihuy group and Soyano's northern isles (`site_hengyang`, Ossi Luni), and south to Gala's shore.
- **Waypoint host.** Ihuy (sun elves of the Ihuy group).
- **Borders instead.** Ihuy's road: Raerby, Sang Tilu, Windy Lands. Two of these are Triton's Islands realms, so the Pupor Isles hear of him a stage early.
- **What it changes.** The longest and most public approach: the sun-elf isles and Triton's eastern arc gain the Trail, and the stage 6 ports there are more likely to know the ship when it comes.
- **Vault room.** As above. Low confidence: it is a detour to the north-west, and the islanders' saying points him straight to Gala.

### Stage 6 — The Voyage North

**Canonical leg.** Lerion's ship sails north for 150 days (120 with `zin_gala_great_ship`) with island, western and elven crew. No host; the road is empty. Three ports of call, 40 days apart: a coastal realm of the Islands of the South, then one of Triton's Islands or the West Lands, then one of the Cold Lands (not the hall's owner) (`zin_einar_enter_6`, `zin_einar_port_1` to `_3`). The data does not fix a sea lane: today the second port may be on either side of the West Lands and the third on any Cold Lands coast.

**Room for an alternate:** yes, for the sea lane. The vault names no route ("They called at distant islands, exchanged supplies, and weathered cold seas.", `07 - History/The Fourth Age of Aoaz.md`, section V). The geography model has two open lanes to the landing at the head of the Gulf of Minnolomak: round the north-west of the Cold Lands (the Pandar and the open northern water meet the Frozen Sea above the ice coast), or up the inner seas and round Austklev Point. This proposal asks the lead to write the default as the outer lane, because "distant islands" fits Triton's Islands best, and to narrow the default port pools to match (second port: Triton's Islands; third port: the Cold Lands west coast). **Chooser:** Gala, as it equips him (Lerion's Gift), or the first port of call.

**Default written out (proposal).** The outer lane: Sala Aila (`sea_light_seas`), the Pupor and Santon seas through Triton's Islands, the Windy Seas, the Norrai Sea, the Pandar (`sea_pandar_frozen_seas`), round Cape Tinton (`cape_tinton`) past the coast of his own ice, east along the Frozen Sea (`sea_frozen_ocean`) into the Gulf of Minnolomak (`sea_gulf_northern_bay`).

**Alternate `s6_inner_passage` — The Inner Passage (proposal; confidence medium).**

- **Route.** From the Islands of the South up the Long Sea (`sea_long_sea`) and the Crown Sea (`sea_crown_ocean`), along the West Lands' east coast in the Blue Sea and the Gulf of the West Lands (`sea_blue_sea`, `sea_gulf_gulf_of_the_west_lands`), through the Suddmarg (`sea_cold_ocean`) past Poloto Head, north up the Siroler Seas (`sea_siroler_seas`) round Austklev Point (`cape_wonderland`), and west along the Frozen Sea into the Gulf of Minnolomak.
- **Port pools instead.** Second port: the West Lands' east coast (the confederation's coast: Varnondor, Wennarith, Corogon, Saopon, Lambin and their neighbours). Third port: the Cold Lands' south and east coast (Poloto, Holdon, the Yeti Lands, Austklev, Fearno).
- **What it changes.** The ship passes within reach of the central sea that Aenor watches. Old friends of the war-king's peace can resupply it or *Send Ships*, and the western crewmen see their own coast. It is also the lane where the Hidden Council has more eyes: more ports with footholds can report the ship (`zin_einar_ports_betrayed`), and Afrit's informants learn the landing sooner. Triton's Islands and the Cold Lands west coast never see the ship.
- **Vault room.** The passage above names neither lane, and Afrit "used his network of informants to establish where Einar would land" (section VI), which a lane past his own sea makes easier.

### Stage 7 — The Ambush and Yeldenne

**Canonical leg.** The ship anchors at the head of the Gulf of Minnolomak (`site_yeldenne_landing` Simoto; key site `zin_is_site_yeldenne_landing`, state 695 Lorelitedor, owned by Pertolor, PRT). The crew goes inland toward the Ormolak Pass (`pass_isengar`), "the one way into the Yeldenne valley", and is ambushed; Einar goes on alone to the Castle of Yeldenne (Mp'E, state 2519, Pertolor). Hosts: the landing's owner for the landfall (`.70`), then Mp'E's owner. Road at Pertolor: Coldor, Fearno, Ghaahu, Horidor, Melkgard, Omar, Portogalor.

**Room for an alternate:** yes, for the landing only, with the ambush kept. The ambush and the lone walk through snow are canon and stay. The vault does not fix where he landed, and implies the landing was a fact Afrit had to discover: "used his network of informants to establish where Einar would land" (`07 - History/The Fourth Age of Aoaz.md`, section VI); "escaped alone across miles of snowbound country" (same section); and the castle's place is open ("The castle's precise location in the Cold Lands", `08 - Artifacts/Castle of Yeldenne and Glo.md`, Open). The only land way into the valley is the Ormolak Pass, so every landing must end on that pass, which is where an ambush on the march inland can still fall. **Chooser:** the last port of call (its pilots), or a Cold Lands realm with the Trail whose coast the ship passes.

**Alternate `s7_fandan_approach` — The Fandan Approach (proposal; confidence low to medium).**

- **Route.** Only with the outer lane of stage 6. The ship puts in on Coldor's west coast in the Bay of the Cold Lands (`sea_bay_bay_of_the_cold_lands`; Coldor's "west coast with Alorio"), and the company goes overland by Fandanar (`site_fandanar`) up the Fandan valley to the Yeldenne Heights foothills (Coldor's state in `zin_is_region_mpe_approach`) and the Ormolak Pass.
- **Landing host.** Coldor in place of Pertolor for the landfall; Mp'E's owner for the hall as before.
- **Borders instead.** Coldor's road: Glimkit, Glimzit, Hullbrum, Horidor, Kvittumm, Nivaros, Omar, Orewele, Portogalor, Pertolor, Tinton, Vestmurt, Xison, the Yeti Lands.
- **What it changes.** Coldor, which may already know him from stage 1, decides the landfall, and its *Guides of the Snow* (`zin_cold_guides_north`) already counts as a guide term when Coldor owns the landing state (Cold Lands spec), so the ambush can be weaker. The snow road is longer, so Afrit's party is surer to reach the hall first, but his informants must find a landing they did not expect: the lead may want a term in the ambush strength for an informant who learned the wrong landing (the Council's believed place versus the true one). Pertolor's own guide flags (`zin_pertolor_beacon`, `zin_pertolor_coast_watch`, `zin_pertolor_guides`) no longer apply at the shore.
- **Vault room.** The three passages above.
- **Canon guard.** On the historical path the landing never turns, the ambush keeps its floor and the whole crew dies as the vault tells it.

### Stage 8 — The Warnings

**Canonical leg.** After the hall, 90 days' travel (`hall_travel_days`; the vessel is lost to him), then he comes ashore at night in a cove below an old signal tower on Selen's coast (`.80` "A Stranger on Selen's Shore"). Host: Selen (Hifeco), through Luisa (`zin_einar_stage8_host`); road Aellaethadorn, Arcedor, Faenveniel, Fotan, Leimon, Snaritik, Verdahil. When the war comes or the hunt finds him, Selen's rangers take him through the Great Wall to the Magical Forest (Lyrion; `.86` "The rangers of Selen bring a man with a green light into our woods"); road Eldalaeth, Glitritik, Gloam Rings, Living Forest, Luv-zhise, Rikskrit, Vardorn. Neither the passage from the Cold Lands nor the pass through the Great Wall is named anywhere.

**Room for an alternate:** yes, for both halves. The vault says only that he reached the Middle Lands ("Einar reached the Middle Lands and attempted to warn their people.", `07 - History/The Fourth Age of Aoaz.md`, section VIII), after losing his ship ("The vessel that had carried them remained beyond his reach", section VI), and that Luisa "secretly protected his movements" (`03 - Figures/Luisa of Selen.md` and section VIII). The retreat to the Magical Forest is the journey spec's own proposal, and the Great Wall is a natural range "with passes, valleys, snowlines and the routes they allow" (K2). **Chooser:** for the crossing, the hall's owner (or Gala as the friendly witness of "The Bearer Leaves Yeldenne") or a neighbour with the Trail; for the pass, Selen or a neighbour with the Trail.

**Alternate `s8_leren_road` — The Leren Road (proposal; confidence medium).**

- **Route.** Over the Cold Lands to the east coast (Austklev), passage across the Londolo (`sea_leviathan_sea`) to the North Lands' west coast, overland through the North Lands to Sonargur (`site_sonargur`, Lerendor's seat on the Narrow Strait), and a boat across the Leren Mouth (`strait_leren_mouth`) or the Narrow Strait (`strait_narrow`) to Selen's shore. The landing in `.80` stays true: he still comes ashore in a cove.
- **Waypoint host.** Lerendor (the Leren shore), and if the lead wants a second, Fotan on the strait's south shore.
- **Borders instead.** Lerendor's road: Dolpar, Eekedor, Faenveniel, Fotan, Heodwa Lands, Horrost, Hrakbrund, Isdun, Keredor-Hellekton, Lomkerm, Moggrum, Molot, Mustnom, Neelkarun, Nuhihal, R'en (by land and by the strait), Sessur, Tolvael.
- **What it changes.** The North Lands hear the warning from his own mouth. He can speak of "northern rulers withdrawing from their treaties" (section VIII) because he saw it, and Lerendor, as his host in stage 8, learns the Name (`zin_watch_grant_name` from stage 8). The Leren crown keeps the strait and its tolls, so it is the natural realm to *Hold the Passes* or *Close the Fords* at the water, and a turn by Lerendor is how the North could keep him from the Middle Lands for a season. A North Lands realm that hosts him gains Regard and may reach the Warnings and the coalition invitation.
- **Vault room.** The passages above.

**Alternate `s8_west_road` — Back by the West (proposal; confidence low).**

- **Route.** South over the Ormolak Pass, Fandanar and the Neck Road to the West Lands, where the war-king's friends shelter him, then a western ship across the Crown Sea to Hirolon Head (`cape_hiloron`) and north along the coast to Selen.
- **Waypoint hosts.** Coldor, then Gunwyn or the former confederation leader, then Hirolon (giants; road Aenor, Eronola, Nerivaellora, Sorrolo, Tirlan, several by the Inner Sea).
- **What it changes.** He meets his old friends of the Grey Ford and sees the West preparing its crossing ("western kingdoms planning a great crossing", section VIII). Western realms that heed him slow the Crossing through the grudge (the Western Crossing reads `zin_einar_heeded`), which is a large change to the war's timing. He reaches the Middle Lands near Aenor's own coast while the crown may already be hunting him.
- **Vault room.** As above. Low confidence: the road is very long for a man without a ship, the vault has him speak of the western crossing from "reports", and `.80` would need a landing on Selen's shore from a coasting boat.

**Default of the forest leg written out (proposal).** The Lunhrim Notch (`pass_lunhrim`, "closed to wheels, open to rangers and dragons"): Selen by Konori to the Lunhrim massif (Kunhrim), down through Dunelaeth at its foot and the Living Forest to Lyrion. It matches `.86`, where Selen's rangers bring him. Waypoint hosts if the lead wants them: Kunhrim (road Aenor, Dunelaeth, Infous, Kilinti, Kingson, Klungori Guard, Konori) and Dunelaeth (road Kingson, Konori, Kunhrim, the Living Forest, Modhi Rodirik).

**Alternate `s8_kingson_pass` — The Kingson Pass (proposal; confidence medium).**

- **Route.** South through the Vale toward Parim's lands, up the Great River Gorge (`pass_great_river_gorge`) into the Kingson Vale, and east through the Kingson Pass (`pass_kingson_gate`), "the one pass through the Great Wall for the caravans", into the Living Forest and on to Lyrion.
- **Waypoint host.** Kingson (road Burrikkrit, Dunelaeth, Freshon, Hunhun, Kilinti, Kunhrim, the Living Forest, Perlona, Rikskrit, Skribik, Skurmoroth, Yavieth).
- **What it changes.** Kingson keeps the gate and is one of the realms that heed him on the historical path, so the caravan road runs through a friend, but it passes near the Vale where the crown's hunt is strongest: a hunt roll (`zin_einar_start_hunt`) on a waypoint host near Parim is riskier, and Aenor's puppets on the way can see him. Yavieth, keeper of Dragon Mountain, borders Kingson, which brings the bearer next to the dragon pact's keeper.
- **Vault room.** K2 and the Luisa passage above; the forest retreat is a spec proposal.
- **Considered and left out.** The Organ Coast Road (`pass_organ_coast_road`) north along the strait leads toward Herrodon and Andos Enda, far from Lyrion and beside the Nuril's shadowed lands (K124). The dark elves' story is not yet designed, so a road past them should wait for it.

### Stage 9 — The Return

**Canonical leg.** He comes down on a dragon on the main battlefield (the Aenor-cored state with the most of Zol's or Volgan's divisions, `zin_einar_pick_battlefield`) and leads the Host of Einar (Selen, or the dynamic Host). Road: the Host and its neighbours.

**Room for an alternate:** none. **Why:** a canon event that sets the place ("Einar returned to the main battlefield riding a dragon", `07 - History/The Fourth Age of Aoaz.md`, section X). He flies; there is no road to turn, and the battlefield follows the war. From stage 9 the watch closes road strikes because he leads an army.

### Stage 10 — The Cliff

**Canonical leg.** Afrit's `zin_afrit.61` fires `.110` *The Cliff*: Afrit severs his left arm (K126) and casts him down; Luisa's employer searches the ravine below the palace cliff (`site_palace_cliff`, proposed).

**Room for an alternate:** none. **Why:** a canon event that depends on the place and is started by another mechanic ("The two brothers confronted one another in the fighting near a high cliff.", `07 - History/The Fourth Age of Aoaz.md`, section XIV). It is a battle, not a leg of a journey.

### Stage 11 — The Palace

**Canonical leg.** The palace of Parim (`zin_is_site_parim`), entered by the old service passages with Luisa and Golbran.

**Room for an alternate:** none. **Why:** a fixed place ("Einar survives and returns to the palace.", `07 - History/Fourth Age Canon Register.md`). Parim is the only palace.

### Stage 12 — Crowned

**Canonical leg.** The crowning realm (`zin_einar_crowning_realm`) at Parim crowns him through Aenor's `zin_aenor.400`.

**Room for an alternate:** none. **Why:** a fixed host chosen by the Aenor spec's rule and a canon ending ("Einar puts on the necklace, returns and is crowned king.", `07 - History/Fourth Age Canon Register.md`).

## What reads the route today

Every item below would have to read the chosen alternate, or be shown to be indifferent to it.

**The journey module, `tools/content/modules/mech_einar_scripts.mjs`.**

- The stage entries pick the hosts from fixed rules: `zin_einar_enter_1` (owner of `zin_is_site_einar_ice`, else a Cold Lands clan realm), `zin_einar_enter_2` (owners of `zin_is_site_three_oaths` and `zin_is_site_winter_ford`, Gunwyn's capital for the trial; the bridge fires first), `zin_einar_form_confederation` and `zin_einar_enter_3`, `zin_einar_enter_4` (departure host from the confederation leader or a random coastal West Lands realm; wreck host Howan else a random island realm; reef host Nara or Verde else the wreck host; shrine host the owner of `zin_is_site_south_shrine` else Enhis Is Rond), `zin_einar_pick_gala_host` and `zin_einar_enter_5`, `zin_einar_enter_6` (the three port pools by region flag), `zin_einar_enter_7` (owner of `zin_is_site_yeldenne_landing`), `zin_einar_pick_stage8_host` and `zin_einar_enter_8` (Selen, else the best Middle Lands realm, else the Magical Forest).
- `zin_einar_stage_runner` fires the end of stage 1 to the ice host, the end of stage 4 to the wreck host after 250 days, and the second and third ports at 40 and 80 days.
- The ambush strength (N9) reads `zin_einar_ports_betrayed`, `zin_einar_landing_guides` and Pertolor's three guide flags, all of which assume the canonical lane and landing.
- The hunt (`zin_einar_start_hunt`, the 90-day roll on the host) reads the host's footholds, so a waypoint host near Parim or with a House changes the odds.
- `zin_einar_set_host` and `zin_einar_clear_host` call `zin_watch_new_leg`.

**The watch, `tools/content/modules/mech_einar_watch.mjs`, `_t3.mjs` and `_t4.mjs`.**

- `zin_watch_new_leg` sets the true leg to the stage number and the true place to the host's capital (0 at sea), rebuilds `global.zin_watch_road` from the host and its neighbours, and offers riders to the neighbours. A waypoint host must call it.
- The window's leg text is keyed by stage only (`zin_watch_leg_<stage>`, from `data.legs`).
- `zin_watch_at_sea` is true in stages 4 and 6 without a host; `zin_watch_on_road` gates *Send Guides*, *Invite Him*, *Close the Fords*, *Summon Him to Court* and *Hold the Passes*.
- `zin_watch_resolve_strike` misses when the believed leg or place differs from the true one, so a turned road protects him from stale watchers by design.
- `zin_watch_lay_ghost_trail` copies the true leg into `global.zin_watch_ghost_leg`; with alternates, the natural lie is the route he did not take.

**Other readers.**

- `tools/content/modules/mech_yeldenne.mjs`: `zin_glo_dispatch_hunters` sends `zin_einar.46` to `zin_einar_wreck_host` in 90 days.
- `tools/content/modules/historical_path.mjs`: the roles mirror `zin_einar_host` (R3), `zin_einar_gala_host` (R4), `zin_einar_stage8_host` (R10), `zin_einar_ice_host` (R16) and `zin_einar_wreck_host` (R17, with Howan, Nara and Verde as its fallback steps).
- `tools/content/modules/mech_cold.mjs` and the Cold Lands spec: `zin_cold_open_neck_road` and `zin_cold_neck_road` (the Neck Road hook of `.152`), `zin_cold_reward_ice_host`, `zin_cold_send_wardens`, and Coldor's guides counted when Coldor owns the landing state; the shared Cold Lands tree's `zin_shared_cold_lands_friends_of_the_hall` and `zin_shared_cold_lands_near_the_castle` read `zin_is_site_yeldenne_landing`; the flavour event `.403` *Silence at the Castle* goes to that state's owner.
- `tools/content/modules/mech_crossing.mjs` (the Western Crossing): the Grey Ford feud and `zin_west_on_war_king` (stage 3), `zin_einar_heeded` in the grudge (stage 8 heeders in the West), Varlibo as the proposed staging port.
- The Afrit spec and `tools/content/lib/mech_afrit_script.mjs`: `zin_afrit.31` (the report from the Lands of the Sun; the Whispers seat brings that news 5 days sooner), the northern voyage that must reach "the approach" first, `zin_afrit.33` fired by the landfall, `zin_afrit.40` *Hunt him*, and the Houses that decide whether an island sells news or a port reports the ship.
- The event data (`events_world_einar_1.json` to `_3.json`): `.12` and `.152` name the Neck Road; `.41` breaks the ship "on our reef"; `.45` gives a boat and a chart for Gala; `.70` says "anchored in our bay"; `.80` lands him in a cove on Selen's shore; `.86` has Selen's rangers bring him into the forest. Each alternate that changes these moments needs a text variant.
- The key sites (`docs/specs/01_map/02_key_sites.md`, `sites.mjs`, `sites_resolved.json`): every new waypoint or landing needs a site row, and `node tools/content/write_sites.mjs` must be rerun after any map write (tranches, T1 note).

## Closing table

| Stage | Alternates proposed (ids) | Data needed | Risks |
| --- | --- | --- | --- |
| 1 The Man in the Ice | none (fixed host and place) | — | — |
| 2 The Road South | `s2_pandar_coast` (medium), `s2_poloto_kulolo` (low) | `legs[1].alternates[]` with `via` (geography ids), `waypoints` (host rule: Vindael and Werlendor; Poloto and Saopon; days each), `episodeOrder` for `s2_poloto_kulolo`, a road rule (waypoint host and neighbours), text variants of `.12` and `.152` | The Cold Lands Neck Road hooks (`zin_cold_neck_road`, `.152`, `zin_cold_reward_ice_host`); the stage 2 runner fires the bridge first; the chronology's episode order |
| 3 The War-King | none (fixed crossing; the open part is already a host choice) | — | — |
| 4 The Storm | `s4_varlibo` (medium), `s4_bolbin` (low) | `legs[3].alternates[]` with a departure site (`site_varnondor_staging`, `site_kradlon`; new key-site triggers), a wreck host rule replacing Howan (Nara; Verde), the reef host rule, `via` seas | Historical path R17 mirror and its fallback steps; `zin_glo_dispatch_hunters` and `.46`; the Western Crossing's Varlibo staging (owner question); the stage 4 "sell news" check on the wreck host's footholds |
| 5 Gala | `s5_elvana_shore` (medium), `s5_ihuy_isles` (low) | `legs[4].alternates[]` with a waypoint host before Gala (Elvana; Ihuy) and days, the chooser rule (wreck host or neighbour), a text variant of `.45` | Gala's "turn him away for a season" must wait at the waypoint; the Hidden Council's Lands of the Sun reports; the stage 5 floor must still bind |
| 6 The Voyage North | `s6_inner_passage` (medium); the default written out as the outer lane | `legs[5].alternates[]` with port pools per lane (region plus coast: Triton's Islands and the Cold Lands west coast for the default; the West Lands east coast and the Cold Lands south and east coast for the inner lane; new coast site lists), the chooser (Gala), a sea road rule (the port realms as the road while at sea) | The stage 6 ports of call and `zin_einar_ports_betrayed`; the ambush strength N9; the Worshipdom's ships and informants; narrowing the default pools changes today's random draw |
| 7 Yeldenne | `s7_fandan_approach` (low to medium), only with the outer lane | `legs[6].alternates[]` with a landing site rule (a new key site on Coldor's west coast), the landfall host, a `requires` link to stage 6's outer lane, an ambush term for an informant on the wrong landing (lead's choice), a text variant of `.70` | The canon ambush and its floor (the historical path never turns); Pertolor's guide flags; `zin_afrit.33` and the Afrit voyage to "the approach"; `zin_is_site_yeldenne_landing` readers in the Cold Lands trees and `.403`; the hall's owner logic |
| 8 The Warnings | crossing: `s8_leren_road` (medium), `s8_west_road` (low); forest leg: `s8_kingson_pass` (medium), with the Lunhrim Notch written out as the default | `legs[7].alternates[]` split into two sub-legs (crossing and forest), waypoint hosts (Lerendor, optional Fotan; Coldor, Gunwyn or the old leader, Hirolon; Kunhrim and Dunelaeth; Kingson), days each within the 90-day travel, text variants of `.80` (for `s8_west_road`) and `.86` | The Hidden Council's hunt (the roll on each waypoint host, footholds, the crown's hunt near Parim); `zin_watch_grant_name` gives the Name to every stage 8 host; the Warnings' recipients by Regard; the Western Crossing's grudge (`zin_einar_heeded`) for `s8_west_road`; Aenor's `zin_aenor.160` fired at the Middle Lands landfall |
| 9 The Return | none (canon flight to the battlefield) | — | — |
| 10 The Cliff | none (canon event started by `zin_afrit.61`) | — | — |
| 11 The Palace | none (fixed place, Parim) | — | — |
| 12 Crowned | none (fixed host by the Aenor rule) | — | — |

**Shared data the lead would add to `mech_watch.json`** (proposal):

- `legs[].alternates[]`, each with `id`, a working-label `name`, `default` (true for the leg the journey runs today), `kind` (land or sea), `via` (geography model ids), `waypoints` (each a host rule by key site, tag or region filter, and `days`), the stage-host rules it replaces (`wreck`, `landing`, `ports`), `requires` (another stage's alternate), `chooser` (host, neighbour with the Trail, departure host, last port), `hostile` delay and Regard (from the *Close the Fords* constants), `textVariants` (event id to loc key), `confidence`, `vault` (path and line), and `proposal: true` until the owner accepts it.
- A global `zin_watch_route` (the chosen alternate) beside `zin_watch_leg`, a per-watcher `zin_watch_seen_route`, window text per route, and a ghost-trail option that names the route not taken.
- A road rule for sea legs, so that the port realms of the chosen lane form `global.zin_watch_road` while he is at sea.
- The historical path: `zin_einar_historical` keeps every default, and the AI weights for turning (probability-bearing, so through the audit cycle) are zero on that path.

**Count.** Six stages leave room for an alternate (2, 4, 5, 6, 7, 8) with eleven alternates in all, plus two defaults written out where the data names no route (the stage 6 outer lane and the stage 8 Lunhrim Notch). Six stages do not (1, 3, 9, 10, 11, 12).

## Open canon questions

For the owner (each is a canon question; until answered, the alternates stay proposals):

1. Did the traders take Einar south by the Neck Road, by sea along the west coast, or by Poloto and the Kulolo? The event text says the Neck Road, the vault does not.
2. From which western port did he sail for Aenor, and on which island was he wrecked? Howan is the journey spec's proposal, and Varlibo's role as the Crossing's port is already an open owner question.
3. Did he reach Gala straight from the islands, or come ashore elsewhere in the Lands of the Sun first (Elvana, the Ihuy isles)?
4. Which way did Lerion's ship go north: round the west by Triton's Islands, or up the inner seas past the West Lands and round Austklev Point? Are the "distant islands" Triton's Islands?
5. Is the head of the Gulf of Minnolomak the canon landing, or may the ship put in on Coldor's west coast and the company walk to the Ormolak Pass?
6. How did he get from the Cold Lands to the Middle Lands without his ship: by sea to Selen's shore, by the North Lands and the Narrow Strait, or back through the West?
7. Which pass through the Great Wall did Selen's rangers use to bring him to the Magical Forest: the Lunhrim Notch or the Kingson Pass?

For the lead (design, not canon):

8. Should a turn on a sea leg belong to the departure host or the last port of call, given that the Bend table names only the host and its neighbours?
9. Should the default port pools of stage 6 be narrowed to one lane, which changes today's random draw on the historical path?
10. Should a landing the Council did not expect weaken the canon ambush off the historical path (an informant term in N9), and how far?
11. Should waypoint hosts in stage 8 receive the Name at once, as `zin_watch_grant_name` does for every stage 8 host today?
