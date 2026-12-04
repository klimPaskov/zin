# T5: Einar's uniting (the Oak Oath), design as built

Status: **proposed** (working labels), built from plan section C ("Einar: trust, the sword, and one moot") and tranche T5 (section I).

## Basis

- **Canon (K138):** Einar unites the realms of men by trust, realm by realm, by the sword where he must, and at one great moot.
- **K143:**
  - The moot is at the Moot Tree in Selen, the oak at Hifeco.
  - The peoples who are not men (Kunhrim, Kilinti, Brekund, Talsel, Sulbael) and Perlona are free members of Aenor's faction, and they come as allies, not as sworn crowns.
- **K147:** the Oak-Sworn are the knights of every realm of men who swear to Einar under the Moot Tree. They are named in the texts; the order has no mechanic yet.
- **The T4 state this builds on (`docs/aenor_fall.md`):**
  - the allegiance `zin_fall_side` (5 is For the Heir, reserved for T5);
  - `zin_fall_old_faith`, kept when the temples turned;
  - `zin_lamp_pledged`;
  - the hub `event_target:zin_light_hub`;
  - the counts `global.zin_fall_count_<n>`.

## The moot

- **When.** Sixty days after the Return (`zin_einar_returned`; historical 1757.5.1), `.242` *The Moot at Hifeco* goes to Selen, the keeper of the Moot Tree. If Selen is gone, it goes to the Host. The moot opens there.
- **The invited realms (`.243` *Under the Moot Tree*).** Every realm of men of the Oath (`zin_fall_realm_of_men`), plus the Cursed Lands and the Bloody Forest, which are invited for the first time since Aen. Three kinds are left out:
  - realms at war with the Host;
  - realms pledged to the Lamp;
  - the Host itself, which is sworn by raising him.
- **The allies (`.244` *The Oak's Allies*).** The peoples who are not men and Perlona come as allies (K143). Hirolon, Lerendor, the Magical Forest and the Gala elves come as witnesses. Both stand beside the crowns or go home, and swear no oath.
- **The choices at `.243`.**
  - **Swear under the oak.** The realm:
    - joins the Lost Cause league;
    - sets `zin_oak_oath_sworn`;
    - takes allegiance 5, For the Heir (+3% stability, +5% war support);
    - reopens temples the Lamp turned (`zin_fall_old_faith`).

    Its knights become the Oak-Sworn. It is historical where Einar's Regard is 25 or more.
  - **Send witnesses.** The realm joins the league only.
  - **Refuse the oath.** The realm stays free, and Regard falls by 15. It is historical where Regard is under 25. A refusing realm becomes a sword target only if it attacks a sworn crown or kneels to the Lamp.
- **The tally (`.245` *The Oath Is Cut*, to the Host 30 days after the moot opens).**
  - The count of sworn crowns sets *The Crowns Together*. Every sworn realm and the Host get +3% army defence and +2% army attack for each sworn crown, up to 12.
  - If the Lamp holds 3 or more realms of men and the moot holds 3 or more crowns, the Lamp War is offered (`.246`).

## The sword

The Host's targeted decision *By the Sword* (category `zin_einar_host`) applies to three kinds of target:
- a Claimant (side 3) that refused the moot;
- a realm under the Lamp (side 4) that owns an Aenor-cored state;
- a refuser that went to war with a sworn crown.

It costs 50 political power. The Host gains a puppet war goal (`puppet_wargoal_focus`), Regard falls by 10 with each of the target's neighbours, and the Gathering Dark rises by 3.

When a sword target capitulates to the Host's side, the Host makes white peace with it and takes it as a chartered member (Free Charter, `zin_autonomy_chartered_dominion`); it is never annexed.

## The Lamp War (`.246`, to the Host)

"Ride against the Lamp" (historical) declares war on the Kingdom of Light's hub. "Hold the line" waits; the offer does not come again.

## The coronation

`zin_aenor.402` *A Charter of Equals* also goes to every sworn realm (`zin_oak_oath_sworn`). The existing charter logic seats each one as a chartered member of restored Aenor.

## Not built (left to T6 and T7 and the orders plan)

- No Oak-Sworn order units or characters.
- No *One Oak, Many Crowns* achievement.
- No super-event for the Oak Oath.
- The event pictures are interim.
