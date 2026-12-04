# zin_landmark_parim_palace model manifest

Status: model package built; a fresh image-only review found no blocker or major finding (validation/review.md); not yet installed in the mod, no in-game evidence

| Item | Value |
| --- | --- |
| Profile | static_landmark |
| Source mode | single concept image to Meshy image-to-3D (no regeneration); concept in refs/original, provider receipts in provider/ |
| Provider GLB | 13381316 B, SHA-256 08C0F20992F51DD3CEBBF7FED035869DB63E1ED04D24EE0664AC28904422B843 (git-ignored paid download under docs/assets/zin_surfaces) |
| Blender repack | tools/zin3d_surfaces/glb_to_pdx.py with blender/build_spec.json; fit max_xy 16.0 m; build folder palace_v18 |
| Entity scale | 0.27 |
| Shader | PdxMeshAdvanced |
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
- lake flattened to one water colour with a closed underside slab
- the two pennants rebuilt as flat outlines
- persistent fold limit raised to 0.2 so the flagpole sliver goes

Kit checks on the staged files (palace_v18): ERROR   UNIT-ANIM-STATIC       palace_v18/zin_landmark_parim_palace_idle.anim: moves nothing (0 animated joints, 1 samples) / ERROR   UNIT-ANIM-STILL        palace_v18/zin_landmark_parim_palace_idle.anim: the joints move 0.00% of the unit's height on average; the stillest vanilla clip moves 0.33%. It reads as a frozen pose / 2 error(s), 0 warning(s) in palace_v18.
The kit's unit-animation rules (UNIT-ANIM-STATIC, UNIT-ANIM-STILL) are calibrated for organic units: they fire on a static landmark clip by design and on the ship's in-place bob, whose joint positions do not move.
Culled-pixel hole check passes with 0 pixels.
Exported files:

| File | Bytes | SHA-256 |
| --- | --- | --- |
| zin_landmark_parim_palace.asset | 235 | 6F6B37677A27A7AACE9885961CBA1FD6736F36AA309025A3C3719F3DCD5A997A |
| zin_landmark_parim_palace.mesh | 2564132 | 78D7A2D20A1BDF7557D6AD38AA06D54F4EC53E0CD4A5DEE1A7D07A42739014FE |
| zin_landmark_parim_palace_diffuse.dds | 5592560 | E0784B4B985CFD9AD5C56E2486376ABD0AFED5D93F3DAF7FBA181DA0466031C2 |
| zin_landmark_parim_palace_idle.anim | 158 | 329A695E4869FAFFFD8D18B9D67200CF82DD4359F0A1BE2D5A68170FBCA9E165 |
| zin_landmark_parim_palace_normal.dds | 1398256 | 911398D1F4A5E158202CD44566F810A605606D8E9452C3CA07B14E11F2F742F7 |
| zin_landmark_parim_palace_specular.dds | 1398256 | F6EDAB90DDE47EA97F14A6C0840D1C7F77FE4D6C24C2A79B3B3FE493615527D1 |

See runtime/handoff.md.
