"""Shared anchor rotation for the painted men's requests (k397). Ten installed painted portraits form ten distinct pairs:
pair k is (O[k], O[(k+3) % 10]), so every portrait sits in exactly two pairs. A man takes the first pair in the rotation,
starting at his position, that no earlier man of his realm or house holds and that differs from the previous request's pair."""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
PASSED = [  # O in the order of the rotation (index: portrait)
    ("zin_aenor_hadrel", "art/source/portraits/v5/aenor_court/zin_aenor_hadrel.png"),
    ("zin_otesel_orsel", "art/source/portraits/v5/aenor_fall/zin_otesel_orsel.png"),
    ("zin_dolard_derrin", "art/source/portraits/v5/aenor_fall/zin_dolard_derrin.png"),
    ("ruler_draneras_behind", "art/source/portraits/v5/aenor_fall/ruler_draneras_behind.png"),
    ("zin_nolkesir_cormel", "art/source/portraits/v5/aenor_fall/zin_nolkesir_cormel.png"),
    ("ruler_lumesul_behind", "art/source/portraits/v5/aenor_fall/ruler_lumesul_behind.png"),
    ("zin_maelekaer_sandrel", "art/source/portraits/v5/aenor_fall/zin_maelekaer_sandrel.png"),
    ("zin_merandor_irvel", "art/source/portraits/v5/aenor_fall/zin_merandor_irvel.png"),
    ("zin_korel_lomar", "art/source/portraits/v5/aenor_fall/zin_korel_lomar.png"),
    ("zin_vurnel_halric", "art/source/portraits/v5/aenor_fall/zin_vurnel_halric.png"),
]
PAIRS = []
for k in range(10):
    a, b = PASSED[k][0], PASSED[(k + 3) % 10][0]
    PAIRS.append(((PASSED[k][0], PASSED[k][1]), (PASSED[(k + 3) % 10][0], PASSED[(k + 3) % 10][1])))


def pair_refs(k):
    return [{"path": p, "role": "style_anchor"} for _, p in PAIRS[k]]


def pick(index, group_used, prev_k):
    """index: position of the man in his set; group_used: set of pair indices used in his realm or house so far."""
    for step in range(10):
        k = (index + step) % 10
        if k not in group_used and k != prev_k:
            return k
    for step in range(10):
        k = (index + step) % 10
        if k != prev_k:
            return k
    return index % 10
