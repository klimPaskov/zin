# K107 realm flag handoff: Oxur (OXU)

Realm: Oxur, tag `OXU`, roster key `red_order` (the Red Wake), design hash `982c4a836dbf2853` in `tools/content/data/world/heraldry.json`.

## Current output (attempt 2)

- Repository file: `art/source/flags/k68/realm-flags-k68-OXU.png`, 492x312, opaque, 41:26.
- sha256: `40ed4bad01bf8f5ed0d34232e48dd7568e02684ef97fab2e6243755be249a759`.
- Design: bone field (#cfc6b0), one stark straight-edged empty throne in ember red (#a83a2a) with a very high narrow back, flat top, two square finials, square block seat and straight legs, a grave-black bar (#1e1a24) beneath it as in the Nezer house style, and a couched gold outline as in the Nezer precedent.
- Raw generated source (1536x1024): `docs/assets/k107_red_necromancers/source_png/OXU-v2.png`, sha256 `dac7bdb965691957523c2561e91344df80d3cfb23756c68bc5f26d6920ea37ba`, pixels sha256 `c6cfdf0807506191d2b550d077b99d0eae839ffd2de770fa87aae8d1000b5f44`.
- Art store copy: `C:/Users/klimp/Documents/Projects/hoi4-agent-tools/.tmp/zin-art/raw/flags/k68/realm-flags-k68-OXU.png`, byte-identical to the attempt-2 raw.
- Plan id: `plan-301cf0d5764cd4b2`. Provider request `resp_08cb83fda88e5262016af1cc1fb4b087d2995e5192ece05054`. Prompt sha256 `6c87756f5f62631d9abcc4fe97bb68b8636764a574bd1f5632702d1a2136c31d`.
- Route: `hoi4_imagegen` MCP, provider `chatgpt_login`, model `gpt-6-luna`, family `flag`. Quality requested high; the backend refused high, medium and low and ran at the default (reported medium).

## Superseded (attempt 1)

- sha256 `34c31f4d5a3003f2ab86eb9682c23b6c365c84e5c4fce49b87353ef1976e633b`, raw `20b5282e6cf3722df39a159a6f3ff1701776d833245b00daf9baa22ac7fdee99`, plan `plan-94b513a3d19fcfb2`.
- Recorded in the pending provenance as `accepted: false`, note "superseded: the chair read as an armchair".

## Style reference

- `references/k107/realm-flags-fb-KON.png` (the precedent Konori flag, sha256 `568832a64c7be308e8afbcf28f6153df7307e82dc09be7b854e9f856a90bb026`) was copied into the repository only because the imagegen tool rejects references outside the project. It was removed from the repository after attempt 2. The original stays in the art store at `C:/Users/klimp/Documents/Projects/hoi4-agent-tools/.tmp/zin-art/raw/flags/fb/realm-flags-fb-KON.png`. Re-copy it to the project only to regenerate.

## Provenance

- `docs/plans/k107_red_necromancers/provenance_pending.jsonl` holds: the attempt-1 generation and review (accepted), the attempt-2 generation line, the attempt-2 review line (accepted, sha `40ed4b...`), and the superseded line for `34c31f...` (accepted false).
- `art/source/provenance.jsonl` was not written.

## Review notes

- Attempt 2 checked at full size and at 41x26 against the blazon: no cushion, no rolls, no curves, no figure, no text, no cross or star. The throne is plainly empty and reads as a throne.
- The full-bleed trim (41:26, 25 px off top and bottom) removes the horizontal red hem lines. Only the side hem remains.
- At 41x26 the throne is small in the frame. The blazon asks for a large central chair; the owner may want the throne scaled larger in a later pass.
- The flag was flattened from the raw's near-opaque alpha before slicing, so the repository file has no alpha channel.

## Not done

- No `hoi4.image_process`, `validate`, `preview`, `review` or `install` run. Install would write `gfx/flags/OXU.tga` and the medium and small variants, which is GFX work for the parent. No `.gfx` file was edited.
- The imagegen ledger chain does not verify (`chain_ok` false, first bad entry 3763). The parent should check this before install.
- Nothing staged or committed.

## Risks

- Quality ran at the backend default (medium), not high.
- Throne size in the frame (see review notes).
- Hem loss from the 41:26 trim.
