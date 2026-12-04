# Realms and names audit: done

Report: `docs/plans/audit_20261121/realms_names.md` in the ZIN repository (read-only audit, nothing else changed).
Scripts and intermediate tables: `C:\Users\klimp\AppData\Local\Temp\claude\6d30a855a50fb574\1208b0d9-4a75-43c3-8907-74505c20f36a\scratchpad\audit_realms\`.

Findings other lanes may need:
- Map lane: `tools/politics/realm_seeds.mjs` `growRealmTerritory` scales targets to all free land and gives isolated realms their whole island (Vatolt, Ngiruwa, Nurolena 27 states for a target of 1); 9 of 15 dwarf and gnome realms touch the sea or the Great Lake.
- Map lane: `tools/content/modules/world_names.mjs` replaced every compass-split model sea name (Londolo, Crown Sea, Dulundur Sea, Sea of Gods...) with "Sea of <nearest town>"; 163 of 164 sea names have no owner ground.
- Lore lane: the chronicle still writes Isengard (89 lines), Gondolin (36), Asgard (19); the vault page `Middle Lands and Aenor.md` still says Asgard.
- Gameplay lane: Aenor sets 12 chartered dominions and 18 faction members, not the 22 that `docs/plans/aenor_fall/plan.md` names; the 59 fall realms have no tags or names.
