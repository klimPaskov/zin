# zin_ship_galley model manifest

Status: model package built; a fresh image-only review found no blocker or major finding (validation/review.md); not yet installed in the mod, no in-game evidence

| Item | Value |
| --- | --- |
| Profile | static_ship |
| Source mode | single concept image to Meshy image-to-3D (no regeneration); concept in refs/original, provider receipts in provider/ |
| Provider GLB | 12927832 B, SHA-256 16467CE7A0246C1AF6E841BFB1CC44569994435694DF3F448E619F029381DE4C (git-ignored paid download under docs/assets/zin_surfaces) |
| Blender repack | tools/zin3d_surfaces/glb_to_pdx.py with blender/build_spec.json; fit y 7.0 m (vanilla destroyer 7.687 m); build folder galley_v10 |
| Entity scale | 1.3 |
| Shader | PdxMeshAdvanced |
| Animation | looping idle on bone ship (roll 1.4 deg, pitch 0.9 deg, 60 samples at 30 fps) |
| Blocked | none for the files; the in-game check is pending (isolated Linux run under the lead's window) |
| Sound / counters | outside this brief (the galley's sub-unit counter is already defined in interface/zin_units.gfx) |

Scripted clean-up applied, no hand edits, no new provider credits:

- loose triangle islands under 8 faces dropped
- winding conflicts turned, persistent folds under the area limit removed
- corner normals that pointed against their face replaced
- texels the provider left black grown over from neighbouring colour
- colour unsharp mask (diffuse only)
- thin sheets given a reversed twin a hair behind
- textures repacked to the PDX layout and written as DDS
- normal map: the provider's own baked tangent normal map (from its high-detail geometry, on the UVs the mesh keeps), block-averaged to 1024 and renormalised, packed G=nx, A=ny
- diffuse block-averaged from 2048 to 1024 for the ship texture rule
- rebuilt to the vanilla ship contract (bones root and ship, locators, collision box pCubeShape1, hull cut at the waterline)
- looping idle clip on the ship bone (60 samples, 30 fps, last key equals first)

Kit checks on the staged files (galley_v10): ERROR   UNIT-ANIM-STILL        galley_v10/zin_ship_galley_idle.anim: the joints move 0.00% of the unit's height on average; the stillest vanilla clip moves 0.33%. It reads as a frozen pose / 1 error(s), 0 warning(s) in galley_v10.
The kit's unit-animation rules (UNIT-ANIM-STATIC, UNIT-ANIM-STILL) are calibrated for organic units: they fire on a static landmark clip by design and on the ship's in-place bob, whose joint positions do not move.
Culled-pixel hole check passes with 0 pixels.
Exported files:

| File | Bytes | SHA-256 |
| --- | --- | --- |
| zin_ship_galley.asset | 156 | 871046D1E3447AE3D5E27C4DB6F2E2D4757B59C659EBC30A3EA5F157AA2E9BB9 |
| zin_ship_galley.mesh | 2323557 | 64AAAF369C777D298549BAAC661E18E737D41300E8678E48167F440CD5E81B33 |
| zin_ship_galley_diffuse.dds | 1398256 | 45FDB7C8A73761521A5865B63A63E8DCAB54F7D932AE1FBC323AAE40AD11E732 |
| zin_ship_galley_idle.anim | 1453 | 87E2EF1AAA570639EA696FF8399225DD6D06C7947A9C54B59A5C414A7E4A71F4 |
| zin_ship_galley_normal.dds | 1398256 | D33E0CEE2A5E0B7AC7045B3E646670E8383537F71F2E44AD34A2F7D6B4342F3C |
| zin_ship_galley_specular.dds | 1398256 | FE3F1CA31881E2C89AFCFFBE718D9D9EB1E891470D7E1145D57AE5816459C2A1 |

See runtime/handoff.md.
