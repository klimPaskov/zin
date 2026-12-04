# Map terrain audit: hand-over note

Report: docs/plans/audit_20261121/map_terrain.md, pictures in docs/plans/audit_20261121/map_pictures/ (20 JPEGs).
Scripts and cached arrays: C:\Users\klimp\AppData\Local\Temp\claude\6d30a855a50fb574\1208b0d9-4a75-43c3-8907-74505c20f36a\scratchpad\audit_map\ (run with python from that folder; load.py then derive.py rebuild the caches).
Findings other audits may need: the climate is an Earth-like equator (cold far south); Umbravel's region is labelled "Dead Lands" in roster.json regions; 8 sea strategic regions have no name ("Region 747" etc.); assumptions.md still states 305 countries and 1,332 states (now 294 landed realms, 2,620 states).

Owner's word to this chat, 21 November (section 8a of the report, picture 20):
- Remove the Middle Lands' north-west coastal ridges and the ridges round the west-coast bay.
- The big range west of Kingson is the Great Wall of Aenor; it moves east so Kingson sits on a high plateau between it and its own thinner outer ridge (kept as now).
- In his words: "Kingson is not part of the middle lands, it is part of the magical lands. But kingson still is in the oath." The roster has Kingson in middle_lands as an Aenor subject, and the region border on the outer ridge.
