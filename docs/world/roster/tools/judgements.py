"""What the builder cannot read from a chapter's tables, each with its chapter source (second pass, 22 November 2026).

Update this file when a chapter changes a strange realm, a wild realm or a renamed realm, or renames a section
heading the builder looks for.
"""

LAND_FILES = {
    "middle_lands": "middle_lands.md", "west_lands": "west_lands.md", "maelwens_isles": "maelwens_isles.md",
    "cold_lands": "cold_lands.md", "north_lands": "north_lands.md", "dark_lands": "dark_lands.md", "umbravel": "umbravel.md",
    "magical_lands": "magical_lands.md", "ember_lands": "ember_lands.md", "east_lands": "east_lands.md",
    "south_lands": "south_lands.md", "islands_of_the_south": "islands_of_the_south.md", "lands_of_the_sun": "lands_of_the_sun.md",
}

# land -> (heading regex of the realm table, a column it must have)
MASTER = {
    "middle_lands": (r"Every realm on the map", "Ruler"), "west_lands": (r"Every realm on the map", "Ruler"),
    "maelwens_isles": (r"Every realm on the map", "Ruler"),
    "cold_lands": (r"^4\. The realms", "Seat"), "north_lands": (r"^4\. The realms", "Seat"), "dark_lands": (r"^4\. The realms", "Seat"),
    "umbravel": (r"^4\. The realm$", "Seat"),
    "magical_lands": (r"Every realm", "Seat"), "ember_lands": (r"Every realm", "Seat"),
    "east_lands": (r"^6\. The realms", "Seat"), "south_lands": (r"^5\. The realms", "Seat"),
    "islands_of_the_south": (r"^5\. The realms", "Seat"), "lands_of_the_sun": (r"^5\. The realms", "Seat"),
}
RULERS = {"cold_lands": r"Rulers, tongues", "north_lands": r"Rulers, tongues", "dark_lands": r"Rulers, tongues",
          "umbravel": r"Ruler, tongue", "magical_lands": r"Rulers, houses", "ember_lands": r"Rulers, houses"}
POP_TABLES = {"magical_lands": r"Population of every realm", "ember_lands": r"Population of every realm"}
FLAGS = {
    "middle_lands": [("bullets", r"^8\. Flags"), ("blocks", None)],
    "west_lands": [("blocks", None)], "maelwens_isles": [("blocks", None)],
    "magical_lands": [("bullets", r"^8\. Flags")], "ember_lands": [("bullets", r"^8\. Flags")],
    "east_lands": [("table", r"Flags, one line")], "south_lands": [("table", r"Flags, one line")],
    "islands_of_the_south": [("table", r"Flags, one line")], "lands_of_the_sun": [("table", r"Flags, one line")],
}
# land -> (heading of the table that hands out today's states, its form)
HANDOUT = {
    "middle_lands": (r"handed out once", "by_old"), "west_lands": (r"handed out once", "by_new_counts"),
    "maelwens_isles": (r"handed out once", "by_new_counts"),
    "cold_lands": (r"Every state of the land", "by_new"), "north_lands": (r"Every state of the island", "by_new"),
    "dark_lands": (r"Every state of the land", "by_new"), "umbravel": (r"Every state of the realm", "by_new"),
    "magical_lands": (r"each handed out once", "by_new_tags"), "ember_lands": (r"each handed out once", "by_new_tags"),
    "east_lands": (r"Every state handed out", "by_old"), "south_lands": (r"Every state handed out", "by_old"),
    "islands_of_the_south": (r"Every state handed out", "by_old"), "lands_of_the_sun": (r"Every state handed out", "by_old"),
}
BEHIND = {
    "middle_lands": [("fall", r"^4\.\d+ ")],
    "west_lands": [("table", r"Fallen and releasable")], "maelwens_isles": [("table", r"Fallen and releasable")],
    "cold_lands": [("bullets", r"Fallen and releasable")], "north_lands": [("bullets", r"Fallen and releasable")],
    "dark_lands": [("bullets", r"Fallen and releasable")],
    "magical_lands": [("table", r"Fallen and releasable")], "ember_lands": [("table", r"Fallen and releasable")],
    "east_lands": [("table", r"Fallen and releasable")], "south_lands": [("table", r"Fallen and releasable")],
    "islands_of_the_south": [("table", r"Fallen and releasable")], "lands_of_the_sun": [("table", r"Fallen and releasable")],
}
STATUS_DEFAULT = {}

# strange realms: name -> (kind, source)
STRANGE = {
    "Etzurrin": ("witch-queen", "middle_lands.md 6.1"), "Rhavoth": ("barrow-king", "middle_lands.md 6.1"),
    "Wardon": ("gargoyles", "middle_lands.md 6.1"),
    "Sterr-Chalwe": ("fair folk", "west_lands.md 4.8"), "The Unrelieved": ("empty harnesses (a watch kept without men)", "west_lands.md 4.8; answer 398"), "Ulw-Moruk": ("skin-changers", "west_lands.md 4.8"),
    "Iskaklevo": ("harpies", "maelwens_isles.md 5.6"), "The Cursed Square": ("the drowned dead", "maelwens_isles.md 5.6"),
    "Seyrun": ("the Listeners (a mortal people of the glacier valleys)", "cold_lands.md 6; answer 398"),
    "Vorheul": ("frost-wights", "cold_lands.md 6"), "Ilvaro": ("storm spirit (the Wind-Wife, a Lesser Spirit)", "cold_lands.md:205, 16.3"),
    "Neelkarun": ("vampire house", "north_lands.md 5"), "Kravskar": ("raven-seer (an oracle)", "north_lands.md 5, 13.3"),
    "Veshazel": ("independent demon hall", "dark_lands.md 5"), "The Hunt of Grukzel": ("the Wild Hunt", "dark_lands.md 5"),
    "Irukir": ("dragon-keepers", "magical_lands.md 6"), "Aelisiel": ("dryads", "magical_lands.md 6"), "Filion": ("lich", "magical_lands.md 6"),
    "Taloro": ("gorgon", "ember_lands.md 6"), "Ardiru": ("fire spirits (the iruen)", "ember_lands.md 6, 14.3"),
    "Rhumarae": ("centaurs", "east_lands.md 7"), "Tholmis": ("golem-makers", "east_lands.md 7"), "Ergos": ("devils", "east_lands.md 7"),
    "Dwaarqaad": ("sphinx", "south_lands.md 6"), "Zirqaal": ("djinn court", "south_lands.md 6"),
    "Nipalawun": ("fish people", "islands_of_the_south.md 6"), "Lua": ("cyclopes", "islands_of_the_south.md 6"),
    "Laisura": ("satyrs", "lands_of_the_sun.md 6"), "Savalan": ("dream-walkers", "lands_of_the_sun.md 6"), "Dreamland": ("dream-walkers", "lands_of_the_sun.md 6"),
}
WILD_REALMS = {"Bloody Forest", "The Wild Lands", "Naghesh", "Ergos", "Zirqaal", "The Mukrom Galleries", "Seyrun", "The Unrelieved"}   # the Mukrom Galleries: a beast realm with no court, "wild" in its chapter row (magical_lands.md 3); Seyrun and the Unrelieved: one-state wild realms (answer 398)

# (land, realm) -> today's tag where the name changed; "new" where a name matches an old realm it does not continue
CONTINUES = {
    ("middle_lands", "Tezmona"): "PRL", ("middle_lands", "Dovhrim"): "KUN",
    ("west_lands", "The Ronbo"): "RNB",
    ("maelwens_isles", "Surla"): "HLN", ("maelwens_isles", "Iskaklevo"): "KTD",
    ("cold_lands", "Naepu"): "FEA", ("cold_lands", "Portogalor"): "POT", ("cold_lands", "Wonderland"): "AUT",
    ("cold_lands", "The North Yeti Lands"): "GHH", ("cold_lands", "Titanos"): "NIV",
    ("north_lands", "Silgour"): "KER",
    ("magical_lands", "Kaeraleth"): "ELL", ("magical_lands", "Lunigala"): "LCC", ("magical_lands", "Vaenrana"): "LUV",
    ("east_lands", "Kethria"): "ALR", ("east_lands", "Fosoco"): "DLB", ("east_lands", "Fladev"): "ORA",
    ("east_lands", "Halqud"): "WOQ", ("east_lands", "Nerhuus"): "PON",
    ("south_lands", "Ombarat"): "LUT",
    ("islands_of_the_south", "Lanuyo"): "ENH", ("islands_of_the_south", "Lua"): "RON",
    ("lands_of_the_sun", "Ihuj"): "IHU",
    # governed realms named in their tongue, the owner's label kept as the region's name (owner rulings 10 to 12, 22 November)
    ("middle_lands", "Corduma"): "CUR", ("middle_lands", "Baelimor"): "ANR", ("west_lands", "Gwed-Stenn"): "RNB",
    ("maelwens_isles", "Seitai"): "SEI", ("maelwens_isles", "Lyktovordai"): "LEN", ("maelwens_isles", "Kapovordai"): "WND",
    ("magical_lands", "Lyralora"): "MAG", ("magical_lands", "Ruthiana"): "LVF", ("magical_lands", "The Mushroom Forest"): "MSH",
    ("magical_lands", "Lunifaen"): "GLR", ("ember_lands", "The Nether"): "NET", ("ember_lands", "Bazgor"): "ZHA", ("ember_lands", "Nazerun"): "PUV", ("ember_lands", "Gialven"): "NAN", ("ember_lands", "Roka's Domain"): "ABY",
    ("cold_lands", "Ghaumbhu"): "YEI", ("north_lands", "Heodwa"): "HEO", ("dark_lands", "Doldes"): "DRK",
    ("dark_lands", "Mukogh"): "DAK", ("dark_lands", "Naghesh"): "WIL",
}

# tongue words -> family (frame section 3)
FAMILY = [
    (r"Common|Parimic|Hunoric|Eronolan|Novezan|Konoric|Vale|Leren|Dondric|Mirolic|Old Ainic|Ainic|plateau speech", "Ainic"),
    (r"Coldic|Gunwynic|Margic|herd speech|Boreal", "Boreal"),
    (r"Ostorothic|Kethric|Noric|Stabilic|Ambric|Alerhic|Tarkic", "Tarkic"),
    (r"Hesmic", "Hesmic (family not stated)"),
    (r"Orran", "Orran"),
    (r"Wahatic|Miaedic|Iddunic|Tumoan|Shindric|Well", "Well tongues"),
    (r"Yonic|Sidean|Ngiruwan|Long-sea|Sunfolk", "Long-sea tongues"),
    (r"Sylvan|Galic|Sunhot|Umbric|Elvish", "Elvish"),
    (r"Dwarvish|Gnomish", "Delving"),
    (r"Orcish|Goblin|cant|Camp Speech", "Orcish"),
    (r"giants|Trollish|Long Speech|Infernal|Rite-Tongue", "alone"),
]

# tables that hand out single states by id inside a count-based chapter: (land, heading, holder columns)
ID_TABLES = [
    ("middle_lands", r"Kingson's states and the Great Wall", ("Holder",)),
    ("middle_lands", r"unowned states", ("Proposed holder",)),
]
# the lead's decisions on docs/world/roster/unowned_22.md (22 November 2026): 234, 462, 2249 wild; 1689 to Shaarud; the rest as proposed
UNOWNED_OVERRIDES = {234: "wild", 462: "wild", 2249: "wild", 1689: "Shaarud"}
UNOWNED_WILD_LAND = {234: "magical_lands", 462: "magical_lands", 528: "magical_lands", 2242: "ember_lands", 2266: "ember_lands", 2249: "east_lands"}

# Owner answer 133 (22 November 2026; docs/plans/world_regions/README.md): the land regions follow the land (the Long Ice between the
# Cold and West Lands, the Wall's crest between the Middle and Magical Lands with the Mirolon peninsula in the Magical Lands, the Ember
# Lands only Vez and the Nether, the Lands of the Sun only the Sunhot mainland, the South Lands ending at the Hardtmuth crest). A realm
# written in another land's chapter keeps its text there (the lead's ruling A); build.py gives it this land after the joins, and each
# chapter names these realms in a short "answer 133" section.
LAND = {
    # south of the Long Ice (cold_lands.md)
    "worlond": "west_lands", "glimkit": "west_lands", "hozoson": "west_lands",
    # east of the Wall's crest, outside Kingson's pocket (middle_lands.md; owner answer 158, accepting the pass 13e ruling)
    "burrikkrit": "magical_lands",
    # the Mirolon peninsula, east of the Wall's south end (ember_lands.md), with Mirolon's realms behind the map
    "mirolon": "magical_lands", "halia": "magical_lands", "luminor": "magical_lands", "gelon": "magical_lands",
    "mirolon_in_the_swamp_behind": "magical_lands", "the_lake_kingdom_of_miherta_behind": "magical_lands", "fornoro_behind": "magical_lands",
    "luminor_free_behind": "magical_lands", "the_lake_march_behind": "magical_lands", "the_bent_crown_behind": "magical_lands",
    # Olen's land lies on the southern landmass (ember_lands.md)
    "olen": "south_lands",
    # east of the Hardtmuth crest (south_lands.md)
    "miaed": "east_lands", "dwaarqaad": "east_lands",
    # the Sun's island realms (lands_of_the_sun.md)
    "elvana": "islands_of_the_south", "hol": "islands_of_the_south", "soyano": "islands_of_the_south", "guuden": "islands_of_the_south",
    "north_gala_behind": "islands_of_the_south", "yala_lisi_and_ossi_luni_behind": "islands_of_the_south",
}
