#!/usr/bin/env python3
"""Isla and the Song of Erid: assign every one of the 450 bee words to exactly one place
in the game: a story beat (one word spelled inside a scene) or a challenge (12 words).
Writes js/plan.js. Prints any word that is missing or used twice.
A trailing digit (\"sound2\") marks a deliberate repeat that does not count."""
import json, re, subprocess, sys, collections

root = sys.argv[1] if len(sys.argv) > 1 else "."
words = json.loads(subprocess.check_output(["node", "-e", "global.window={};require('./js/words.js');console.log(JSON.stringify(window.WORDS))"], cwd=root))

# story beats: [chapter id] -> words spelled inside story scenes
BEATS = {
  "yard": ["hypothesis", "staccato"],
  "gold": ["rendezvous", "examine"],
  "train": ["pentathlete", "precedent", "hospital"],
  "ship": ["elliptical", "sputnik", "aeolus"],
  "land": ["inanimate", "echolocation"],
  "city": ["eureka", "duende"],
  "council": ["insurrection", "fascism", "interruption"],
  "caves": ["lullaby", "psychological", "cemetery"],
  "sea": ["euphemism", "tenuous"],
  "tower": ["singularity", "dominion"],
  "return": ["polaroid", "predecessor", "disappointment"],
  "fair": ["thimble", "initiation", "convertible"],
}

C = collections.OrderedDict()
def ch(key, s): C[key] = s.split("|")

# ---- 1 HOME: spring in Scottsdale, the backyard radio dish, a song in the static
ch("yard:0", "rod|pump|paper|pennies|buttons|truck|carefully|cartridge|generator|burnished|assemblage|perpendicular")   # building the dish
ch("yard:1", "sound|voice|whistle|groan|still|darkness|megahertz|frequency|auditory|increments|calibrate|vibrometer")   # tuning the receiver
ch("yard:2", "stars|sparkle|shine|peer|riddle|remember|saxophone|a cappella|thrummed|phenomenon|enigmatic|quizzically")   # the song in the static
# ---- 2 GOLDSTONE: the giant dishes in the Mojave
ch("gold:0", "cliffs|dirt|lizard|distance|hiking|breeze|tallest|hemisphere|panoramic|approximation|sentinels|conspicuous")   # point the great dish
ch("gold:1", "fire|sweater|shivering|cloak|beans|chips|tangy|mustard|granola|tortillas|appetizing|winter")   # the campfire under the dishes
ch("gold:2", "hello|speak|friend|trouble|afraid|fear|desperate|disappear|comprehensible|despondent|unrelenting|come")   # Rocky's message
# ---- 3 ASTRONAUT SCHOOL
ch("train:0", "dive|relax|safety|nurse|illness|sick|hurt|suspension|undulating|pulmonary|electrolytes|hypothermia")   # the pool
ch("train:1", "shift|swift|ran|finish|frazzled|grumpily|bellowed|adrenaline|persistent|neurological|battalion|hurdler")   # the centrifuge (battle)
ch("train:2", "gauntlets|lapels|woven|puffy|rigid|synthetic|glamorous|modish|mascara|knit|crocheted|apprentice")   # suiting up
# ---- 4 THE STARSHIP THIMBLE
ch("ship:0", "sprout|bush|bamboo|apple|peach|ginger|mossy|arugula|juniper|forsythia|foliage|fertilizer")   # the garden
ch("ship:1", "frozen|crack|crunch|shoot|soared|shadows|sharp|beware|alabaster|cerulean|phantasmal|decisively")   # through the comet's tail (ride)
ch("ship:2", "cuddle|gentle|grandfather|holiday|december|halloween|year|settee|credenza|cottage|reassurance|indoors")   # the sleep pods
# ---- 5 ARRIVAL ON ERID
ch("land:0", "mist|steps|down|atmosphere|molten|butane|kerosene|glycerin|thermotaxis|endothermy|embankment|helium")   # the landing pad
ch("land:1", "matrilineal|compliment|laughter|jovial|company|generosity|humble|heart|truth|affinities|apologetic|diplomatically")   # Rocky's family
ch("land:2", "claws|shell|leg|body|spiders|arachnid|chitinous|sensilla|trichobothria|vibrissae|asymmetric|ototoxic")   # Tik's echo tag (battle)
# ---- 6 THE CITY OF SONG
ch("city:0", "market|business|salary|investment|subscription|cuisine|éclair|quiche|prosciutto|mayonnaise|haddock|bratwurst")   # the market of sounds
ch("city:1", "library|dictionary|alphabetical|curriculum|pamphlet|bildungsroman|truant|clever|foolish|opposite|concentrate|money")   # the school
ch("city:2", "inside|narrow|carve|chisel|mortar|palazzo|imperial|procession|parade|eponymous|embodiment|tusk")   # the first silent tower
# ---- 7 THE COUNCIL OF ELDERS
ch("council:0", "authority|legation|consulate|protectorate|territory|perimeter|permit|property|civilian|custody|reinstate|inaugurate")   # the council hall
ch("council:1", "rebuttal|versus|trenchant|snarkiness|irascibility|persnickety|fickle|prejudice|preconception|irrelevant|inferior|diffidence")   # Basalt's doubts (battle)
ch("council:2", "solidarity|integrity|segregation|boycotting|compromise|suggested|collateral|seminal|prospective|alleviate|reluctance|proclaim")   # the vote
# ---- 8 THE CRYSTAL CAVERNS
ch("caves:0", "geologist|regolith|magnesium|iridium|exploratory|cataract|reservoir|tiptoed|beneath|basement|lead|medium")   # into the deep
ch("caves:1", "organism|influenza|leprosy|arthritis|arnica|salicylic acid|spes phthisica|pathologically|innocuous|lactobacillus|carrion|sputum")   # the quiet rot
ch("caves:2", "beasts|wings|butterflies|fierce|warrior|bogong moth|mewling|piteously|wallowing|conscious|unconscious|materialize")   # the Hushwing (battle)
ch("caves:3", "shy|lovely|relief|sniffling|alive|tissues|blithely|odorant|glaucoma|optometrist|bifocals|guide")   # a lullaby for the Hushwing
# ---- 9 THE AMMONIA SEA
ch("sea:0", "barge|burlap|yarn|dangle|propeller|smoothly|stout|self-sufficient|hopped|lounge|awning|cul-de-sac")   # the sound-sail boat
ch("sea:1", "wind|spray|torrential|whale|seal|flock|marlin|porpoises|mysticetes|stomatopods|bioluminescence|kelp")   # the storm crossing (ride)
ch("sea:2", "yellow|feed|drink|newt|annelids|salamanders|lemmings|solenodon|sloth|thirsty|wetlands|oregon")   # the singing lighthouse
# ---- 10 THE GREAT TOWER
ch("tower:0", "duration|canter|sauntered|footprints|path|return|always|late|wrong|finesse|easy|stragglers")   # the climb
ch("tower:1", "acolyte|censers|frankincense|brazier|conflagration|arsonists|aphrodite|cappadocia|presbyterian|ampulla|indigo|sorceress")   # the Great Chord (battle)
ch("tower:2", "rich|good|fine|even|most|half|seventy|total|result|source|entire|morning")   # the song returns
# ---- 11 THE LONG WAY HOME
ch("return:0", "pearls|pancake|piñata|cabin|meticulous|fictitious|ridiculous|silly|annoyance|bunny|rabbit|charming")   # gifts from Erid
ch("return:1", "japanese|senegal|tripoli|eritrea|addis ababa|sierra leone|delaware|pennsylvania|gloucester|krio|amharic|earth")   # Earth listens
# ---- 12 THE SCIENCE FAIR
ch("fair:0", "dachshund|schnauzer|doberman|shar-pei|calico|quail|pheasants|chickadee|chimpanzees|albino|caesar|romerillo")   # Tik meets Earth animals
ch("fair:1", "yakuza|invite|house|mouth|tractor|lunar|elite|incident|cutlery|fundraiser|monorail|cosmodrome")   # the final bee (plus every word never spelled)

listed = []
for k, v in C.items():
    for w in v:
        listed.append((k, re.sub(r"\d+$", "", w), w))
beatw = [w for b in BEATS.values() for w in b]
used = collections.Counter([w for _, w, raw in listed if raw == w] + beatw)
wordset = set(words)
bad = [w for w in used if w not in wordset]
print("not on list:", bad)
dups = [w for w, n in used.items() if n > 1]
print("used twice:", dups)
missing = [w for w in words if w not in used]
print("missing (%d):" % len(missing), missing)

plan = collections.OrderedDict()
for k, v in C.items():
    plan[k] = [w for w in v if w in wordset and not re.search(r"\d$", w)]
tot = sum(len(v) for v in plan.values()) + len(beatw)
print("total", tot, "challenges", len(plan), "sizes", sorted(collections.Counter(len(v) for v in plan.values()).items()))
out = "// Generated by plan.py: every one of the 450 bee words has exactly one home in the game.\n"
out += "// BEATS are spelled inside story scenes; PLAN lists each challenge's own words.\n"
out += "window.PLAN = " + json.dumps(plan, ensure_ascii=False, indent=0).replace("\n", "") + ";\n"
out += "window.BEATS = " + json.dumps(BEATS, ensure_ascii=False) + ";\n"
open(root + "/js/plan.js", "w").write(out)
