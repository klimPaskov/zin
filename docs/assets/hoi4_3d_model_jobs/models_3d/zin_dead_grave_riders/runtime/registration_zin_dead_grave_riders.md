# Registration for zin_dead_grave_riders_entity

Paste or generate these blocks. The sub-unit's `sprite` must be the entity name without `_entity`.

## `.gfx` (for example `gfx/entities/<mod>_units.gfx`, inside `objectTypes = { }`)

```
	pdxmesh = {
		name = "zin_dead_grave_riders_mesh"
		file = "gfx/models/units/zin/zin_dead_grave_riders/zin_dead_grave_riders.mesh"
		meshsettings = {
			name = "output_unwrapped.002"
			index = 0
			texture_diffuse = "zin_dead_grave_riders_diffuse.dds"
			texture_normal = "zin_dead_grave_riders_normal.dds"
			texture_specular = "zin_dead_grave_riders_specular.dds"
			shader = "PdxMeshAdvanced"
		}
		animation = { id = "idle" type = "zin_dead_grave_riders_idle_animation" }
		animation = { id = "move" type = "zin_dead_grave_riders_move_animation" }
		animation = { id = "move_snow" type = "zin_dead_grave_riders_move_animation" }
		animation = { id = "move_mud" type = "zin_dead_grave_riders_move_animation" }
		animation = { id = "attack" type = "zin_dead_grave_riders_attack_animation" }
		animation = { id = "defend" type = "zin_dead_grave_riders_defend_animation" }
		animation = { id = "support_attack" type = "zin_dead_grave_riders_attack_animation" }
		animation = { id = "retreat" type = "zin_dead_grave_riders_retreat_animation" }
		animation = { id = "training" type = "zin_dead_grave_riders_idle_animation" }
		animation = { id = "death" type = "zin_dead_grave_riders_death_animation" }
	}
	pdxmesh = {
		name = "zin_dead_grave_riders_rider_mesh"
		file = "gfx/models/units/zin/zin_dead_grave_riders/zin_dead_grave_riders_rider.mesh"
		meshsettings = {
			name = "output_unwrapped.002"
			index = 0
			texture_diffuse = "zin_dead_grave_riders_rider_diffuse.dds"
			texture_normal = "zin_dead_grave_riders_rider_normal.dds"
			texture_specular = "zin_dead_grave_riders_rider_specular.dds"
			shader = "PdxMeshAdvanced"
		}
		animation = { id = "idle" type = "zin_dead_grave_riders_rider_idle_animation" }
		animation = { id = "move" type = "zin_dead_grave_riders_rider_move_animation" }
		animation = { id = "move_snow" type = "zin_dead_grave_riders_rider_move_animation" }
		animation = { id = "move_mud" type = "zin_dead_grave_riders_rider_move_animation" }
		animation = { id = "attack" type = "zin_dead_grave_riders_rider_attack_animation" }
		animation = { id = "defend" type = "zin_dead_grave_riders_rider_defend_animation" }
		animation = { id = "support_attack" type = "zin_dead_grave_riders_rider_attack_animation" }
		animation = { id = "retreat" type = "zin_dead_grave_riders_rider_retreat_animation" }
		animation = { id = "training" type = "zin_dead_grave_riders_rider_idle_animation" }
		animation = { id = "death" type = "zin_dead_grave_riders_rider_death_animation" }
	}
```

## `gfx/models/units/zin/zin_dead_grave_riders/zin_dead_grave_riders.asset`

```
animation = {
	name = "zin_dead_grave_riders_idle_animation"
	file = "zin_dead_grave_riders_idle.anim"
}
animation = {
	name = "zin_dead_grave_riders_move_animation"
	file = "zin_dead_grave_riders_move.anim"
}
animation = {
	name = "zin_dead_grave_riders_attack_animation"
	file = "zin_dead_grave_riders_attack.anim"
}
animation = {
	name = "zin_dead_grave_riders_defend_animation"
	file = "zin_dead_grave_riders_defend.anim"
}
animation = {
	name = "zin_dead_grave_riders_retreat_animation"
	file = "zin_dead_grave_riders_retreat.anim"
}
animation = {
	name = "zin_dead_grave_riders_death_animation"
	file = "zin_dead_grave_riders_death.anim"
}
```

## `gfx/models/units/zin/zin_dead_grave_riders/zin_dead_grave_riders_rider.asset`

```
animation = {
	name = "zin_dead_grave_riders_rider_idle_animation"
	file = "zin_dead_grave_riders_rider_idle.anim"
}
animation = {
	name = "zin_dead_grave_riders_rider_move_animation"
	file = "zin_dead_grave_riders_rider_move.anim"
}
animation = {
	name = "zin_dead_grave_riders_rider_attack_animation"
	file = "zin_dead_grave_riders_rider_attack.anim"
}
animation = {
	name = "zin_dead_grave_riders_rider_defend_animation"
	file = "zin_dead_grave_riders_rider_defend.anim"
}
animation = {
	name = "zin_dead_grave_riders_rider_retreat_animation"
	file = "zin_dead_grave_riders_rider_retreat.anim"
}
animation = {
	name = "zin_dead_grave_riders_rider_death_animation"
	file = "zin_dead_grave_riders_rider_death.anim"
}
```

## Entities (`gfx/entities/<mod>_units.asset`)

```
entity = {
	name = "zin_dead_grave_riders_entity"
	pdxmesh = "zin_dead_grave_riders_mesh"
	default_state = "idle"
	state = { name = "idle" animation = "idle" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "move" animation = "move" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "attack" animation = "attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no next_state = "attack" }
	state = { name = "support_attack" animation = "support_attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no }
	state = { name = "defend" animation = "defend" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "retreat" animation = "retreat" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "training" animation = "training" animation_blend_time = 0.3 animation_speed = 1.0 }
	attach = { name = "zin_dead_grave_riders_rider" Saddle_Node = "zin_dead_grave_riders_rider_entity" }
	scale = 0.8
}

entity = {
	name = "zin_dead_grave_riders_rider_entity"
	pdxmesh = "zin_dead_grave_riders_rider_mesh"
	default_state = "idle"
	state = { name = "idle" animation = "idle" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "move" animation = "move" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "attack" animation = "attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no next_state = "attack" }
	state = { name = "support_attack" animation = "support_attack" animation_blend_time = 0.2 animation_speed = 1.0 looping = no }
	state = { name = "defend" animation = "defend" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "retreat" animation = "retreat" animation_blend_time = 0.3 animation_speed = 1.0 }
	state = { name = "training" animation = "training" animation_blend_time = 0.3 animation_speed = 1.0 }
	scale = 0.8
}
```

Then run, from the mod root:

```
py -3.13 -B .tools/3d_pipeline/check_unit_files.py gfx/models/units/zin/zin_dead_grave_riders --mod-root .
py -3.13 -B .tools/audits/audit_asset_wiring_static.py --paths gfx interface common/units
```
