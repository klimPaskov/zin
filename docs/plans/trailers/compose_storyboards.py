"""Compose the two trailer storyboard sheets from ZIN's committed art and captures.

Deterministic (Pillow only, no generated pixels, no randomness). Run from the mod root:
    python -B docs/plans/trailers/compose_storyboards.py
Writes docs/plans/trailers/storyboard_launch.jpg and storyboard_tutorial.jpg.
The shots and their sources follow docs/plans/trailers/README.md sections 1.3 and 2.3.
Frames tagged CAPTURE show a stand-in (the nearest existing capture or plate) for footage still to be filmed.
"""
import os
import textwrap
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

ROOT = os.getcwd()
OUT = os.path.join(ROOT, "docs", "plans", "trailers")
PL = "art/source/chronicle/plates/"
SE = "art/source/events/super/zin_se_"
CAP = "docs/plans/zin-lead/captures/"
SETUP_THUMB = "C:/Users/klimp/Documents/Projects/hoi4-mod-setup/docs/images/setup-app-demo-thumbnail.png"

INK = (233, 223, 199)
GOLD = (201, 162, 83)
PAGE = (24, 21, 18)
CARD = (38, 33, 28)
MUTED = (178, 166, 146)
TAG = (150, 40, 30)


def font(path, size, weight):
    f = ImageFont.truetype(path, size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f


CORM = "art/source/fonts/cormorant/Cormorant[wght].ttf"
ALEG = "art/source/fonts/alegreya/Alegreya[wght].ttf"


def load(p):
    return Image.open(p).convert("RGB")


def cover(im, w, h, anchor_y=0.5):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = (im.width - w) // 2
    y = int((im.height - h) * anchor_y)
    return im.crop((x, y, x + w, y + h))


def letterbox(im, w, h):
    """A wide plate inside a 2.39:1 band on black, as the launch trailer shows plates."""
    band = round(w / 2.39)
    frame = Image.new("RGB", (w, h), (0, 0, 0))
    frame.paste(cover(im, w, band), (0, (h - band) // 2))
    return frame


def strip(paths, w, h, lb=True):
    """Vertical slices of several pictures side by side (a quick-cut montage)."""
    n = len(paths)
    frame = Image.new("RGB", (w, h), (0, 0, 0))
    band = round(w / 2.39) if lb else h
    y0 = (h - band) // 2
    for i, p in enumerate(paths):
        x0, x1 = round(i * w / n), round((i + 1) * w / n)
        frame.paste(cover(load(p), x1 - x0, band), (x0, y0))
        if i:
            ImageDraw.Draw(frame).line([(x0, y0), (x0, y0 + band)], fill=(0, 0, 0), width=2)
    return frame


def split(a, b, w, h):
    frame = Image.new("RGB", (w, h), (10, 10, 10))
    half = (w - 4) // 2
    frame.paste(cover(load(a), half, h), (0, 0))
    frame.paste(cover(load(b), half, h), (half + 4, 0))
    return frame


def text_card(lines, w, h, sub=None, bg=None):
    frame = cover(load(bg), w, h) if bg else Image.new("RGB", (w, h), CARD)
    if bg:
        frame = ImageEnhance.Brightness(frame).enhance(0.35)
    d = ImageDraw.Draw(frame)
    f = font(ALEG, max(14, h // 14), 400)
    y = h // 2 - (len(lines) * f.size) // 2 - (f.size if sub else 0)
    for ln in lines:
        tw = d.textlength(ln, font=f)
        d.text(((w - tw) / 2, y), ln, font=f, fill=INK)
        y += int(f.size * 1.3)
    if sub:
        fs = font(ALEG, max(11, h // 22), 400)
        tw = d.textlength(sub, font=fs)
        d.text(((w - tw) / 2, y + 6), sub, font=fs, fill=GOLD)
    return frame


def title_card(w, h):
    """The owner's ZIN logo (answer 165) on dark stone; the storyboard uses the committed silver matte."""
    frame = Image.new("RGB", (w, h), (10, 9, 8))
    em = Image.open("art/source/branding/owner_emblem_matte.png").convert("RGBA")
    em.thumbnail((int(h * 0.62), int(h * 0.62)), Image.LANCZOS)
    frame.paste(em, ((w - em.width) // 2, int(h * 0.06)), em)
    return frame


def overlay_line(frame, line, gold=False):
    if not line:
        return
    w, h = frame.size
    d = ImageDraw.Draw(frame)
    f = font(CORM, max(18, h // 10), 600)
    tw = d.textlength(line, font=f)
    x, y = (w - tw) / 2, h * 0.70
    shadow = Image.new("L", (w, h), 0)
    ImageDraw.Draw(shadow).text((x + 1, y + 2), line, font=f, fill=235, stroke_width=3, stroke_fill=235)
    shadow = shadow.filter(ImageFilter.GaussianBlur(5))
    frame.paste((0, 0, 0), (0, 0), shadow)
    d.text((x, y), line, font=f, fill=GOLD if gold else INK)


def tag(frame, label):
    if not label:
        return
    d = ImageDraw.Draw(frame)
    f = font(ALEG, 14, 700)
    tw = d.textlength(label, font=f)
    d.rectangle([6, 6, 18 + tw, 28], fill=TAG)
    d.text((12, 8), label, font=f, fill=(255, 240, 225))


def sheet(title, subtitle, frames, cols, fw, fh, cap_h, out, footer=None):
    gap, head = 16, 110
    rows = (len(frames) + cols - 1) // cols
    W = cols * fw + (cols + 1) * gap
    H = head + rows * (fh + cap_h + gap) + gap
    page = Image.new("RGB", (W, H), PAGE)
    d = ImageDraw.Draw(page)
    d.text((gap, 18), title, font=font(CORM, 46, 600), fill=GOLD)
    d.text((gap, 72), subtitle, font=font(ALEG, 18, 400), fill=MUTED)
    f1, f2 = font(ALEG, 17, 700), font(ALEG, 15, 400)
    for i, fr in enumerate(frames):
        x = gap + (i % cols) * (fw + gap)
        y = head + (i // cols) * (fh + cap_h + gap)
        img = fr["img"](fw, fh)
        overlay_line(img, fr.get("line"), fr.get("gold", False))
        tag(img, fr.get("tag"))
        page.paste(img, (x, y))
        d.rectangle([x, y + fh, x + fw - 1, y + fh + cap_h - 1], fill=CARD)
        d.text((x + 10, y + fh + 8), fr["head"], font=f1, fill=INK)
        ty = y + fh + 32
        chars = max(30, fw // 8)
        for part in fr["notes"]:
            for ln in textwrap.wrap(part, chars):
                if ty > y + fh + cap_h - 18:
                    break
                d.text((x + 10, ty), ln, font=f2, fill=MUTED)
                ty += 19
    if footer:
        band = footer(W - 2 * gap)
        full = Image.new("RGB", (W, H + band.height + gap), PAGE)
        full.paste(page, (0, 0))
        full.paste(band, (gap, H))
        page = full
    page.save(out, quality=88, optimize=True)
    print("wrote", out, page.size)


def R(path, box):
    """One tile of a committed capture sheet (box in source pixels)."""
    return lambda w, h: cover(load(path).crop(box), w, h)


GLE = "docs/plans/map_relief/game_look_E.jpg"


def P(name):
    return lambda w, h: letterbox(load(PL + name + ".png"), w, h)


def S(name):
    return lambda w, h: letterbox(load(SE + name + ".png"), w, h)


def C(path, ay=0.5, dim=1.0):
    def f(w, h):
        im = cover(load(path), w, h, ay)
        return ImageEnhance.Brightness(im).enhance(dim) if dim != 1.0 else im
    return f


TRACK = "docs/plans/trailers/track_analysis.json"
# The edit (README section 1.4): trailer 0.00-85.80 plays the track 0.00-85.80; trailer 85.80-117.21 plays 147.10-178.51.
SPLICE_OUT, SPLICE_IN = 85.80, 147.10

launch = [
    dict(img=P("aoaz"), t=(0.00, 4.46), head="L01 · 0.00–4.46 · opening", notes=["Chronicle plate: scroll by a candle; push in.", "Track from its first note; cut on the 4.46 accent."]),
    dict(img=P("making_of_the_world"), t=(4.46, 9.59), line="Aoaz · The Fourth Age", head="L02 · 4.46–9.59", notes=["Plate dissolves into the whole continent (C-01).", "Quiet opening."]),
    dict(img=R(GLE, (600, 25, 1200, 340)), t=(9.59, 14.68), tag="CAPTURE C-02 · stand-in", line="Aen's realm has stood an age", head="L03 · 9.59–14.68", notes=["Flight over the Middle Lands to the Wall.", "Quiet opening. Lore check."]),
    dict(img=lambda w, h: strip([PL + n + ".png" for n in ("men", "forest_elves", "orcs_goblins", "giants", "sunhot_elves")], w, h), t=(14.68, 18.51), line="Many peoples", head="L04 · 14.68–18.51", notes=["Five plates, one cut every two beats.", "Quiet opening."]),
    dict(img=C(CAP + "0b83a01ff/f3.png"), t=(18.51, 21.87), tag="CAPTURE C-03 · still", line="[N] realms. Each its own.", head="L05 · 18.51–21.87", notes=["Country selection, great realms, region tabs.", "Opening ends; the build starts at 21.9."]),
    dict(img=P("last_crowns"), t=(21.87, 28.24), line="Now its old crowns crack", head="L06 · 21.87–28.24 · the dark", notes=["Torn banners, then Aenor on the political map (C-04).", "Build, +7 dB. Lore check."]),
    dict(img=P("volgan"), t=(28.24, 33.39), line="In the Ember Lands, Volgan stirs", head="L07 · 28.24–33.39", notes=["Plate: the red Ember Lands.", "Build; section turn at 28.2."]),
    dict(img=C(CAP + "9d3debe43/d00.png", dim=0.8), t=(33.39, 36.46), tag="CAPTURE C-05 · stand-in", head="L08 · 33.39–36.46", notes=["Volgan's armies massing on the march border.", "Build."]),
    dict(img=P("the_dead"), t=(36.46, 40.31), line="In the north, the dead are counted", head="L09 · 36.46–40.31", notes=["Plate, then Umbravel and the Waking's count (C-06).", "Build crests at 39.2, then falls."]),
    dict(img=P("afrit"), t=(40.31, 44.54), line="Behind a golden mask, a god", head="L10 · 40.31–44.54", notes=["Plate: the golden mask in the ruins.", "The breakdown: the track sinks to -30 dB. Lore check."]),
    dict(img=S("kusven_forth"), t=(44.54, 49.23), head="L11 · 44.54–49.23", notes=["Super-event art: the dark spirit over the host.", "Re-entry hit 44.54; rising."]),
    dict(img=S("volgan_marches"), t=(49.23, 53.08), tag="CAPTURE C-07 · stand-in", head="L12 · 49.23–53.08 · war", notes=["The war super-event window in the game.", "Hit 49.23; full level from 50.53."]),
    dict(img=lambda w, h: cover(load("art/source/events/beat_battles.png"), w, h), t=(53.08, 57.96), tag="CAPTURE C-08 · stand-in", head="L13 · 53.08–57.96", notes=["Battle close up: ZIN's 3D units at a river crossing.", "Loud; cut on 57.96."]),
    dict(img=S("mirolon_falls"), t=(57.96, 61.60), head="L14 · 57.96–61.60", notes=["Super-event art: Mirolon falls.", "Cut on 61.60."]),
    dict(img=C("docs/plans/interface_r3/captures/baseline/map_view_d00.png"), t=(61.60, 66.48), tag="CAPTURE C-09 · stand-in", head="L15 · 61.60–66.48", notes=["Pull back from one front to the continent at war.", "Accents 64.97, 66.48."]),
    dict(img=C("docs/plans/owner_review_20261105/screens/focus_aenor_east.webp"), t=(66.48, 71.15), tag="CAPTURE C-10 · still", head="L16 · 66.48–71.15", notes=["Aenor's focus tree, then a decision category.", "Cut on 71.15."]),
    dict(img=lambda w, h: strip([SE + "western_crossing.png", SE + "volgan_marches.png", PL + "host_from_east.png", SE + "varner_falls.png"], w, h), t=(71.15, 77.83), head="L17 · 71.15–77.83", notes=["Four cuts, one per bar (71.15, 72.82, 74.49, 76.16).", "Loud; accent 73.28."]),
    dict(img=C(CAP + "9d3debe43/d00.png", dim=0.55), t=(77.83, 85.80), tag="CAPTURE C-11 · stand-in", head="L18 · 77.83–85.80", notes=["A capital falls; occupation spreads, sped up; the fall lands on 84.13.", "Hard cut at 85.80 (the splice)."]),
    dict(img=P("man_from_ice"), t=(85.80, 89.63), line="Far in the ice, a man wakes", head="L19 · 85.80–89.63 · the stranger", notes=["Plate: a figure before the wall of ice; the push jolts on the hits 86.22 and 87.28.", "The break (track 147.1)."]),
    dict(img=P("storm_voyage"), t=(89.63, 95.97), head="L20 · 89.63–95.97", notes=["Plate: a ship in a storm on a rocky coast (his sea road).", "The coda begins. Lore check."]),
    dict(img=P("einar"), t=(95.97, 102.77), line="No one knows his name", head="L21 · 95.97–102.77", notes=["Plate: cloaked figure on a snow ridge.", "Coda; accents 95.97, 102.77."]),
    dict(img=C("docs/plans/ui_overhaul/renders/W7/after/png/z_watch1_1920-full.png"), t=(102.77, 106.19), tag="CAPTURE C-12 · stand-in", line="Yet.", head="L22 · 102.77–106.19", notes=["The Stranger's Road window, his road drawn.", "Coda."]),
    dict(img=lambda w, h: strip([PL + n + ".png" for n in ("grand_alliance", "four_camps", "concord_council", "open_gates")], w, h), t=(106.19, 109.16), line="Every crown will choose", head="L23 · 106.19–109.16", notes=["Four banners and halls, four cuts in three seconds.", "Coda swells. Lore check."]),
    dict(img=title_card, t=(109.16, 111.69), line="ZIN", gold=True, head="L24 · 109.16–111.69 · title", notes=["The owner's ZIN logo carved on the hits 109.16 and 110.43; the wordmark on 111.69.", "The track's three closing hits."]),
    dict(img=C("art/source/loadingscreens/load_1.png", dim=0.7), t=(111.69, 117.21), line="A Hearts of Iron IV total conversion", head="L25 · 111.69–117.21", notes=["Then the date and the stream channel; hold to the end.", "The tail fades out at 115.5; picture to black at 117.2."]),
]


def music_band(width):
    """Loudness of the edited track over the trailer's 117.21 s, the section names, the hits and the shot cuts."""
    import json
    r = json.load(open(TRACK, encoding="utf-8"))
    curve = r["loudness_db_per_half_second"]
    off = SPLICE_IN - SPLICE_OUT
    total = SPLICE_OUT + (r["duration"] - SPLICE_IN)
    H = 260
    band = Image.new("RGB", (width, H), CARD)
    d = ImageDraw.Draw(band)
    x0, x1, top, base = 70, width - 20, 70, 200

    def X(t):
        return x0 + (x1 - x0) * t / total

    def track_db(t):
        tt = t if t < SPLICE_OUT else t + off
        v = curve[min(len(curve) - 1, int(tt * 2))]
        return -40.0 if v is None else max(-40.0, v)

    sections = [(0.0, 21.87, "opening"), (21.87, 40.31, "build"), (40.31, 44.54, "breakdown"), (44.54, 50.53, "re-entry"),
                (50.53, 85.80, "loud (war)"), (85.80, 89.63, "break"), (89.63, 109.16, "coda"), (109.16, 111.69, "3 hits"), (111.69, total, "tail")]
    fs, fb = font(ALEG, 15, 400), font(ALEG, 16, 700)
    d.text((20, 14), "Music: The Ace of Swords (owner's copy, sha256 6ae7c7be…071c), 143.5 bpm, edited to %.2f s: track 0.00–85.80 + 147.10–178.51 (36 bars cut, on the beat)" % total, font=fb, fill=INK)
    shade = [(58, 50, 42), (48, 42, 35)]
    for i, (a, z, name) in enumerate(sections):
        d.rectangle([X(a), top, X(z), base], fill=shade[i % 2])
        d.text((X(a) + 4, top + 4), name, font=fs, fill=MUTED)
    pts = []
    t = 0.0
    while t < total:
        db = track_db(t)
        pts.append((X(t), base - (base - top - 24) * (db + 40) / 40))
        t += 0.25
    d.line(pts, fill=GOLD, width=2)
    for fr in launch:
        a = fr["t"][0]
        d.line([(X(a), base), (X(a), base + 14)], fill=INK, width=2)
        d.text((X(a) + 2, base + 16), fr["head"][:3], font=font(ALEG, 12, 400), fill=MUTED)
    d.line([(X(SPLICE_OUT), top - 6), (X(SPLICE_OUT), base + 40)], fill=TAG, width=3)
    d.text((X(SPLICE_OUT) + 6, base + 38), "splice", font=fs, fill=(230, 140, 120))
    for s_ in range(0, int(total) + 1, 10):
        d.text((X(s_) - 6, top - 22), "%d" % s_, font=font(ALEG, 13, 400), fill=MUTED)
    d.text((20, base - 8), "-40", font=font(ALEG, 12, 400), fill=MUTED)
    d.text((20, top + 18), "0 dB", font=font(ALEG, 12, 400), fill=MUTED)
    return band


tutorial = [
    dict(img=C(CAP + "9d3debe43/d00.png"), tag="CAPTURE C-02 · stand-in", line="One modder. A team of coding agents.", head="T01 · 0:00–0:12 · hook", notes=["ZIN running: the flight over the Middle Lands, then country selection.", "Bed B1 enters."]),
    dict(img=C(SETUP_THUMB), tag="RECORD D-01 · stand-in", head="T02 · 0:12–0:30 · the kit", notes=["HOI4 Mod Setup preparing a mod; the folder with CLAUDE.md, skills, specialists, offline wiki.", "Counts read on the day."]),
    dict(img=lambda w, h: text_card(["\u201cone launch cinematic trailer and one", "tutorial one as well\u201d"], w, h, sub="owner, answer 145", bg=PL + "aoaz.png"), head="T03 · 0:30–0:50 · a sentence becomes a plan", notes=["One owner line (chosen with him), then the spec and the plan sheet it became."]),
    dict(img=lambda w, h: split("docs/plans/ui_overhaul/renders/focus_tree_aenor_focus_render.png", "docs/plans/owner_review_20261105/screens/focus_aenor_east.webp", w, h), line="52 blocked \u2192 none blocked", head="T04 · 0:50–1:20 · focus trees", notes=["Inspector verdict before and after (6c4c9c270), the render, the game capture (5070f5179). Placing by ZIN's layouter, judged by focus_inspect."]),
    dict(img=C("docs/plans/map_relief/pictures/A_03_middle_lands_wall_kingson_before_after.jpg"), head="T05 · 1:20–1:50 · the map", notes=["Relief before/after on the Wall and Kingson, the state rebuild pilot, the game look; map write 897443cb4."]),
    dict(img=C("docs/plans/flags_v2/family_01_aenor_crowns.jpg"), line="\u201cA, arms with one charge\u201d", head="T06 · 1:50–2:15 · flags", notes=["Heraldry rules, Aenor's crown family (A and B), the owner's pick (answer 112), flags at game size."]),
    dict(img=C("docs/plans/portraits_sun_elves/crop_01_old_against_new.jpg", 0.0), head="T07 · 2:15–2:45 · portraits", notes=["The owner's critique (103, 110, with his OK), the face crop step (5ff3bf2eb), old crop against new, the redrawn sheet (f6fe7fb13)."]),
    dict(img=lambda w, h: cover(load("docs/plans/interface_r3/topbar_b13_render.jpg"), w, h, 0.0), tag="RECORD D-05", head="T08 · 2:45–3:10 · the interface", notes=["Concept, hoi4.gui_render, then the game capture of the same bar."]),
    dict(img=lambda w, h: text_card(["Map edge wall rules: state files without a BOM", "(the game's history/states parser rejects it", "and the boot crashed), a check that fails on one"], w, h, sub="commit c62ef177a"), tag="RECORD D-06", head="T09 · 3:10–3:35 · a gate catches a fault", notes=["One invisible byte crashed the boot; the check fails on a scratch copy with a BOM, then passes."]),
    dict(img=C("docs/plans/art_first/focus_plaques_field_01.jpg"), tag="RECORD D-07", head="T10 · 3:35–3:55 · imagegen MCP", notes=["Plan, variants, validate, review, install, and the provenance line. One real run on a scratch family."]),
    dict(img=R(GLE, (0, 25, 600, 340)), tag="CAPTURE C-13/C-14 · stand-in", head="T11 · 3:55–4:10 · the game runs", notes=["Acceptance sweep grid; the historical run's end and winner; Live Tools only if the playtest used them."]),
    dict(img=lambda w, h: text_card(["Agentic HOI4 Modding \u00b7 HOI4 Agent Tools", "HOI4 Imagegen \u00b7 HOI4 Live Tools \u00b7 HOI4 Mod Setup"], w, h, sub="github.com/klimPaskov", bg=PL + "fourth_age.png"), head="T12 · 4:10–4:20 · end card", notes=["The tools and their addresses over a ZIN frame; the stream line."]),
]

if __name__ == "__main__":
    sheet("ZIN launch trailer \u00b7 The Fourth Age \u00b7 storyboard", "Storyline A (owner, answer 165), 117.2 s, cut to The Ace of Swords: every cut on a beat or an accent of the edited track (times are trailer seconds). Plates letterboxed 2.39:1; game shots full frame; CAPTURE frames are stand-ins for footage still to film.", launch, 5, 480, 270, 118, os.path.join(OUT, "storyboard_launch.jpg"), footer=music_band)
    sheet("ZIN tutorial trailer \u00b7 How ZIN was made \u00b7 storyboard", "Storyline A, about 4 min 20 s. Every frame is built from the real evidence named under it; RECORD frames are desktop recordings still to make (README section 4.2).", tutorial, 4, 560, 315, 130, os.path.join(OUT, "storyboard_tutorial.jpg"))
