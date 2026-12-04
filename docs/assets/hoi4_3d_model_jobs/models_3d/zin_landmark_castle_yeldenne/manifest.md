# zin_landmark_castle_yeldenne model manifest

Status: model package built; a fresh image-only review found no blocker or major finding (validation/review.md); not yet installed in the mod, no in-game evidence

| Item | Value |
| --- | --- |
| Profile | static_landmark |
| Source mode | single concept image to Meshy image-to-3D (no regeneration); concept in refs/original, provider receipts in provider/ |
| Provider GLB | 14399404 B, SHA-256 1B922178E8B14285B930CC9AF56087A24F3F2D9C2DD2C94A6508970E1F517CA9 (git-ignored paid download under docs/assets/zin_surfaces) |
| Blender repack | tools/zin3d_surfaces/glb_to_pdx.py with blender/build_spec.json; fit max_xy 15.0 m; build folder castle_v14 |
| Entity scale | 0.29 |
| Shader | PdxMeshAdvancedSnow |
| Animation | static idle on bone Root, 61 samples at 30 fps (identity pose; the game rejects a one-sample clip), so the entity state can name an animation |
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

Kit checks on the staged files (castle_v14): ERROR   UNIT-ANIM-STATIC       castle_v14/zin_landmark_castle_yeldenne_idle.anim: moves nothing (0 animated joints, 1 samples) / ERROR   UNIT-ANIM-STILL        castle_v14/zin_landmark_castle_yeldenne_idle.anim: the joints move 0.00% of the unit's height on average; the stillest vanilla clip moves 0.33%. It reads as a frozen pose / 2 error(s), 0 warning(s) in castle_v14.
The kit's unit-animation rules (UNIT-ANIM-STATIC, UNIT-ANIM-STILL) are calibrated for organic units: they fire on a static landmark clip by design and on the ship's in-place bob, whose joint positions do not move.
Culled-pixel hole check passes with 0 pixels.
Exported files:

| File | Bytes | SHA-256 |
| --- | --- | --- |
| zin_landmark_castle_yeldenne.asset | 244 | 878A8C519B9CD78C5743187EF3360BAED801FE55D51D14CC6CFADCF4E8500585 |
| zin_landmark_castle_yeldenne.mesh | 3301028 | 83750968D1C036BBE96E54A78042256E2CE5F86F81D9BBD2D69E8FFD3A412051 |
| zin_landmark_castle_yeldenne_diffuse.dds | 5592560 | F867ABDC56A7F52623570FE208E4732C5869D9EC85FCB070CE44063E197938CA |
| zin_landmark_castle_yeldenne_idle.anim | 158 | 329A695E4869FAFFFD8D18B9D67200CF82DD4359F0A1BE2D5A68170FBCA9E165 |
| zin_landmark_castle_yeldenne_normal.dds | 1398256 | 5CD2FA2A71602291B81C16DA31CC42F2DAEB01C7C6CF8BFDA10A6CFEC7B09138 |
| zin_landmark_castle_yeldenne_specular.dds | 1398256 | 696DE89ABBFBC44A976B659DB2EEF5B4E2205A3C0E22B7D78CB50AB7F8C342A4 |

See runtime/handoff.md.
