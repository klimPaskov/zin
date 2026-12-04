# Engine-bound figure boxes of lane C's screens (23 November 2026)

For owner answer 194 (values coloured so they stand apart from prose). ui-a's rule (`valueTone` beside `text_color_code` in a box's override: `neutral`, `safe`, `warning` or `crisis`, with `"ground": "vellum"` on vellum; to land) will mark these in one pass. Each row is a text box of the generated window with no text of its own or a number or placeholder for text, read from the generated `.gui` of the current source (`name`, face, current `text_color_code`, its placeholder text). `-` means no colour code, so the box draws the face's plain colour.

**Done (23 November, ui-a's `valueTone`, commit 38c5b5bda):** every box of these four windows below that is a count, capacity or rate carries `valueTone: neutral` in the window data (`economy_windows.json` `layout`; `ui_empty_states.test.mjs` holds it), and the country selection's five Information values take the code in `ui_frontend.mjs`. The Options rows' seven values (`mode_value`, `resolution_value`, `refreshrate_value`, `multisample_value`, `tex_quality_value`, `ui_scaling_value`, `autosave_value`) take it in `ui_dialogs.mjs` `settingsWindow`. Still plain: the name and description boxes below (words, not figures).

Proposed tones: every count, capacity and rate is `neutral`; a balance that the engine already colours with its own code keeps it. The boxes of lists (rows of equipment, trade lines, deployments) are the same names repeated per entry type.

Not in this inventory because their windows come from other generators: the Options rows' values (`modules/ui_dialogs.mjs`), the country selection's Information pairs `leader`, `ideology`, `government`, `elections` and `party` (`modules/ui_frontend.mjs`, `INFO`), and Study (done by hand in 4690cee18: `limited_research_bonus_value` and `research_speed_value`, neutral in the ink face on vellum).

### interface/countryconstructionsview.gui (21)
available_factories_value	hoi_18mbs	-	"20/37"
traded_factories_value	hoi_16mbs	-	"99"
local_factories_value	hoi_16mbs	-	"99"
cic_bank_value	hoi_18mbs	-	"0"
construction_speed_value	hoi_18mbs	-	"99"
factories_used_txt	hoi_18b	-	"42"
repair_order_number	hoi_16mbs	-	"99"
repair_order_number	hoi_16mbs	-	"99"
repair_order_name	hoi_18mbs	-	(no text line)
location	hoi_18mbs	-	""
queued	hoi_18b	-	"-"
factories	hoi_18b	-	"-"
repair_order_number	hoi_16mbs	-	"99"
location	hoi_18mbs	-	""
queued	hoi_18b	-	"-"
factories	hoi_18b	-	"-"
repair_order_number	hoi_16mbs	-	"99"
factories	hoi_18b	-	"-"
factories	hoi_18b	-	"-"
factories	hoi_18b	-	"-"
factories	hoi_18b	-	"-"

### interface/countrylogisticsview.gui (31)
nuke_count	hoi_16mbs	-	(no text line)
max_value	hoi_18mbs	-	"0.0"
avg_value	hoi_18mbs	-	"0.0"
min_value	hoi_18mbs	-	"0.0"
min_x_value	hoi_18mbs	-	"0"
max_x_value	hoi_18mbs	-	"30"
max_value	hoi_18mbs	-	"0.0"
min_value	hoi_18mbs	-	"0.0"
min_x_value	hoi_18mbs	-	"0"
max_x_value	hoi_18mbs	-	"30"
equipment_type	hoi_18mbs	-	""
needs	hoi_18mbs	-	""
produced	hoi_18mbs	-	""
balance	hoi_18mbs	-	""
in_stock	hoi_18mbs	-	""
equipment_type	hoi_18mbs	-	""
needs	hoi_18mbs	-	""
produced	hoi_18mbs	-	""
balance	hoi_18mbs	-	""
in_stock	hoi_18mbs	-	""
equipment_type	hoi_18mbs	-	""
in_stock	hoi_18mbs	-	""
needs	hoi_18mbs	-	""
produced	hoi_18mbs	-	""
balance	hoi_18mbs	-	""
value	hoi_16mbs	-	"15"
name	hoi_18mbs	-	""
equipment_variant	hoi_16mbs	-	""
in_stock	hoi_16mbs	-	""
weekly_production	hoi_16mbs	-	""
request	hoi_16mbs	-	""

### interface/countrytradeview.gui (26)
factories_total	hoi_18mbs	-	(no text line)
factories_consumer	hoi_18mbs	-	(no text line)
factories_trade	hoi_18mbs	-	(no text line)
factories_available	hoi_18mbs	-	(no text line)
auto_import_budget_txt	hoi_18mbs	-	"0"
trade	hoi_18mbs	-	""
convoys_description	hoi_18mbs	-	""
factories_description	hoi_18mbs	-	""
min_amount	hoi_18mbs	-	"0"
max_amount	hoi_18mbs	-	""
balance	hoi_20bs	-	(no text line)
produced	hoi_18mbs	-	(no text line)
imported	hoi_18mbs	-	(no text line)
exported	hoi_18mbs	-	(no text line)
special_project	hoi_18mbs	-	(no text line)
production_line	hoi_18mbs	-	(no text line)
needed	hoi_18mbs	-	(no text line)
neededType	hoi_18mbs	-	(no text line)
name	hoi_16mbs	-	""
country	hoi_18mbs	-	""
exported	hoi_18mbs	-	""
available_export	hoi_18mbs	-	""
convoys	hoi_18mbs	-	""
auto_import_priority_number	hoi_16mbs	-	"99"
auto_import_priority_name	hoi_16mbs	-	(no text line)
auto_import_priority_shortage	hoi_18b	-	"0"

### interface/countrydeploymentview.gui (10)
special_forces_cap	hoi_18mbs	-	""
name	hoi_18mbs	-	""
name	hoi_18mbs	-	(no text line)
template_cap	hoi_18mbs	-	"10/10"
name	hoi_18mbs	-	""
name	hoi_18mbs	-	""
lines_count	hoi_18mbs	-	"1"
series_number	hoi_18mbs	-	"1"
name	hoi_16mbs	-	(no text line)
add_limit	hoi_18b	-	"4"

### interface/countrytechnologyview.gui (5)
limited_research_bonus_value	zin_ink_24header	Y	"999"
research_speed_value	zin_ink_24header	Y	"999"
title	zin_ink_22tech	b	(no text line)
year	zin_ink_18mbs	b	(no text line)
eta	zin_ink_18mbs	b	(no text line)
