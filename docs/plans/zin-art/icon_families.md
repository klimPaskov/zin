# Icon families: how the base game forms each, and ZIN's answer (K156)

**Resume note (15 November 2026, the Einar lane; work stopped on the lead's order while the week's usage is low):**
- **Done:**
  - Aenor b01 to b08 are accepted and installed, in 63876d09f (ninth build).
  - Aenor b09 to b12 are accepted and installed after "synced" on 15 November. 124 Aenor badges ship in all; 12 of the 13 earlier holds now ship from their repaired badges.
  - Six badges are held from b09 to b12, and the balance (concord_of_equals) is held again. They keep their round plates through each sheet's `exclude` list. Their subjects are rewritten as one object each (cbcad7778), and they are planned on focus-aenor-b13 (6 badges, not yet drawn).
  - The tools are committed: the badge cut (with the seam split for touching paintings), branch-family planning, the briefs, the style pack `zin_focus_badges`, and the cap of rounds at a third of each family.
  - Aenor's subjects were rewritten to one big object each.
- **The badges reach the game:** a wiring fault kept every per-focus picture out of the game files (the K69 plates included) until feca611e4. The eleventh build (ab8501726) shows Aenor's tree in its badges.
- **Lesson from that build (the lead, 15 November):** on some focuses the family does not fit what the focus is about. Audit the Royal Treasury and Honest Ledgers sit in the trade-and-sea rope frame with an anchor, and Dismiss the Flatterers in a ship's-wheel frame, because the branch rule gave the whole treasury branch to trade and sea.
  - Before the next tree is drawn, read every focus's family in `focus_branch_families.json` and the `SUB` table of `tools/content/art/focus-badges-data.mjs` against what the focus is about. A treasury or court-of-accounts focus belongs to court, not sea.
  - Consider whether a mismatched Aenor badge should be redrawn in its right family on a later repair sheet.
- **Next, only on the owner's word about usage:**
  1. Draw the repair sheet focus-aenor-b13 (six badges, one request). It is briefed by `node tools/content/modules/focus_art.mjs badge-briefs aenor <out.json>` and installed the same way as b01 to b12: copy the source to `art/source/focus/<sheet>.png`, set the sheet `accepted` with any `exclude` list in `focus_art_cells.json`, append a review line and a generation line carrying the plan's prompt text, then run `plan`.
  2. Then Lerendor, in the plan's order. Its subjects need the one-object pass first. It does not start without the owner's word.

**Status:**
- **Plan:** written 15 November 2026 by the Einar lane (art debt) on the lead's order after K156. On the same day, after K159, the lane added the frame family of every focus branch, the new families, and the sheet order.
- **Approved (K159, owner, 15 November 2026):**
  - the test sheet's direction;
  - focus icons as badges in frame families (war, court, the old powers, and more as the trees need);
  - idea pictures without a frame;
  - laws and their like in a simple round frame.
- **Decided by the lead (15 November 2026):**
  - the two questions under [Before the first bulk request](#before-the-first-bulk-request);
  - the test sheet of the six new families, accepted (v2), with the bulk rules under [The bulk rules](#the-bulk-rules).
- **Still read sheet by sheet:** the branch table `focus_branch_families.json` and the sheet order.
- **Generation:**
  - The bulk redraw has begun, in the plan's order (Aenor's tree and the great realms first) and twelve badges a sheet.
  - Every sheet goes to the lead before it is cut and installed, at 100x88 and 64 px with this lane's verdict on each badge.
  - While the owner is away, the lead gates each sheet by the owner's words (K156, K159): frames impressive and varied like the base game's, never one simple frame repeated. A sheet fails if its frames are the same plaque twelve times, or if any subject is unclear at 64 px.
  - The turn rules are under [Turns](#turns).
- **Supersedes:** the tablet shape for icons (`r1_focus_tablet_test.md`) and the redraw tranches R1 to R5 of `code_art_audit.md`.

**The owner's rule (K156):**
- Icons are not all put in frames, and never in one simple frame for every family.
- Focus icons get "actual impressive looking frames, like in vanilla".
- Idea icons get no frame.
- Law icons "or similar" may keep a simple round frame.

Every family below is therefore one of three kinds:
- **framed:** an impressive, varied frame;
- **frameless:** a free-standing object or scene with its own silhouette;
- **simply framed:** a plain ring as the base game does it.

## How this was read

- **The installed game (1.19.4.1), read-only.** Contact sheets of evenly sampled files from:
  - `gfx/interface/goals` (2,954 files);
  - `gfx/interface/ideas` (3,393), with the law pictures picked out by the law keys of `common/ideas/_economic.txt` and `_manpower.txt`, and the 60x68 national spirits picked out by size;
  - `gfx/interface/decisions` (519);
  - `gfx/interface/technologies` (1,318);
  - `gfx/interface/doctrines/icons`;
  - `gfx/interface/officer_corp/spirits`;
  - traits, medals, military industrial organisations, state modifiers, raids and special projects.

  Each sheet sets the icons at native size on a dark ground and a light ground. The sheets are study material only, kept outside the repository, and nothing of them goes into the mod.
- **`hoi4.image_families`** for each family's measured canvas, background and margin.
- **The mod:**
  - the module manifests (`art/source/*_manifest.json`) for how each shipped icon was cut;
  - the `.gfx` files and the scripts for which slots use which texture;
  - contact sheets of today's icons at game size.

## The count we start from

The 689 round icons are the four families that were generated round and masked round:

| Family | Round today | Raw pictures | Cut |
| --- | --- | --- | --- |
| Focus | 175 | 15 catalog sheets of copper-rimmed round scenes | `medallion outline alpha` |
| Decision | 171 (119 from sheets, 52 single pictures) | gold-ringed seals on flat coloured fields | `detect seal`, `round alpha` |
| Technology | 279 | parchment medallions with sepia drawings | `detect medallion`, `circle alpha` |
| Doctrine | 64 (and 6 tabs that are not round) | dark coins with a painted scene | `detect medallion`, `circle alpha` |

**Two more framed sets are not round, but they are ideas, so K156 concerns them too:**
- **175 idea pictures** in `gfx/interface/ideas/zin/`, cut square from the same catalog cells as the focus icons ("square in the field"). Each is a full-bleed square scene: the square is its frame. Besides the spirits, they stand in many other slots:
  - 35 decision icons;
  - about 48 decision-category icons;
  - 27 officer-corps spirits;
  - operations, agency upgrades and logos;
  - military industrial organisation traits;
  - special projects;
  - scholar traits.
- **146 idea plates** in `gfx/interface/ideas/zin/picture/` (`detect plate`): square pictures inside a painted brown wooden rim.

## The families

### Focus icons: framed, impressively and in several kinds

**Base game** (2,615 of 2,884 files are 100x88; transparent; margin 2):
- **The frame is the icon's character.** The kinds:
  - laurel and oak wreaths around a round or shield-shaped core;
  - gear rings;
  - silver-rimmed lozenges and diamond badges;
  - heraldic shields with wreaths;
  - two flags or banners flanking a core;
  - pillars with hanging banners;
  - a gate or arch;
  - a crown, stars or an eagle set on top;
  - ribbons across the foot;
  - rope and chain rings;
  - coats of arms with no frame at all.
- **The metal** is bevelled gold, silver, bronze or dark iron. The core is a strong colour field (teal, crimson, royal blue, sepia), and a soft drop shadow sits below.
- **The subject breaks out of the frame:** an aircraft crosses the ring, a hand or helmet rises above it, flags spill past it. The silhouette is irregular, never a plain disc.
- **Canvas:** the icon fills nearly the whole 100x88, and only the surround is transparent. A `_shine` sprite reuses the texture as its mask, so the irregular outline also shapes the shine.

**ZIN's answer.** Each focus icon is a badge of Aoaz's own crafts:
- **One family per branch.** The frame family follows the branch's theme, so a tree reads as several families of badges, not one frame repeated.
- **Variety inside a branch.** Each family is drawn in several variants, so a branch of one family is not one frame repeated either.
- **The families:**
  - K159 approved three from the test sheet: war, court, and the old powers.
  - The trees need six more. They are proposed below, each with one test badge.
- **Per focus.** Almost every focus has its own picture (K69): 4,175 focus pictures across the trees, plus 153 general pictures shared by genuinely general focuses. These are the cells of `tools/content/data/focus_art_cells.json`. The catalog's 175 round icons are only the stand-ins until each tree's sheets are accepted.

| Family | Frame (variants) | Metal, material and core | Status |
| --- | --- | --- | --- |
| **War** | a kite or round shield with crossed lances or spears behind; a ring of spearheads; pennants flanking a shield boss; a war-horn and chain ring | blackened iron and bronze, crimson or steel-blue core | approved (K159) |
| **Court** | a crowned cartouche of gilded scrollwork with a ribbon (always blank); a throne-back arch; a seal-shield under a crown; banners flanking a lozenge | bright gold, deep red or royal blue core | approved (K159) |
| **The old powers** | a mossy arch of two rough standing stones; a wreath of oak and mistletoe-like leaves; a starburst of pale light behind a stone ring | weathered stone, silver, pale green or night-blue core | approved (K159) |
| **Faith** (the House of the First Light, the Deliverer's temples) | a tall niche of smooth pale dressed stone with a small hanging lamp at its apex and fanned rays of beaten silver behind; a lamp-ring of pale gold | white stone, pale gold, soft blue core; the lamp is the motif (the First Light), and no device of any real faith appears | proposed |
| **Trade and sea** | a ring of knotted ship's rope over a bronze rim with an anchor fluke at the foot; a merchant's cartouche edged with coins and a scale-pan; ship's-wheel spokes behind the core | bronze and tarred rope, sea-green, teal or ochre core | proposed |
| **Craft and land** | an iron ring of rivets with crossed hammer and tongs behind; a wreath of wheat, barley and vine; a millstone rim | dark iron, copper and oak, russet or ochre core | proposed |
| **Lore** | the fanned pages of an open book behind a ring of silver wire set with one clear crystal; a scroll-and-quill cartouche | silver and ivory, deep blue or violet core; no letters or runes on any page | proposed |
| **The dark powers** (the dead, the nether, the abyss, the Silence) | a jagged ring of blackened iron thorns and bone; a broken crown-spike crest; a grave-iron ring with hanging chains | bone-white and verdigris, ember-red or sickly pale green core | proposed |
| **The far roads** (exploration, the ice, the deep sand, scouts) | a ring of carved antler bound with travelling cord; a four-pointed compass star behind the core; a frost-rimed leather strap ring | horn, weathered leather and frost-silver, ice-blue or sand-gold core | proposed |

**The people's material.** The family gives the form, and the tree's people gives the material:
- **Men** take the family's metals as above.
- **The other peoples** make the same form of their own stuff:
  - elves and sun elves: living branches and leaves, gold leaf on pale stone for the sun elves;
  - dwarves: carved stone and gold;
  - giants: rough-hewn stone;
  - orcs and goblins: crude black iron and bone;
  - the dead: bone and grave-iron;
  - demons: ember-cracked black glass;
  - trolls: rough timber and boulders;
  - yeti: ice and fur;
  - ents: bark and moss;
  - small folk: plain wood and copper.
- **The K94 peoples:** each one's material is taken from its own culture in the lore and in `hoi4-character-art-direction`. It is named in the sheet's brief and checked before the request.
- **Subjects:** the subject is always the people's own, never a human reskin.

**The branch table: [`focus_branch_families.json`](focus_branch_families.json).** It gives each of the 111 trees its people, its focus pictures and its sheet count, and the family of each of its 749 branches.
- **What a branch is:** the subtree under a root, or under a child of a tree's single root. A branch of more than 24 focuses is split at its sub-heads.
- **The 13 great trees** were assigned by hand from their focus names (`"how": "hand"`).
- **The 98 regional and shared trees** were assigned by a vote (`"how": "rule"`): each focus's catalog subject votes for that subject's home family (distinctive subjects weigh 3, the common diplomacy and muster subjects 1), and so do the focus's filters other than political.
- **Re-reading:** each rule row is read again against the focus names when its sheet is briefed, and a changed row is corrected in the table before the request.
- **The share by focus (both kinds):**

  | Court | War | Trade and sea | Craft and land | Dark | Old powers | Faith | Far roads | Lore |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | 1,863 | 1,283 | 777 | 501 | 216 | 168 | 156 | 119 | 69 |

  Court is the largest, because most trees open on a court and its diplomacy, so court carries the most variants.

**The great trees by hand** (in production order; the full rows are in the table):

| Tree | Court | War | Trade and sea | Other |
| --- | --- | --- | --- | --- |
| Aenor | the Golden Court, the Oath of Parim | the Oaths of the Lost Cause, the Royal Army, Aenor Beset | the Great Lake Ports, the Royal Treasury audit | faith: the Temples of the Deliverer |
| Lerendor | the Two Crowns (both parts), the Sounding Whale, Across the Dark Straits | the Long Watch | the Strait Treasury, the Fleets of the Strait | none |
| Magical Forest (elves) | the Council of Houses, the Elder Kinship | the Wardens of the Woods, Watch the Rift Sea | the Accord of the Wall | craft: the Old Groves; old powers: the Keepers of the Roosts; faith: the Pilgrims on the Elven Roads; lore: Tales of the Wizard |
| Worshipdom | the Seat of Whispers, the Seat of Seals | none | none | faith: the Hermitage of Zilin, the Houses of the First Light, the Seat of Censers; old powers: the Seat of Relics |
| Mirolon | the Wardens' Hall, Voices to the North | the Storm Comes | Lake and Coast | far roads: the Watch on the Passes; lore: the Memory of the First Conquest; craft: Stone on the Passes |
| Goldoroth | the King of Cocanoor, the Holds of the Inner Dark, Strangers from the South | the Armed Peace, the Warbands, the Dead on the Dark Shore | the Sea of Darkness | craft: the Forge-Pits; old powers: the Fire-Mountain Speaks |
| Gala (elves) | Among the Sun Realms, Strangers at the Quays, the Long Estrangement, the King Has Fallen | the Sunward Guard | the King's Ships | lore: What Lerion Remembers; old powers: the Mirror of First Rain |
| Gunwaith | the Clan Halls, the Lawspeaker's Rock, Voices of the West | the Grey Ford, the Clans in Arms, Beside Former Foes | the Price of Aenoran Gold, the Western Shipwrights | craft: the Horse Fairs; lore: A Judgment Remembered |
| Noris | the Desert Throne (both parts), the Eighth Well | the Riders of the Sand | the Salt Road | far roads: the Wells of the South; faith: Temples and Gold |
| Coldor | the Winter Crown, the Kept Fire, the Isengard Question, the World Beyond the Ice, Count the Given | the Winter Army | the Western Ports | craft: Iron and Furs, the Tally-Master's Office; far roads: the Old Peoples of the Ice, Beyond the Last Steading; old powers: the Silent Castle |
| Volgan (the dead) | the False Quiet, the Court of Nafeher, the Southern Dominion, Voices to the Dark Lands | the Silent Throne | none | craft: Forges in the Heat; dark: the Grave-Fields, the Veil of Storms, the Envoys to the Nether, the Watchers at the Abyss |
| Stabilo | the Merchant Houses, the Bronze Ox | the Shield-Companies | the House of Azano, the Ledger of the East | far roads: the Southern Roads; faith: the Temple Accounts |
| Zol (the dead) | the Seat at Furviatlon | none | none | dark: Servants Unseen, the Silence of the North, the Black Islands, the Dead of Zol |

**Rules for every focus sheet:**
- **The subject breaks out** of the frame at one point or more, so the silhouette is irregular.
- **The palette varies by subject and theme.** No sheet is one hue. (The v2 tablet sheet came out all red, cream and gold, and the lead's note on it holds.)
- **No text anywhere,** even on ribbons and banners where the base game puts words.
- **No real-world symbols.** The prompt bans every real-world heraldic or religious device by name: the fleur-de-lis, crosses, crescents, stars of a nation and the like. The K156 test drew a fleur-de-lis at the foot of its war shields unasked.
- **Keep the gloss down.** The test leaned bright and polished. ZIN's pictures are painted and a little worn, like its event art, so the brief asks for worn, hand-painted metal, not a polished game-store sheen.
- **Hold the 32 px test for every icon.** A detail that carries the whole meaning (the eye on the door) is drawn large enough to survive at 32 px, and the review checks every icon at 32.
- **Generation:**
  - each sheet is drawn on a flat key colour chosen away from its subjects' palette (magenta for most; green where a subject is violet);
  - the cut is the family's own processing with the pre-steps `chroma_key` and `defringe`;
  - nothing is masked by a drawn shape, because the outline is the painting's own.

**Requests:**
- **The sheet:** one sheet is one tree (one people, one material). Its cells follow the tree's branches in order, and each cell takes its branch's family, so a sheet holds two or three families side by side, as the K156 test sheet did.
- **At 12 a sheet** (4 by 3, the cell map's grid today), the count is about **465 requests**:
  - 122 for the 13 great trees;
  - 13 for the general pictures;
  - the rest for the shared and regional trees.
  - The count includes the 619 focuses of the 11 kinds trees (K94), which have no cells in the map yet.
- **At 16 a sheet** (4 by 4, cells of 384x256), it is about **361 requests** (94 for the great trees). A badge then still has a cell about three times its 100x88 size.
- **At eight requests a turn,** that is 45 to 58 turns.

### Idea pictures (national spirits): frameless

**Base game** (60x68, 1,102 files; 64x64 and 65x67 are laws and advisor cards):
- **Most spirits are free-standing objects** with their own silhouette and a soft shadow on transparent: a wolf's head, a red star, a double eagle, boots on a flag, burning money, scales, a helmet on a map.
- **A minority sit in a small frame of their own,** each a different one (an oval ring, a shield, a lozenge). No two families share one.
- **Advisor pictures** are portrait cards, a separate family that belongs to the portrait lane.

**ZIN's answer.** Every idea picture is frameless:
- **The subject:** one object, or a tight group or small scene, standing free on transparent and filling the 64x64 canvas with its own outline.
- **What is gone:** no square field, no plate, no rim.
- **The look:** the same painted finish as the focus icons, so a spirit beside its focus reads as one world, but never a crop of the focus picture.

**The honest count:**
- **The catalog cuts:** today the 175 catalog idea pictures cost nothing, because they are cut from the focus cells. Under K156 they become pictures of their own.
- **The plates:** the 146 idea plates are framed with a painted rim and are redrawn too.
- **Total:** 321 pictures. At 64 px, a sheet of 15 (5 by 3 on 1536x1024) leaves each cell about 300 px, more than enough, so the count is **22 requests** (12 for the catalog keys, 10 for the plates).
- **Slots that follow at no extra cost:** decision icons, officer-corps spirits, operations, agency upgrades, military industrial organisation traits, special projects and scholar traits all take the new frameless picture of the same key, resized. In the base game every one of those families is frameless as well. The exception is the decision-category icon, below.

### Laws (economy, conscription, trade): simply framed, round

**Base game** (64x64): a plain dark bevelled ring around a sepia or steel-blue field with one plain subject (a soldier, a tank, coins, an island, a skull and helmets). This is the owner's "simple round frame".

**ZIN today:** the 18 laws never redefine `GFX_idea_<law>`, so they show the base game's own law pictures, soldiers and tanks of 1939. That is a vanilla remnant (K130).

**ZIN's answer:**
- **The pictures:** the round catalog cuts are already exactly this kind of picture, a painted round scene in a thin copper ring. Today they are the focus icons, and they stay as round pictures when the focus slots take their new framed art.
- **The pointing (done 15 November, accepted by the lead, no generation):** each law points at the round cut of a fitting catalog key.
  - **The table:** `tools/content/data/law_pictures.json`.
  - **The cuts:** `modules/presentation.mjs` ships a 64x64 round cut of each named key from the same medallion mask as the focus icon, in `gfx/interface/zin/round/`, with the sprite `GFX_idea_zin_round_<key>` in `interface/zin_round_icons.gfx`. Only the 18 cuts the laws name ship.
  - **The laws:** `modules/vanilla_removal.mjs` writes `picture = zin_round_<key>` into every law and stops the build if a law has no row.

  | Law (ZIN name) | Key | Catalog key |
  | --- | --- | --- |
  | Hidden Valleys | `undisturbed_isolation` | `hermitage_hills` |
  | Closed Gates | `isolation` | `pass_fort` |
  | Peacetime Levies | `civilian_economy` | `farm_sowing` |
  | Muster of Stores | `low_economic_mobilisation` | `granary` |
  | Partial Muster | `partial_economic_mobilisation` | `workshop_tools` |
  | War Muster | `war_economy` | `forge_anvil` |
  | Total Muster | `tot_economic_mobilisation` | `foundry_fire` |
  | Open Markets | `free_trade` | `market_stalls` |
  | Export Charters | `export_focus` | `caravan` |
  | Tariff Walls | `limited_exports` | `toll_house` |
  | Closed Roads | `closed_economy` | `strait_chain` |
  | Unarmed Realm | `disarmed_nation` | `banner_laid_down` |
  | Sworn Volunteers | `volunteer_only` | `handshake_oath` |
  | Lord's Levy | `limited_conscription` | `spear_levy` |
  | Great Levy | `extensive_conscription` | `levy_muster` |
  | Writ of Service | `service_by_requirement` | `scroll_sealed` |
  | Every Hand to Arms | `all_adults_serve` | `war_drums` |
  | The Last Levy | `scraping_the_barrel` | `lone_sword` |

- **Requests:** **0**, or **2** if the owner wants laws drawn for themselves.

### Decision icons: frameless

**Base game:**
- **Size:** 33x32 is the majority (223 of 346); a few are 38x35.
- **Look:** small free-standing objects in a sepia-bronze tone, such as an anchor, a chest, a flag, a crown or a helmet. Now and then a flag in colour with small marks beneath.
- **Frame:** none.

**ZIN today:** 171 gold-ringed seals on flat coloured fields, all round.

**ZIN's answer:**
- **Frameless:** a free-standing object in ZIN's painted finish, kept simple and strongly outlined, because it is read at 32 px.
- **Slots that follow:** the 35 decision sprites that stand on idea cuts follow the new idea pictures.
- **Requests:** at 32 px, a sheet of 20 (5 by 4) is ample, so 171 icons is **9 requests**.

### Decision-category icons: simply framed, round

**Base game:** a small round ring with a coloured core (38x38 in the category icons, 52x40 in the measured family). In other words, the law's simple frame.

**ZIN today:** about 48 category slots use the square idea cuts.

**ZIN's answer:** they point at the round cut of the same catalog key they use now. **0 requests.**

### Decision-category pictures: unchanged

The base game's category picture is a 114x101 picture in a thin dark border, a picture rather than an icon. ZIN's 8 generated category pictures and 13 idea cuts keep that form. The 13 idea cuts take a 114x101 crop of the catalog cell rather than the new frameless idea picture.

### Technology icons: frameless

**Base game:** no frame at all.
- **Equipment technologies** are the machine itself drawn side-on on transparent: a tank, an aircraft, a lorry, a gun.
- **Other technologies** are small composite pictograms: a figure's silhouette, the object, a coloured accent, and a gold numeral for the tier.

**ZIN today:** 279 round parchment medallions with sepia drawings, at 64x64.

**ZIN's answer:**
- **Frameless:** the thing itself on transparent, painted in ZIN's finish: a siege engine, a ship, a forge, a lens, a pick.
- **No numerals:** ZIN shows no text, so the tier is read from the tree, not from the icon.
- **Requests:** at 64 px, sheets of 20, so 279 icons is **14 requests**.

### Doctrine icons: frameless

**Base game** (64x64): frameless compositions:
- black silhouettes of troops, ships and aircraft;
- with orange and blue accents and movement arrows;
- under a soft shadow.

**ZIN today:** 64 dark round coins with a painted scene, and 6 tabs that are not round.

**ZIN's answer:**
- **Frameless:** silhouettes of Aoaz's own hosts, ships and beasts in the same restrained two-accent style.
- **Rule:** a doctrine reads as a manoeuvre, not as a picture.
- **The tabs** stay as they are.
- **Requests:** sheets of 16, so 64 icons is **4 requests**.

### Officer-corps spirits, military industrial organisations, operations, agency, special projects, scholar traits: frameless

The base game draws all of these frameless:
- officer-corps spirits are 45x45 bronze objects;
- military industrial organisation icons are 48x48 coloured equipment with a small symbol;
- special projects are 161x98 greyscale.

In ZIN they take the new frameless idea picture of the key they already use, resized. **0 requests** beyond the ideas.

### Traits, medals, state and dynamic modifiers, raids, balance of power: unchanged

The base game draws these frameless or as ribbon-and-medal objects, and ZIN's are generated pictograms already frameless (`reskin_manifest.json`, `pictogram`). Nothing in this plan changes them.

### Faction logos: unchanged

These are 27 generated heraldic shields, cut on the shield's own outline. They are neither round nor a uniform plate, and the base game's faction logos are emblems too.

### People emblems and the Sealed Work medallions: with their owning lanes

- **The 20 people emblems** are generated round medallions, used as focus and idea pictures. Under K156 they follow both of those families: a framed badge in the people's own material for the focus, and a frameless emblem for the idea. That is about **3 requests** with the peoples lane.
- **The 16 Sealed Work medallions** (`round matte`) are interface chrome and stay with the interface lane.

## Which of today's 689 round icons stay

| Family | Round today | Stay as they are | Redrawn |
| --- | --- | --- | --- |
| Focus | 175 | **175 stay as round pictures**, moved from the focus slots to the round slots (18 laws, about 48 decision categories) | the focus slots take a framed badge for each focus (K69), tree by tree |
| Decision | 171 | 0 | 171, frameless |
| Technology | 279 | 0 | 279, frameless |
| Doctrine | 64 | 0 | 64, frameless |
| **All** | **689** | **175 kept** (as round-family pictures) | **514 redrawn**, plus a framed badge for every focus (4,328 pictures), plus the 321 square idea pictures (175 cuts and 146 plates) redrawn frameless |

**Requests:**

| Family | Requests |
| --- | --- |
| Focus | about 361 (16 a sheet) to 465 (12 a sheet), the new-family test sheet included |
| Ideas | 22 |
| Decisions | 9 |
| Technology | 14 |
| Doctrines | 4 |
| Laws | 0 (2 if drawn anew) |
| Decision categories | 0 |
| People emblems | about 3, with their lane |
| **Total** | **about 410 to 515** |

Earlier counts were too low:
- The earlier plan's 64 assumed the ideas came free from the focus cells. Under K156 they cannot.
- This plan's first count (68 to 72) priced the focus family at the catalog's 175 icons, but K69 gives almost every focus its own picture.

**The round cuts move before the focus files change:**
- **Where they go:** the 175 round catalog cuts move to their own folder (`gfx/interface/zin/round/<key>.dds`), cut from the raw catalog sheets, which stay in `art/source/icons/`.
- **When:** the focus files in `gfx/interface/goals/zin/` are not replaced until the laws and the decision categories point at the new folder.

## The test sheet (step 3, on the lead's turn)

**One request:**
- **Six focus icons** in three different frame families, two each:
  - war: `fort_wall` and `sword_shield`;
  - court: `council_table` and `scroll_sealed`;
  - the old powers: `eye_watchful` and `olive_branch`.
- **Six idea pictures** frameless: `coin_chest`, `banner_league`, `envoy`, `levy_muster`, `handshake_oath` and `banner_plain`.

**Generation:**
- the sheet is drawn on a flat key colour, then cut with `chroma_key` and `defringe`;
- the cut icons are previewed at 100x88, 64 and 32 (focus) and 64 and 32 (idea), beside today's round and square versions;
- the sheet goes in the lead's notes folder.

Nothing is installed before the owner's word.

**Result (15 November):** drawn in one request, with no retry. The candidate is `docs/assets/zin_art_debt/source_png/k156_icon_test_sheet-v1.png`, made through the one-asset style pack `zin_k156_test`.
- **The look:**
  - the three frame families are plainly different and stand in deep bevelled metal;
  - the subjects break out of their frames;
  - the ideas stand free with no plate;
  - the colour varies by subject, and no text appears.
- **The cut:** the backend returned a transparent PNG, so the preview cut is the sheet's own alpha.
- **Findings for the bulk prompts:**
  - an unasked fleur-de-lis on the war shields, now banned by name;
  - the eye on the watchtower door is lost at 32 px.

## The new families: one test badge each (done, accepted)

**Result (15 November 2026):** two requests through the one-asset pack `zin_k159_families`. The sources are `docs/assets/zin_art_debt/source_png/k159_family_test_sheet-v1.png` and `-v2.png`.
- **v1 failed** two of the lead's gates. At 64 px the dead in the ice and the snowfield footprints were unclear, and five of the eight frames were rings.
- **The retry (v2)** asked for eight named outlines, badges wider than tall, and one big subject in each.
- **The lead accepted v2:** eight outlines nobody would confuse, each readable at 64 px, and one set of families with the six K156 badges. The v2 outlines are:
  - faith: a pointed arch with a hanging lamp and silver rays;
  - trade and sea: an oval of knotted rope with an anchor;
  - craft and land: a clipped iron plaque with hammer and tongs;
  - lore: an open book's pages fanned like wings behind silver wire;
  - the dark powers: a spiked broken-crown arch of iron and bone;
  - the far roads: an antler crest with a compass star;
  - war in the elves' living wood: a kite shield of branches;
  - craft in the dwarves' stone and gold: a squared stone gate.
- **The one fault:** v2's lore badge drew a gold harp on a blue field, which is the arms of a nation of our world. That subject is banned (below).

**The test as briefed:**

**One sheet of eight badges** (4 by 2 on 1536x1024, about 380 px a cell): one badge for each proposed family, plus two for the people's material. Each badge is a real focus of a tree near the front of the order, so a passed badge can stay a candidate for its own sheet.

| Badge | Family | Tree, branch, focus | What it tests |
| --- | --- | --- | --- |
| 1 | Faith | Aenor, the Temples of the Deliverer, `houses_of_the_first_light` | the lamp niche reads as faith and is apart from the old powers' mossy arch; no device of any real faith appears |
| 2 | Trade and sea | Aenor, the Great Lake Ports, `lake_fleet` | the rope-and-anchor ring |
| 3 | Craft and land | Coldor, Iron and Furs, `forges_of_fandanar` | the riveted ring with hammer and tongs |
| 4 | Lore | Gala, What Lerion Remembers, `songs_of_dardan` | the fanned pages carry no letters |
| 5 | The dark powers | Zol, the Dead of Zol, `the_dead_of_zol` | the thorned black iron and bone ring stays dark without becoming a skull emblem |
| 6 | The far roads | Coldor, Beyond the Last Steading, `beyond_the_last_steading` | the antler and cord ring with a compass star that is no nation's star |
| 7 | War in the elves' material | Magical Forest, the Wardens of the Woods, `wardens_of_woods` | the war form made of living branches and leaves |
| 8 | Craft and land in the dwarves' material | the Delving Holds, Hrennost, the Fire-Hold, `hrennost_the_fire_hold` | the craft form in carved stone and gold |

**Checks before the sheet goes to the lead:**
- each badge is checked at 100x88, 64 and 32 px beside a war, court and old-powers badge of the K156 test sheet;
- the families tell apart at 32 px;
- the subjects break out of their frames;
- no text and no real-world device appears;
- the finish is worn and hand-painted, as in the K156 findings.

The focus keys above are those of the tree files today.

## The bulk rules

The lead set these rules on 15 November 2026, on the accepted test sheet:
- **Bans:** every national or religious emblem of our world is banned by name in every sheet's prompt. The list:
  - a harp (on any field);
  - the fleur-de-lis;
  - the cross and its kin;
  - the crescent with a star;
  - the eagle displayed;
  - the lion rampant on a shield;
  - the shamrock;
  - the thistle;
  - the maple leaf;
  - the hexagram;
  - the hammer and sickle;
  - also the pentagram, the double-headed eagle, the rising sun with rays as a national flag, and any real flag.

  The list lives in `tools/content/data/focus_badges.json` and reaches every sheet's prompt through the style pack's avoid list.
- **Faith:** the faith frame must never read as a church gable. It takes the Twelve's or the Deliverer's own forms: a lamp niche, or a ring of twelve lamps.
- **Variety:** within one family the frames vary from badge to badge, as the base game's do, and never one plaque stamped twelve times. Each family in the data file therefore has several frame variants, and the cells of one sheet take them in turn.
- **Rounds:** at most a third of any family's outlines are round. The owner hated "everything in circles". Each family lists its round variants (`round`), and `focus_badges.test.mjs` holds the rule.
- **Subjects:** every subject is one big object, never a scene. Nothing may read to a stranger as a church, a courtroom (a gavel is on the edge: prefer a seal-press or a tally-stick) or a national emblem of our world. Each tree's subjects in `tools/content/data/focus_art_subjects.json` are read against this before its sheets are drawn.
- **Held cells:** a badge that fails the lead's gate ("a subject unclear at 64 px fails") goes in its sheet's `exclude` list in the cell map. It ships nothing and keeps its present icon. `plan` then puts it with the tree's other undrawn focuses on the next sheets.

**Progress:**
- **Aenor b01 to b08** were drawn and accepted on 15 November 2026: 83 badges ship and 13 are held. The 13 held subjects and the rest of Aenor's were rewritten to the subject rule.
- **Still to draw for Aenor:** 47 focuses on b09 to b12.
- **Sheet size:** twelve badges a sheet, 4 by 3.
- **Review:** each sheet goes to the lead at 100x88 and 64 px with a verdict on each badge. It is cut and installed only after the lead's word, and nothing goes under `art/source` before "synced".
- **Turns:** at most eight requests a turn, then the next lane.

**How a sheet is made:**
- `node tools/content/art/focus-badges-data.mjs` writes `tools/content/data/focus_badges.json`:
  - the families, with six frame variants for the common ones and four for lore, the dark powers and the far roads;
  - the peoples' materials and the bans;
  - each tree's branch families, from `focus_branch_families.json`.
- **Sub-branches:** the generator's `SUB` table adds the sub-branches read by hand before a tree is drawn. A focus takes the family of the nearest listed head up its first-prerequisite chain, so a deep branch that turns to another theme takes that theme's frames from there down. Aenor's were read on 15 November: for example, the wandering king (the far roads), the heir's host and the dragon banner (war), the tasters (court), and the genealogies (lore).
- **The eight peoples without a material** (chalgwyn, koldrok, kuthar, rokas, gektor, taxum, arcanists, nyelith): their trees are refused by the brief writer until each material is set from its lore.
- `node tools/content/modules/focus_art.mjs plan` plans the badge sheets of every tree. Each tree's cells follow its branches, and each cell carries its branch's family (the `frames` list of the sheet in `focus_art_cells.json`). The accepted round sheets stay until their badges are accepted.
- `node tools/content/modules/focus_art.mjs badge-briefs <tree> <out.json>` writes one brief per planned sheet: the families on the sheet with their colours and variants, the people's material, and the twelve subjects.
- The brief is sent through `hoi4.image_interface` (family `gui_texture`, canvas 1536x1024) with the style pack `zin_focus_badges`, which `node tools/content/modules/focus_art.mjs badge-pack` writes from the same data file.

## Sheet order: by how often the player sees them

The order puts the most-seen trees and the shared ideas first. The `order` field of the branch table lists every tree.

| Step | Sheets | Why here |
| --- | --- | --- |
| 1 | the new-family test sheet (1 request) | settles the six families before any bulk sheet uses them |
| 2 | Aenor's focus sheets (11 at 12 a sheet, 8 at 16) | the tree the player opens first |
| 3 | the shared ideas: the 175 catalog idea pictures, frameless (12 requests) | every tree without its own spirit pictures shows them, and the decision icons, officer-corps spirits and the rest follow them at no cost |
| 4 | the 153 general focus pictures (10 to 13 requests) | each stands in many trees |
| 5 | Aenor's own idea plates | they sit beside Aenor's focuses |
| 6 | the great realms in production order (`MAJOR_ORDER` of `modules/focus_art.mjs`): Lerendor, the Magical Forest, the Worshipdom, Mirolon, Goldoroth, Gala, Gunwaith, Noris, Coldor, Volgan, Stabilo, Zol; each tree's focus sheets, then its idea plates | the great realms are the playable powers |
| 7 | the shared trees by the number of realms that use them: the East Lands (20 realms), the Magical Lands (14), the Cold Lands (11), the Concord Dominions and the Dark Lands (10 each), and onward | one sheet serves many realms |
| 8 | the regional trees by the states of their realm, largest first | each serves one realm |

The remaining families (decisions, technology, doctrines, the people emblems) are queued after step 6. The lead can move them earlier, since each of them is small.

## Before the first bulk request

The lead decided both questions on 15 November 2026:
1. **The 26 accepted round sheets.** Aenor (12), Lerendor (11) and Oxur (3) already have per-focus pictures, accepted under K69 as ink-engraved round plates in a slate ring. Those are round frames, which K159's badges replace.
   - **Decided:** they are redrawn as badges in steps 2 and 6, from the same subjects (`focus_art_subjects.json`).
   - **The old plates** stay in `art/source/focus/` until their badges are accepted.
2. **12 or 16 a sheet.**
   - **Decided for the great trees:** 12 a sheet.
   - **For the shared and regional trees, a test:** the first of their sheets is drawn at 16. It is put beside a 12-sheet at 100x88, and the lead is told the result. If the frames lose their detail at 16, everything stays at 12 (about 465 requests); if they hold, the shared and regional trees take 16 (about 380 requests in all).

**The cut and the install** go through the existing route. Each sheet's status moves from `planned` to `accepted` in `focus_art_cells.json`, and `modules/focus_art.mjs` cuts it. Until now that module cut round only (method `medallion`). A badge sheet takes the method `badge`, which cuts along the painting's own outline with no drawn mask (`lib/badge_cut.mjs`):
1. **Chroma key.** The cut uses the sheet's own alpha when the backend returned one, clearing the matte residue under alpha 8. Otherwise it keys out the flat key colour, read from the sheet's border. A border that is not one flat colour is refused.
2. **Defringe.** Each edge pixel within 3 px of the ground is read as paint blended with the key, against the nearest solid paint. The key is taken back out, so no key colour stays on an edge.
3. **Pieces by grid cell.** Each connected piece goes to the cell of its centre, so a loose spark stays with its badge and a lance that reaches into the next cell stays with its own badge. Specks are dropped, and an empty cell is refused.
4. **Trim and fit.** Each cell's pieces are cropped to their own box, fitted into 96x84, and centred in the 100x88 frame (margin 2).

**Tests:**
- `badge_cut.test.mjs` covers each of these steps on synthetic sheets, on a key colour and on transparency.
- On the real K156 test sheet (transparent), the cut gave 12 of 12 badges, each one piece. They are clean at 100x88, 64 and 32 px on a dark and a light ground, with no halo, and the lance tips and crown spikes keep their own outline.

**Wiring:** `focus_art.mjs` dispatches by method and writes the badge ops into the manifest. The medallion sheets cut and record exactly as before.

## Turns

The image turn is shared by three lanes: portraits, flags, and this lane.
- **A turn** is at most eight requests.
- **Each request:** one at a time, on gpt-6-luna through `chatgpt_login`.
- **Stop at once** on any sign-in or rate warning, and free the turn.
- **Freeing the turn:** the free note (`IMAGE-TURN-free.md`) names the next lane in `IMAGE-TURN-next.md`'s queue.
- **After each turn:** this lane's sheets go to the lead's notes folder. Nothing is cut or installed before the lead's word on that sheet.
