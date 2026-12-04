import test from 'node:test';
import assert from 'node:assert/strict';
import { lawPictures, lawSlotPictures, LAW_SLOT_GFX } from './modules/ui_court.mjs';

const laws = 'ideas = {\n\teconomy = {\n\t\tcivilian_economy = {\n\t\t\tpicture = zin_round_farm_sowing\n\t\t}\n\t\town_law = {\n\t\t\tpicture = zin_round_caravan\n\t\t}\n\t}\n}\n';

test('each law picture lies on the texture the law key draws', async () => {
  assert.deepEqual(lawPictures(laws), [['civilian_economy', 'farm_sowing'], ['own_law', 'caravan']]);
  const staged = { files: new Map([['common/ideas/00_zin_laws.txt', Buffer.from(laws)], ['gfx/interface/zin/round/farm_sowing.dds', Buffer.from('A')], ['gfx/interface/zin/round/caravan.dds', Buffer.from('B')], ['gfx/interface/officer_corp/select_advisor.dds', Buffer.from('S')]]) };
  const out = await lawSlotPictures(staged, { vanilla: new Map([['GFX_idea_civilian_economy', 'gfx/interface/ideas/idea_civilian_economy.dds']]) });
  assert.deepEqual(out, { shadowed: 1, added: 1 });
  assert.equal(staged.files.get('gfx/interface/ideas/idea_civilian_economy.dds').toString(), 'A');
  assert.equal(staged.files.get('gfx/interface/idea_slot_tank_manufacturer.dds').toString(), 'S');
  assert.match(staged.files.get(LAW_SLOT_GFX).toString(), /name = "GFX_idea_own_law"\n\t\ttexturefile = "gfx\/interface\/zin\/round\/caravan\.dds"/);
});
