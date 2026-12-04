# The Mantle of Aen: the display (hand-over to the UI lane, 27 November 2026)

The lead gave this display to the UI lane (ui-d). Aenor's tree rework is approved under answer 286; its design is in `docs/plans/aenor_rework/plan.md`, section 5.2. The focus lane builds the mechanic behind the display: the decisions, the variables and the flags below. The UI lane builds the display in its own files, under `hoi4-scripted-gui`: a concept picture of the whole display over the decisions screen first, then MCP renders throughout, generated art only (no code art), and a static fallback. This note is the interface between the two lanes. If the display needs a value that is not here, ask the focus lane; do not compute game state in the GUI.

## What the display is for

The Second Mantling remakes Aenor crown by crown, each crown won by its own law (plan, section 5.2). The player has to see, at a glance:

- the seven crowns around Parim;
- each crown's mark and its law;
- where each crown stands now (folded, crowned, free, sworn to the Lamp, sworn to the Heir, a claimant, Mantled);
- how far its Mantle-right has come toward 100, when it can be taken under the Mantle.

The decisions themselves stay in the decision category; the display is attached to it and only reads.

## Where it sits

- **Decision category:** `zin_aenor_cat_mantle` (*The Mantle of Aen*), opened by the focus `zin_aenor_the_mantle_of_aen`.
- **Attachment:** attached to the category (`hoi4-decisions-missions`, the presentation hierarchy). The category's own picture is not used beside the display.
- **Shown to:** the Mantle's holder only. The holder is the country with `has_country_flag = zin_mantle_holder`, while `has_global_flag = zin_mantle_open` holds.

## The seven crowns (fixed order, index n = 1 to 7)

| n | Crown | Law (display text) | Seat | Mark (world bible, for the art) |
| --- | --- | --- | --- | --- |
| 1 | Leimon | the Shares | Tavunel | a loaf cut in shares |
| 2 | Arcedor | the Shield | Rodenel | a crown hung on a spear |
| 3 | Merandor | the Ship | Calaron | a white cord knot |
| 4 | Eronola | the Stone Oath | Belmora | an open hand, palm down |
| 5 | Avenora | the Bride | Merezon | a split gold ring |
| 6 | Torenor | the Pass | Tellaron | a stopped war-horn |
| 7 | Aenoro | the Tide-Moot | Suvaira | the isle's roundels |

Arrangement: Parim in the middle, the six crowns around it, Aenoro set apart toward the lake isle.

## The values it reads

All values are global variables, written by the focus lane's helper `zin_mantle_refresh` whenever a value can change. That covers every Mantle decision, every crack, the release or annexation of a crown, and a 30-day tick on the holder. The display never reads a crown's own country scope, because a folded crown does not exist as a country.

| Variable | Range | Meaning |
| --- | --- | --- |
| `global.zin_mantle_right_<n>` | 0 to 100 | the crown's Mantle-right; at 100 it can be taken under the Mantle |
| `global.zin_mantle_standing_<n>` | 0 to 6 | 0 folded inside Aenor; 1 crowned subject of the holder; 2 free; 3 sworn to the Lamp; 4 sworn to the Heir; 5 claimant; 6 Mantled |
| `global.zin_mantle_count` | 0 to 7 | crowns Mantled so far |
| `global.zin_mantle_needed` | 3 to 4 | crowns needed for *Proclaim the Second Mantling* (4; 3 after *The Old Rights Kept*, *Aenor Remade* or *A Crown of Its Own*) |

Flags:

- `zin_mantle_open` (global): the Mantle is open.
- `zin_mantle_holder` (country): the holder.
- `zin_mantle_proclaimed` (global): the Second Mantling has been proclaimed; the display can show its finished state.

## Text keys (written by the focus lane)

- Crown name `zin_mantle_crown_<n>`, law `zin_mantle_law_<n>`, seat `zin_mantle_seat_<n>`.
- Standing names `zin_mantle_standing_name_<k>` (k = 0 to 6).
- The display's title `zin_mantle_display_title` (*The Mantle of Aen*) and its count line `zin_mantle_display_count` (*[count] of [needed] crowns under the Mantle*).

The UI lane writes only its own control and tooltip keys, prefixed `zin_mantle_ui_`.

## Art the UI lane needs (generated; each one per request)

- Seven crown cartouches with each crown's mark.
- The Parim centrepiece.
- A frame per standing (seven forms, not one recoloured frame).
- A Mantle-right bar that fills.

Keep the styles of the existing court panels (`ui_court.mjs`) and the kit (`docs/plans/interface_r3/kit.md`).
