# Division symbols as composites (plan note, economy lane)

Status: plan only (the lead, 16 November 2026). No art is requested until the economy windows are right in a capture.

## What the base game has

The template symbol is `GFX_div_templ_<n>_large` and `GFX_div_templ_<n>_small` (`interface/subuniticons.gfx`): 202 sprites, which are 101 symbols in two sizes, indices 000 to 043 and 065 to 121 (044 to 064 do not exist). The large file is 76 x 42 (`gfx/interface/counters/division_templates_large/custom_template_<nnn>.dds`), the small one 30 x 12 (`division_templates_small`). A template takes its index from `template_counter`; none of ZIN's 1,847 history templates sets it, so the engine's default by position applies, and the symbol picker (`div_templ_custom_icon_view`, in Raise & Muster's template window and in the division designer) offers all 101 to the player, who keeps it.

The base strip is no set of arm families: it is a mixed run of emblems (stars, skulls, chess men, weapons, animals, helmets and hats, crowns, national badges, and HQ at 121). Each is mapped below by what its picture means to the nearest ZIN arm, so a player who picked "the skull" or "the eagle" finds the same kind of symbol at the same index.

## The parts and the grid

- **Arm glyphs** (one generated sheet, 17 cells): foot, bow, pike, horse, heavy horse, beast, flier, siege, wagon, the dead, the sea, levy, guard, mage, scout, garrison, engineer. One bold flat glyph each, in the overview icons' style (pale gold and bone, heavy outline).
- **Marks** (one generated sheet, 12 cells): plain (no mark), one chevron, two chevrons, three chevrons, star, crown, bar, pennon, skull, flame, wave, tower.
- **Composition** (code lays generated parts, as the signed frames of `lib/ui_pictograms.mjs` do): large 76 x 42, the arm glyph fitted into the left 52 x 42 and the mark into an 18 x 18 square at the top right; small 30 x 12, the glyph into the left 18 x 12 and the mark into a 10 x 10 square at the right. The signed frame's sign size (`SIGN_PX`, 10) becomes a per-entry size for the large file.
- **Order:** within an arm the marks follow in index order (plain first); HQ (121) keeps its meaning as the guard with the crown. 17 x 12 gives 204 possible symbols; the base game's 101 indices use 101 of them, every one distinct. No arm needs more than its twelve marks.

## Arms by count

| Arm | Symbols | Indices |
| --- | --- | --- |
| foot | 11 | 003, 013, 038, 066, 077, 084, 099, 109, 110, 118, 119 |
| bow | 4 | 024, 030, 095, 102 |
| pike | 3 | 070, 071, 103 |
| horse | 2 | 005, 100 |
| heavy horse | 2 | 016, 065 |
| beast | 11 | 019, 022, 027, 035, 036, 073, 074, 091, 093, 094, 108 |
| flier | 7 | 020, 026, 037, 082, 096, 107, 114 |
| siege | 4 | 028, 029, 031, 032 |
| wagon | 1 | 023 |
| the dead | 4 | 001, 002, 033, 101 |
| the sea | 3 | 034, 040, 106 |
| levy | 9 | 000, 007, 011, 017, 018, 069, 081, 116, 120 |
| guard | 12 | 021, 039, 068, 075, 076, 078, 080, 088, 097, 104, 112, 121 |
| mage | 9 | 004, 009, 015, 042, 083, 087, 089, 105, 111 |
| scout | 8 | 008, 025, 041, 043, 086, 092, 098, 113 |
| garrison | 7 | 006, 067, 072, 079, 090, 115, 117 |
| engineer | 4 | 010, 012, 014, 085 |

## The mapping, index by index

| Index | Base picture | ZIN arm | Mark |
| --- | --- | --- | --- |
| 000 | star | levy | plain |
| 001 | skull | the dead | plain |
| 002 | winged skull | the dead | one chevron |
| 003 | crossed rifles | foot | plain |
| 004 | lightning | mage | plain |
| 005 | chess knight | horse | plain |
| 006 | chess rook | garrison | plain |
| 007 | chess pawn | levy | one chevron |
| 008 | four arrows | scout | plain |
| 009 | four-point star | mage | one chevron |
| 010 | anchor-cross sign | engineer | plain |
| 011 | dice | levy | two chevrons |
| 012 | crossed shovels | engineer | one chevron |
| 013 | fist | foot | one chevron |
| 014 | crowbar | engineer | two chevrons |
| 015 | rainbow | mage | two chevrons |
| 016 | unicorn | heavy horse | plain |
| 017 | card spade | levy | three chevrons |
| 018 | clover | levy | star |
| 019 | paw | beast | plain |
| 020 | eagle, wings level | flier | plain |
| 021 | sword | guard | plain |
| 022 | cat face | beast | one chevron |
| 023 | wheel | wagon | plain |
| 024 | arrow | bow | plain |
| 025 | small bird | scout | one chevron |
| 026 | eagle head | flier | one chevron |
| 027 | wolf head | beast | two chevrons |
| 028 | shot | siege | plain |
| 029 | blast | siege | one chevron |
| 030 | crosshair | bow | one chevron |
| 031 | skull on a tank | siege | two chevrons |
| 032 | lightning on a tank | siege | three chevrons |
| 033 | skull in a helmet | the dead | two chevrons |
| 034 | shark | the sea | plain |
| 035 | horned face | beast | three chevrons |
| 036 | cat devil | beast | star |
| 037 | winged sword | flier | two chevrons |
| 038 | crossed swords | foot | two chevrons |
| 039 | laurel | guard | one chevron |
| 040 | palm island | the sea | one chevron |
| 041 | bird | scout | two chevrons |
| 042 | letter M | mage | three chevrons |
| 043 | arrow down | scout | three chevrons |
| 065 | plumed helmet | heavy horse | one chevron |
| 066 | brimmed hat | foot | three chevrons |
| 067 | stone head | garrison | one chevron |
| 068 | beret | guard | two chevrons |
| 069 | hammer and sickle | levy | crown |
| 070 | spear | pike | plain |
| 071 | crossed hatchets | pike | one chevron |
| 072 | fur cap | garrison | two chevrons |
| 073 | stag | beast | crown |
| 074 | moose | beast | bar |
| 075 | cross in a ring | guard | three chevrons |
| 076 | wide crown | guard | star |
| 077 | crossed axes | foot | star |
| 078 | crown | guard | bar |
| 079 | round shield | garrison | three chevrons |
| 080 | harp badge | guard | pennon |
| 081 | badge | levy | bar |
| 082 | eagle, wings spread | flier | three chevrons |
| 083 | six-point star | mage | star |
| 084 | spiked helmet | foot | crown |
| 085 | key | engineer | three chevrons |
| 086 | profile head | scout | star |
| 087 | rising sun | mage | crown |
| 088 | lily badge | guard | skull |
| 089 | sigma | mage | bar |
| 090 | shield with a cross | garrison | star |
| 091 | rampant beast | beast | pennon |
| 092 | feather | scout | crown |
| 093 | boar | beast | skull |
| 094 | lion head | beast | flame |
| 095 | rifle | bow | two chevrons |
| 096 | double eagle | flier | star |
| 097 | cross | guard | flame |
| 098 | slouch hat | scout | bar |
| 099 | pith helmet | foot | bar |
| 100 | wide hat | horse | one chevron |
| 101 | skull and bones | the dead | three chevrons |
| 102 | ringed crosshair | bow | three chevrons |
| 103 | crossed staves | pike | two chevrons |
| 104 | wreathed emblem | guard | wave |
| 105 | crescent and star | mage | pennon |
| 106 | trident | the sea | two chevrons |
| 107 | winged figure | flier | crown |
| 108 | elephant | beast | wave |
| 109 | round helmet | foot | pennon |
| 110 | crested helmet | foot | skull |
| 111 | chrysanthemum | mage | skull |
| 112 | star in a wreath | guard | tower |
| 113 | eye under an arch | scout | pennon |
| 114 | dragon | flier | bar |
| 115 | V badge | garrison | crown |
| 116 | rebel badge | levy | pennon |
| 117 | wreathed seal | garrison | bar |
| 118 | peaked cap | foot | flame |
| 119 | steel helmet | foot | wave |
| 120 | flower star | levy | skull |
| 121 | HQ letters | guard | crown |

## Open

- The engine's default index for a template made in play is unverified without a run; the composites cover every index, so the default does not matter for the art.
- The 18 px mark at the large size and the 10 px mark at the small size are to be judged at 1x on Raise & Muster's rows and on the map counter before the cut.
