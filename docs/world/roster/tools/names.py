"""Name lists for check.py.

MYTH_AND_FICTION: proper names of real myth, religion, legend and well-known fiction and games that should not stand
as a name of a realm, people, place or person in Aoaz (the owner retired borrowed names, Q-11, Q-14, K76 to K78).
Catalogue kinds (sphinx, gorgon, dryad, satyr, cyclops) are generic words and are not listed.
RETIRED_LABELS: borrowed labels the owner himself retired (vault `09 - Development/Names and Retcons.md`; the audit
`docs/plans/audit_20261121/realms_names.md`); a leading '-' means any word with that ending.
GENERIC_WORDS: plain English words; a realm or seat name made only of them is reported as plain or generic.
"""

MYTH_AND_FICTION = {
    # Greek and Roman
    "Oneiroi": "Greek, the dream-gods", "Hesperides": "Greek, the evening nymphs", "Telchines": "Greek, the smith-daemons of Rhodes",
    "Helen": "Greek, Helen of Troy", "Elysium": "Greek", "Elysian": "Greek", "Arcadia": "Greek", "Olympus": "Greek", "Tartarus": "Greek",
    "Hades": "Greek", "Styx": "Greek", "Lethe": "Greek", "Acheron": "Greek", "Erebus": "Greek", "Hyperborea": "Greek",
    "Atlantis": "Plato", "Lemuria": "occult legend", "Morpheus": "Greek", "Hypnos": "Greek", "Thanatos": "Greek", "Nyx": "Greek",
    "Selene": "Greek", "Helios": "Greek", "Medusa": "Greek", "Minotaur": "Greek", "Typhon": "Greek", "Cerberus": "Greek",
    "Charon": "Greek", "Persephone": "Greek", "Prometheus": "Greek", "Hecate": "Greek", "Nereids": "Greek", "Oread": "Greek",
    "Dionysus": "Greek", "Bacchus": "Roman", "Titans": "Greek", "Hesperia": "Greek", "Elysion": "Greek", "Asphodel": "Greek",
    "Pandora": "Greek", "Icarus": "Greek", "Daedalus": "Greek", "Argo": "Greek", "Argonauts": "Greek", "Circe": "Greek",
    "Calypso": "Greek", "Scylla": "Greek", "Charybdis": "Greek", "Sirens": "Greek", "Muses": "Greek", "Erinyes": "Greek", "Furies": "Greek",
    # Norse, Germanic, Celtic, Slavic, Finnic
    "Asgard": "Norse", "Midgard": "Norse", "Valhalla": "Norse", "Jotunheim": "Norse", "Niflheim": "Norse", "Muspelheim": "Norse",
    "Ragnarok": "Norse", "Yggdrasil": "Norse", "Valkyrie": "Norse", "Valkyries": "Norse", "Bifrost": "Norse", "Fenrir": "Norse",
    "Odin": "Norse", "Thor": "Norse", "Loki": "Norse", "Freya": "Norse", "Baldur": "Norse", "Hel": "Norse", "Surtr": "Norse",
    "Ymir": "Norse", "Mimir": "Norse", "Norns": "Norse", "Thule": "classical legend", "Wild Hunt": "Germanic legend",
    "Avalon": "Arthurian", "Camelot": "Arthurian", "Lyonesse": "Arthurian", "Annwn": "Welsh", "Tir na nOg": "Irish", "Sidhe": "Irish",
    "Morrigan": "Irish", "Merlin": "Arthurian", "Excalibur": "Arthurian", "Ys": "Breton",
    "Mora": "Slavic, the night-spirit", "Mara": "Slavic and Buddhist", "Rusalka": "Slavic", "Koschei": "Slavic", "Perun": "Slavic",
    "Veles": "Slavic", "Pohjola": "Finnish, the Kalevala", "Tuonela": "Finnish", "Sampo": "Finnish",
    # Near East, Egypt, Abrahamic
    "Eden": "Genesis", "Sheol": "Hebrew", "Gehenna": "Hebrew", "Babel": "Genesis", "Leviathan": "Hebrew", "Behemoth": "Hebrew",
    "Nephilim": "Hebrew", "Lilith": "Hebrew", "Baal": "Canaanite", "Moloch": "Canaanite", "Belial": "Hebrew", "Asmodeus": "Hebrew",
    "Beelzebub": "Hebrew", "Lucifer": "Christian", "Abaddon": "Hebrew", "Azazel": "Hebrew", "Samael": "Hebrew", "Seraphim": "Hebrew",
    "Cherubim": "Hebrew", "Heaven": "the owner's retired label", "Inferno": "Dante", "Gilgamesh": "Mesopotamian", "Tiamat": "Mesopotamian",
    "Marduk": "Mesopotamian", "Ishtar": "Mesopotamian", "Inanna": "Mesopotamian", "Dilmun": "Mesopotamian", "Anubis": "Egyptian",
    "Osiris": "Egyptian", "Horus": "Egyptian", "Duat": "Egyptian", "Ifrit": "Arabic", "Marid": "Arabic", "Simurgh": "Persian",
    "Ahriman": "Persian", "El Dorado": "legend", "Shangri-La": "fiction", "Xanadu": "Coleridge", "Shambhala": "Tibetan",
    # Asia, Americas, Pacific
    "Meru": "Hindu", "Yama": "Hindu and Buddhist", "Naga": "Hindu", "Garuda": "Hindu", "Asura": "Hindu", "Rakshasa": "Hindu",
    "Lanka": "Ramayana", "Yomi": "Japanese", "Tengu": "Japanese", "Oni": "Japanese", "Kitsune": "Japanese", "Xibalba": "Maya",
    "Mictlan": "Aztec", "Aztlan": "Aztec", "Quetzalcoatl": "Aztec", "Hawaiki": "Polynesian", "Maui": "Polynesian", "Pele": "Hawaiian",
    "Tangaroa": "Maori",
    # fiction and games
    "Dreamland": "the owner's label, and Lovecraft's Dreamlands", "Dreamlands": "Lovecraft", "Kadath": "Lovecraft", "Ulthar": "Lovecraft",
    "Leng": "Lovecraft", "Arkham": "Lovecraft", "Narnia": "C. S. Lewis", "Calormen": "C. S. Lewis", "Gondor": "Tolkien", "Mordor": "Tolkien",
    "Rohan": "Tolkien", "Moria": "Tolkien", "Arnor": "Tolkien", "Valinor": "Tolkien", "Numenor": "Tolkien", "Isengard": "Tolkien",
    "Gondolin": "Tolkien", "Lorien": "Tolkien", "Rivendell": "Tolkien", "Shire": "Tolkien", "Eriador": "Tolkien", "Angmar": "Tolkien",
    "Mithlond": "Tolkien", "Harad": "Tolkien", "Umbar": "Tolkien", "Westeros": "Martin", "Valyria": "Martin", "Braavos": "Martin",
    "Dorne": "Martin", "Tamriel": "Elder Scrolls", "Skyrim": "Elder Scrolls", "Azeroth": "Warcraft", "Lordaeron": "Warcraft",
    "Draenor": "Warcraft", "Hyrule": "Zelda", "Wonderland": "Carroll; the owner's retired label", "Neverland": "Barrie", "Oz": "Baum",
    "Linirea": "Kingdom Rush", "Vez'nan": "Kingdom Rush", "Earthsea": "Le Guin", "Melnibone": "Moorcock", "Lankhmar": "Leiber",
    "Hyboria": "Howard", "Cimmeria": "Howard", "Stygia": "Howard", "Krynn": "Dragonlance", "Kaedwen": "Witcher", "Nilfgaard": "Witcher",
}

RETIRED_LABELS = [
    "Asgard", "Isengard", "Gondolin", "Avalon", "Heaven", "Godland", "Godson", "Godton", "the Shire", "Tol Hithi",
    "Coniferon", "Vinocorne", "Narnia", "Lorien", "Alleria", "Eindil", "Einendil", "Greenland", "Orohaf", "Hornan",
    "-waith",
]

GENERIC_WORDS = set("""
dream dreamland dreams sun sunny god gods heaven hell light lands land kingdom realm the end forest forests wood woods
isle isles island islands sea seas lake bay coast shore cape point hill hills mountain mountains vale valley plain plains
fields field march gate gates hold keep fort tower castle city town port harbour haven ford bridge cross
north south east west northern southern eastern western middle high low great little old new black white red green blue
grey gold golden silver iron stone fire ice snow frost storm wind winds dark darkness bright night day dawn dusk
cream helen sunny via good dead death demon demons devil lost wild free burning burned men man people folk
unforgivable forgiven holy saint saints moon star stars sky king kings queen crown crowns lord lords world end
""".split())

# Names the owner has ruled on: reported once as owner-ruled, never flagged (lead, 22 November 2026; answers 81 and 87)
OWNER_RULED = {
    "Mora": "his confirmed realm name",
    "Dreamland": "answers 81 and 87",
    "Sun God Land": "answers 81 and 87",
    "God Forest": "answers 81 and 87; the 'god' substring is accepted here",
    "Lands of Light": "the owner's Sunhot realm name (lead, 22 November)",
    "Wonderland": "answers 116, 294 and 404: Keep Wonderland",
}
