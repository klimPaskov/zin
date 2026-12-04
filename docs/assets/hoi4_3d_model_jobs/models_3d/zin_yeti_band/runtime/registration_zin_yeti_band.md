# Registration for zin_yeti_band_entity

Paste or generate these blocks. The sub-unit's `sprite` must be the entity name without `_entity`.

## `.gfx` (for example `gfx/entities/<mod>_units.gfx`, inside `objectTypes = { }`)

```
	pdxmesh = {
		name = "zin_yeti_band_mesh"
		file = "gfx/models/units/zin/zin_yeti_band/zin_yeti_band.mesh"
		meshsettings = {
			name = "output_unwrapped.002"
			index = 0
			texture_diffuse = "zin_yeti_band_diffuse.dds"
			texture_normal = "zin_yeti_band_normal.dds"
			texture_specular = "zin_yeti_band_specular.dds"
			shader = "PdxMeshAdvanced"
		}
		animation = { id = "idle" type = "zin_yeti_band_idle_animation" }
		animation = { id = "move" type = "zin_yeti_band_move_animation" }
		animation = { id = "move_snow" type = "zin_yeti_band_move_animation" }
		animation = { id = "move_mud" type = "zin_yeti_band_move_animation" }
		animation = { id = "attack" type = "zin_yeti_band_attack_animation" }
		animation = { id = "defend" type = "zin_yeti_band_defend_animation" }
		animation = { id = "support_attack" type = "zin_yeti_band_attack_animation" }
		animation = { id = "retreat" type = "zin_yeti_band_retreat_animation" }
		animation = { id = "training" type = "zin_yeti_band_idle_animation" }
		animation = { id = "death" type = "zin_yeti_band_death_animation" }
	}
```

## `gfx/models/units/zin/zin_yeti_band/zin_yeti_band.asset`

```
animation = {
	name = "zin_yeti_band_idle_animation"
	file = "zin_yeti_band_idle.anim"
}
animation = {
	name = "zin_yeti_band_move_animation"
	file = "zin_yeti_band_move.anim"
}
animation = {
	name = "zin_yeti_band_attack_animation"
	file = "zin_yeti_band_attack.anim"
}
animation = {
	name = "zin_yeti_band_defend_animation"
	file = "zin_yeti_band_defend.anim"
}
animation = {
	name = "zin_yeti_band_retreat_animation"
	file = "zin_yeti_band_retreat.anim"
}
animation = {
	name = "zin_yeti_band_death_animation"
	file = "zin_yeti_band_death.anim"
}
```

## Entities (`gfx/entities/<mod>_units.asset`)

```
entity = {
	name = "zin_yeti_band_entity"
	pdxmesh = "zin_yeti_band_mesh"
	default_state = "idle"
	state = { name = "idle" animation = "idle" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "move" animation = "move" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "attack" animation = "attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no next_state = "attack" }
	state = { name = "defend" animation = "defend" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "support_attack" animation = "support_attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no }
	state = { name = "retreat" animation = "retreat" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "training" animation = "training" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "death" animation = "death" animation_blend_time = 0.3 animation_speed = 1.0 looping = no }
	scale = 0.8
}
```

Then run, from the mod root:

```
py -3.13 -B .tools/3d_pipeline/check_unit_files.py gfx/models/units/zin/zin_yeti_band --mod-root .
py -3.13 -B .tools/audits/audit_asset_wiring_static.py --paths gfx interface common/units
```
