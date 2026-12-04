# Registration for zin_giants_host_entity

Paste or generate these blocks. The sub-unit's `sprite` must be the entity name without `_entity`.

## `.gfx` (for example `gfx/entities/<mod>_units.gfx`, inside `objectTypes = { }`)

```
	pdxmesh = {
		name = "zin_giants_host_mesh"
		file = "gfx/models/units/zin/zin_giants_host/zin_giants_host.mesh"
		meshsettings = {
			name = "output_unwrapped.002"
			index = 0
			texture_diffuse = "zin_giants_host_diffuse.dds"
			texture_normal = "zin_giants_host_normal.dds"
			texture_specular = "zin_giants_host_specular.dds"
			shader = "PdxMeshAdvanced"
		}
		animation = { id = "idle" type = "zin_giants_host_idle_animation" }
		animation = { id = "move" type = "zin_giants_host_move_animation" }
		animation = { id = "move_snow" type = "zin_giants_host_move_animation" }
		animation = { id = "move_mud" type = "zin_giants_host_move_animation" }
		animation = { id = "attack" type = "zin_giants_host_attack_animation" }
		animation = { id = "defend" type = "zin_giants_host_defend_animation" }
		animation = { id = "support_attack" type = "zin_giants_host_attack_animation" }
		animation = { id = "retreat" type = "zin_giants_host_retreat_animation" }
		animation = { id = "training" type = "zin_giants_host_idle_animation" }
		animation = { id = "death" type = "zin_giants_host_death_animation" }
	}
```

## `gfx/models/units/zin/zin_giants_host/zin_giants_host.asset`

```
animation = {
	name = "zin_giants_host_idle_animation"
	file = "zin_giants_host_idle.anim"
}
animation = {
	name = "zin_giants_host_move_animation"
	file = "zin_giants_host_move.anim"
}
animation = {
	name = "zin_giants_host_attack_animation"
	file = "zin_giants_host_attack.anim"
}
animation = {
	name = "zin_giants_host_defend_animation"
	file = "zin_giants_host_defend.anim"
}
animation = {
	name = "zin_giants_host_retreat_animation"
	file = "zin_giants_host_retreat.anim"
}
animation = {
	name = "zin_giants_host_death_animation"
	file = "zin_giants_host_death.anim"
}
```

## Entities (`gfx/entities/<mod>_units.asset`)

```
entity = {
	name = "zin_giants_host_entity"
	pdxmesh = "zin_giants_host_mesh"
	default_state = "idle"
	state = { name = "idle" animation = "idle" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "move" animation = "move" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "move_snow" animation = "move_snow" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "move_mud" animation = "move_mud" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "retreat" animation = "retreat" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "attack" animation = "attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no next_state = "attack" }
	state = { name = "defend" animation = "defend" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "support_attack" animation = "support_attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no }
	state = { name = "training" animation = "training" animation_blend_time = 0.3 animation_speed = 1.0 }
	scale = 0.8
}
```

Then run, from the mod root:

```
py -3.13 -B .tools/3d_pipeline/check_unit_files.py gfx/models/units/zin/zin_giants_host --mod-root .
py -3.13 -B .tools/audits/audit_asset_wiring_static.py --paths gfx interface common/units
```
