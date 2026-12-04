# owner_scope baseline: done (worker 2, 22 Nov 2026)

All 28 places below are fixed at their generators (commits 4fa49ea26 to aec75dac2), and the baseline is gone: owner_scope is enforced everywhere. The guards are zin_state_has_owner and zin_state_has_controller (modules/state_owner.mjs), or impassable = no where only impassable states are reached. The list is kept for history.

- common/decisions/zin_dominion.txt:314: any_neighbor_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/decisions/zin_dominion.txt:444: any_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_dominion.txt:738: random_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_dominion.txt:783: any_neighbor_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_dominion.txt:780: random_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_dominion.txt:856: every_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_dominion.txt:875: every_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_dominion.txt:1216: every_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_east.txt:141: every_state opens controller = { ... } before ruling out the impassable states it can reach
- common/scripted_effects/zin_einar.txt:821: random_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_einar.txt:827: random_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_einar.txt:1314: every_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_einar.txt:1335: random_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_einar.txt:1474: any_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_einar.txt:1514: any_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_einar.txt:1588: every_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_glo.txt:285: random_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_glo.txt:330: every_neighbor_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_glo.txt:370: random_state opens controller = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_leren.txt:235: every_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_mistake.txt:69: every_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_shared_meqqar.txt:159: any_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_shared_meqqar.txt:160: random_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_shared_yeti_clans.txt:99: any_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_shared_yeti_clans.txt:101: random_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_waking.txt:51: any_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/scripted_effects/zin_waking.txt:52: random_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
- common/special_projects/projects/zin_spells.txt:444: every_neighbor_state opens owner = { ... } before ruling out the impassable and unowned states it can reach
