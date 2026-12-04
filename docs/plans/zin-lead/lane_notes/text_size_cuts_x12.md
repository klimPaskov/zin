# Text size x1.2: labels wider than their boxes (worker 8, 21 Nov 2026)

Static sweep: the layout lint's text rule (L7) over the 61 generated engine .gui files of the applied tree, each face measured from the font file it really draws (interface/zz_zin_textcolors.gfx fontfiles), at 1.0 (applied gfx/fonts) and at x1.2 (art/source/fonts/zin). Engine-filled values and lists are not covered; ZIN's own panels were checked by render. The two Craft filter labels are already fixed in source (b1ca38e0a), not yet applied.

Format: file | parent/element :: string [needed px > box px, face]. 32 at x1.2; the 11 marked * were already cut at 1.0.

* interface/airselectionview.gui | bottom_window/divisions_count :: "These hosts belong to no army. Right-Click an army, or start a new one, to give them a place." [530 > 370, hoi_16mbs]
interface/countrydecisionview.gui | minor_event_checkbox_window/minor_events_popup_text :: "Small Tidings" [93 > 92, hoi_18mbs]
interface/countrydiplomacyview.gui | lend_lease_equipment_window/no_equipment :: "No gear to send in this category" [210 > 200, hoi_18mbs]
interface/countrydiplomacyview.gui | incoming_lend_lease_equipment_window/no_equipment :: "No gear to send in this category" [210 > 200, hoi_18mbs]
interface/countryintelledger.gui | industry_factory_container/econ_ledger_works_civil_name :: "Workshops" [78 > 70, hoi_18mbs]
interface/countryintelledger.gui | industry_factory_container/econ_ledger_works_mil_name :: "Armouries" [73 > 70, hoi_18mbs]
interface/countryintelledger.gui | industry_factory_container/econ_ledger_works_naval_name :: "Shipwrights" [85 > 70, hoi_18mbs]
* interface/countryintelligenceagencyview.gui | spymaster/spymaster_button_name :: "Seek the Post of Master of Whispers" [238 > 160, hoi_18mbs]
* interface/countryintelligenceagencyview.gui | operatives_before_agency/progressbar_days :: "Agents cannot be hired until the Court is founded." [332 > 240, hoi_18mbs]
* interface/countryintelligenceagencyview.gui | agency_crypto/crypto_not_active :: "Seals and Codes are out of reach until you have founded the Reading Room among the branches of the Court." [719 > 440, hoi_18mbs]
* interface/countryintelligenceagencyview.gui | add_new_container/add_new_text :: "Click on the map to add a realm whose seals you will read." [334 > 196, hoi_18b]
* interface/countryintelligenceagencyview.gui | upgrade_button/opportunities :: "Branches of the Court" [146 > 94, hoi_18mbs]
interface/countrylogisticsview.gui | headers/econ_carriage_needed_head :: "Needed" [44 > 38, hoi_16mbs]
interface/countrylogisticsview.gui | headers/econ_carriage_balance_head :: "Balance" [47 > 46, hoi_16mbs]
interface/countrylogisticsview.gui | headers/econ_carriage_stock_head :: "In arsenal" [59 > 46, hoi_16mbs]
interface/countrylogisticsview.gui | nuke/nuke_label :: "Great Rituals" [78 > 74, hoi_16mbs]
interface/countryproductionlineview.gui | production_lines/econ_craft_lines_empty :: "No work lines yet. Choose Arms, Mounts, Wings, Ships or Repairs above to set one up." [496 > 476, hoi_16mbs]
interface/countryproductionlineview.gui | production_win_top/econ_craft_filter_capital_ships_label :: "Great warships" [90 > 78, hoi_16mbs]
interface/countryproductionlineview.gui | production_win_top/econ_craft_filter_resources_label :: "Short of stores" [86 > 78, hoi_16mbs]
interface/countrytradeview.gui | countrytradeview/civ_factories :: "Guild Workshops" [118 > 100, hoi_18mbs]
interface/countrytradeview.gui | countrytradeview/econ_trade_folk_wares :: "Folk Wares" [76 > 64, hoi_18mbs]
interface/countrytradeview.gui | countrytradeview/econ_trade_hired :: "Hired Workshops" [121 > 100, hoi_18mbs]
interface/countrytradeview.gui | countrytradeview/auto_import_label :: "Trade Steward" [100 > 96, hoi_18mbs]
* interface/factions/countryfactionview.gui | opacity_window/explain_text :: "Call up garrison levies, name Theatre Commanders, raise league theatres and set up doctrine sharing." [844 > 400, hoi_24header]
interface/factions/countryfactionview.gui | tabs/zin_league_tab_intrigue :: "Intrigue" [56 > 52, hoi_18mbs]
* interface/factions/countryfactionview.gui | sliderwindow/current_amount :: "Ask the League for Garrisons" [193 > 50, hoi_18mbs]
interface/factions/countryfactionview.gui | intelligence_advisor_slot/operative_skill :: "No Intrigue counsellor appointed" [224 > 200, hoi_18mbs]
interface/factions/countryfactionview.gui | intelligence_advisor_slot_spymaster/operative_title :: "No Intrigue counsellor appointed" [224 > 200, hoi_20bs]
interface/frontendgamesetupview.gui | info/ideology_label :: "Alignment" [70 > 67, hoi_18mbs]
* interface/peaceconferencewindow.gui | available_actions/instructions :: "Choose a victor to see the council through their eyes" [343 > 260, hoi_18mbs]
* interface/settings.gui | menu_settings_GAME/home_wiki_title :: "Open the offline Chronicle of Aoaz first" [259 > 138, hoi_18mbs]
* interface/unitview.gui | bottom_window/divisions_count :: "These hosts belong to no army. Right-Click an army, or start a new one, to give them a place." [530 > 370, hoi_16mbs]
## already at 1.0