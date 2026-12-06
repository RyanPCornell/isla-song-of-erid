// ============================================================================
//  ISLA AND THE SONG OF ERID: THE STORY (game 5, the sequel to the Equation)
//  Spring, after the sun came back. Rocky has gone home. Isla builds a radio
//  dish in the backyard for the science fair and hears chords in the static:
//  Rocky's planet is going quiet. Goldstone, astronaut school, the starship
//  Thimble, echo-vision on Erid, a doubtful council, the frightened Hushwing in
//  the crystal caverns, a storm on the ammonia sea, the Great Tower, and a
//  stowaway at the science fair.
//  Lines that start with "!" are story beats: one word, spelled right there.
// ============================================================================
window.STORY = (function () {
  var NAMES = {
    isla: "Isla", grace: "Dr. Grace", rocky: "Rocky", stratt: "Eva Stratt", voss: "Admiral Voss", mom: "Mom", dad: "Dad", narrator: "",
    tik: "Tik", opal: "Opal", granite: "Grandmother Granite", basalt: "Councilor Basalt", ruiz: "Dr. Ruiz", hale: "Flight Director Hale",
  };
  var COLORS = { grace: "#6ab0ff", rocky: "#ffb060", stratt: "#c8d0e0", voss: "#e8c040", tik: "#7af0d0" };
  var CHEERS = {
    grace: ["Eureka!", "Fascinating!", "Science!", "That's my apprentice!"], rocky: ["Amaze! Amaze!", "Good, good, good!", "Fist my bump!", "Small human correct!"],
    stratt: ["Acceptable.", "Good.", "Efficient.", "Correct. Obviously."], voss: ["Outstanding!", "Bravo, young lady!", "Textbook!", "Carry on!"],
    tik: ["Tik say YES!", "Loud good! No, wait. Good good!", "Isla fast!", "Again! Again!"],
  };
  var CLUES = {};
  var QUEST_INTRO = [["isla", "See the gold mark over somebody's head? That means they need a hand."], ["isla", "Helping is the best part of any adventure. Even an adventure in space."]];
  var POOLS = {};

  // ------------------------------------------------------------------ people you can talk to (by chapter)
  var MOM = { hair: "wavy", hairColor: "#5a3a22", top: "#c84a6a", eyes: "#4a6a3a", scale: 1.2 }, DAD = { hair: "messy", hairColor: "#4a3020", top: "#3a6a9a", glasses: "#2a2a2a", eyes: "#4a3a2a", scale: 1.25 };
  var RUIZ = { hair: "bun", hairColor: "#2a1a14", top: "#e8e8ec", labcoat: true, skin: "#c8946a", eyes: "#2a1a10", glasses: "#3a2a1a", scale: 1.18 };
  var NPCS = {
    yard: [
      { id: "mom", name: "Mom", model: MOM, at: [4, 7], wander: 1.5,
        lines: [["mom", "Your father has read the dish instructions four times. Upside down, twice."], ["mom", "It's nice to see the sun so bright again. I'll never complain about a hot day. Well. Not in April."], ["mom", "If you hear aliens, sweetheart, be polite."]] },
      { id: "dad", name: "Dad", model: DAD, at: [-6, 4], wander: 2, quest: "bolts",
        lines: [["dad", "An old satellite TV dish, a car battery and a radio from 1988. What could go wrong?"], ["dad", "When I was your age my science fair project was 'Does Pudding Float.' It does not."]] },
      { id: "lucy", name: "Lucy from Next Door", model: { hair: "pigtails", hairColor: "#e8c070", top: "#5ac8a0", skin: "#f0c8a8", eyes: "#3a6a8a", scale: 1.0 }, at: [9, -6], wander: 2,
        lines: [["lucy", "My science fair project is about which cereal gets soggy fastest. Spoiler: all of them."], ["lucy", "Is it true you met an alien? My brother says aliens aren't real. My brother also eats glue."]] },
    ],
    gold: [
      { id: "ruiz", name: "Dr. Ruiz", model: RUIZ, at: [6, 10], wander: 2, quest: "tumbleweeds",
        lines: [["ruiz", "Welcome to Goldstone. These dishes talk to every spacecraft humans have ever sent past the Moon."], ["ruiz", "The big one is seventy meters across. You could park twenty school buses in it. Please don't."]] },
      { id: "ben", name: "Ben the Night Tech", model: { hair: "messy", hairColor: "#1a1210", top: "#c86a2a", cap: "#2a3a5a", skin: "#6a4228", eyes: "#2a1a10", scale: 1.25 }, at: [-10, 6], wander: 1.5,
        lines: [["ben", "Night shift is the best shift. The desert goes quiet and the stars come out. It's just you and the dishes."], ["ben", "Watch out for the lizards. They like the warm concrete. They're friendly. Mostly."]] },
    ],
    train: [
      { id: "bell", name: "Coach Bell", model: { hair: "short", hairColor: "#2a1a14", top: "#2a5aa8", skin: "#8a5a3a", eyes: "#2a1a10", scale: 1.3 }, at: [8, 8], wander: 2, quest: "goggles",
        lines: [["bell", "I've trained forty astronauts. You're the first one who asked if the pool had a diving board."], ["bell", "Rule one in space: never panic. Rule two: never lose your snacks. Rule two is harder."]] },
      { id: "hale", name: "Flight Director Hale", model: { hair: "bun", hairColor: "#9a9aa0", top: "#e8e8ec", skin: "#f0d0b0", eyes: "#3a5a8a", glasses: "#1a1a1a", scale: 1.22 }, at: [-8, 2], wander: 1.5,
        lines: [["hale", "I'll be your voice from home. Every day at six, Earth time, we'll talk."], ["hale", "The starship Thimble has two gardens, one gym and exactly one bathroom. Plan accordingly."]] },
    ],
    ship: [
      { id: "hale", name: "Flight Director Hale (on the radio)", model: { hair: "bun", hairColor: "#9a9aa0", top: "#e8e8ec", skin: "#f0d0b0", eyes: "#3a5a8a", glasses: "#1a1a1a", scale: 1.22 }, at: [6, -6], wander: 0.5,
        lines: [["hale", "Thimble, this is Earth. You're the fastest humans in history. Try not to let it go to your heads."]] },
    ],
    land: [
      { id: "opal", name: "Opal", model: "opal", at: [8, 6], wander: 1.5,
        lines: [["opal", "Rocky talked about you every day. Every day! 'Small human fixed equation. Small human corrected Rocky.'"], ["opal", "Opal is Rocky's mother. Opal is not Opal's real name. Real name is a chord. Opal like Opal. Pretty."]] },
    ],
    city: [
      { id: "opal", name: "Opal", model: "opal", at: [10, 8], wander: 2, quest: "shells",
        lines: [["opal", "Market is loud today. Loud is good. Loud means towers still working, here."], ["opal", "Isla's suit makes funny squeak. Eridians hear it from far away. Very charming."]] },
      { id: "pip", name: "Pip the Vendor", model: "eridkid", at: [-12, 4], wander: 1,
        lines: [["pip", "Pip sells sound-shells! Put shell on ear, hear ocean of Erid. Very popular. Also hear Pip's sales pitch, forever."]] },
    ],
    council: [
      { id: "granite", name: "Grandmother Granite", model: "granite", at: [-6, 6], wander: 0.6,
        lines: [["granite", "Granite is oldest in family. In our families, the oldest mother decides. Granite decides Isla is welcome."], ["granite", "Basalt is not bad. Basalt is afraid. Afraid often sounds like angry, yes?"]] },
    ],
    caves: [
      { id: "flint", name: "Flint the Miner", model: "eridkid2", at: [8, 10], wander: 1.5, quest: "crystals",
        lines: [["flint", "Flint mines song-crystals. Forty years. Never heard caves so quiet. Quiet is wrong."], ["flint", "Something big lives deep down. Flint hears it breathe. Flint does not go deep down."]] },
    ],
    sea: [
      { id: "tide", name: "Captain Tide", model: "granite", at: [-8, 10], wander: 1,
        lines: [["tide", "Tide sails the ammonia sea one hundred years. Storms are worse since towers go quiet. Ships cannot hear the shore."], ["tide", "Sound-sail catches wind AND sound. Sing to it, it goes faster. Truly."]] },
    ],
    tower: [],
    return: [
      { id: "hale", name: "Flight Director Hale (on the radio)", model: { hair: "bun", hairColor: "#9a9aa0", top: "#e8e8ec", skin: "#f0d0b0", eyes: "#3a5a8a", glasses: "#1a1a1a", scale: 1.22 }, at: [6, -6], wander: 0.5,
        lines: [["hale", "Thimble, the whole planet is listening to your recording. Every radio station. My mom called me crying."]] },
    ],
    fair: [
      { id: "mom", name: "Mom", model: MOM, at: [6, 9], wander: 1.5,
        lines: [["mom", "There is an alien eating our garden hose and I have decided not to ask questions."], ["mom", "You went to another star, Isla. You're grounded until you're thirty. I'm kidding. Mostly."]] },
      { id: "dad", name: "Dad", model: DAD, at: [-7, 6], wander: 2,
        lines: [["dad", "Tik said my pancakes taste like 'warm sad paper.' I've never been so proud."], ["dad", "First prize at the science fair. Second prize: whoever's in second. They never stood a chance."]] },
      { id: "lucy", name: "Lucy from Next Door", model: { hair: "pigtails", hairColor: "#e8c070", top: "#5ac8a0", skin: "#f0c8a8", eyes: "#3a6a8a", scale: 1.0 }, at: [10, -4], wander: 2,
        lines: [["lucy", "Okay. Aliens are real. My brother still eats glue though."]] },
    ],
  };

  // ------------------------------------------------------------------ side quests: four things each, one word each
  var QUESTS = {
    bolts: { world: "yard", giver: "dad", title: "Dad's Lost Bolts", item: "bolt",
      ask: [["dad", "Champ, I dropped the four bolts that hold the dish together. They rolled into the yard somewhere. My eyes are better at finding pudding."]],
      remind: [["dad", "Four bolts. Shiny. Probably in the gravel. Possibly in the cactus. Don't check the cactus with your hands."]],
      thanks: [["dad", "All four! This dish is going to hold together through a hurricane. Which we don't get. But still."]],
      spots: [[-12, -8], [10, 10], [-4, -14], [14, -10]], reward: { favor: true } },
    tumbleweeds: { world: "gold", giver: "ruiz", title: "Dr. Ruiz's Tumbleweeds", item: "sack",
      ask: [["ruiz", "The wind blew four tumbleweeds right under the big dish. If they get stuck in the gears, we lose the signal! Could you roll them out of the way?"]],
      remind: [["ruiz", "Tumbleweeds, under the dishes. They look like big balls of brown yarn."]],
      thanks: [["ruiz", "All four! You just protected the most important radio on Earth. From weeds."]],
      spots: [[-16, -12], [14, -16], [20, 8], [-20, 10]], reward: { favor: true } },
    goggles: { world: "train", giver: "bell", title: "Coach Bell's Swim Goggles", item: "ball",
      ask: [["bell", "Four pairs of swim goggles, gone. Somebody's been hiding them. I suspect the Admiral. He hates goggles. Find them for me?"]],
      remind: [["bell", "Goggles. Four. The Admiral's been acting very innocent."]],
      thanks: [["bell", "All four! Found under the Admiral's hat? I knew it."]],
      spots: [[-14, 12], [14, 14], [-23, 2], [22, -2]], reward: { favor: true } },
    shells: { world: "city", giver: "opal", title: "Opal's Sound-Shells", item: "shell",
      ask: [["opal", "Opal dropped four sound-shells in the market crowd. They hum very small. Isla's echo-vision can see the hum."]],
      remind: [["opal", "Small humming shells. Look for little rings of light."]],
      thanks: [["opal", "All four! Opal gives one to Isla. Put on ear. Hear Erid, even on Earth."]],
      spots: [[-18, 12], [16, 16], [-6, -16], [18, -8]], reward: { favor: true } },
    crystals: { world: "caves", giver: "flint", title: "Flint's Baby Crystals", item: "note",
      ask: [["flint", "Four baby song-crystals rolled away in the dark. Without them, Flint's cart goes 'clunk' instead of 'ting.' Help Flint?"]],
      remind: [["flint", "Baby crystals glow when they hear echo-vision. Ping, and look."]],
      thanks: [["flint", "Ting! Ting ting! Flint's cart sings again. Thank you, small human."]],
      spots: [[-14, -10], [12, -14], [-10, 14], [16, 10]], reward: { favor: true } },
  };

  // ------------------------------------------------------------------ the chapters
  // plan: the challenge's words in js/plan.js. Story beats: ["!", word, who, line, goal].
  var EARTH = ["grace", "stratt", "voss"], ERID = ["grace", "stratt", "voss", "rocky", "tik"];
  var WORLDS = [
    // ================================================================= 1. THE BACKYARD
    { id: "yard", world: "yard", set: "yard", num: 1, part: "Spring", name: "A Song in the Static", blurb: "An old satellite dish, a radio from 1988, and chords where there should only be static.",
      letters: "LISTEN", color: "#ffd36b", music: "home",
      arrive: [
        ["isla", "It's spring in Scottsdale, and the sun is bright and warm again. Rocky went home to his star in March."],
        ["isla", "I wave at the sky every night anyway. He can't see it. Eridians can't see anything. But it makes me feel better."],
        ["isla", "The school science fair is in three weeks. My project: a backyard radio telescope, from an old satellite TV dish."],
        ["!", "hypothesis", "isla", "My hypothesis: if I build it right and point it at the stars, I can hear things nobody else can.", "Spell the scientist's guess!"],
        ["dad", "And my hypothesis is that we will lose at least one bolt. Let's find out!"],
      ],
      gotAll: [["isla", "L-I-S-T-E-N. That's what a radio telescope does. It listens."]],
      notYet: [["isla", "Not yet! I want to find all six letters first. L, I, S, T, E, N."]],
      stages: [
        { team: [], enc: { plan: "yard:0", type: "puzzle", title: "Building the Dish", goal: "Every word bolts one piece of the radio dish together!", done: "The dish is built!", music: "home" },
          start: [["dad", "One dish, one pole, one motor, one antenna, eleven bolts, and a manual written in four languages, none of them English."], ["isla", "We'll go piece by piece. Carefully."]],
          after: [["dad", "It's beautiful. It's enormous. The neighbors are going to ask questions."], ["isla", "Now we have to aim it. That part's math."]] },
        { team: [], enc: { type: "math", title: "Aiming the Dish", goal: "Isla works out exactly where to point the dish.", done: "Aimed at the stars!", music: "school",
            problems: [
              { q: "A full circle is <b>360</b> degrees. The dish turns a <b>quarter</b> of the way around. How many degrees?", a: 90, hint: "A quarter of 360: half of 360 is 180, and half of that." },
              { q: "Then it tips up <b>45</b> degrees, and then <b>15</b> more. How many degrees up?", a: 60, hint: "45 + 15." },
              { q: "Each click of the motor turns <b>5</b> degrees. How many clicks for <b>60</b> degrees?", a: 12, hint: "How many 5s are in 60?" },
              { q: "The dish is <b>3</b> meters across. A circle's edge is about <b>3</b> times as long as it is across. About how many meters around?", a: 9, hint: "3 times 3." },
            ] },
          start: [["isla", "To hear the sky, the dish has to point exactly the right way. Turn it, tip it, count the clicks."]],
          after: [["dad", "Aimed! Now plug it in. Stand back. Nobody touch anything wet."]] },
        { team: [], gate: true, enc: { plan: "yard:1", type: "puzzle", title: "Tuning the Receiver", goal: "Every word turns the old radio's dial one notch closer!", done: "Tuned in!", music: "web" },
          start: [["isla", "The radio is from 1988. It hisses like a grumpy cat."], ["isla", "If I turn the dial one notch at a time, the static should get quieter. Probably."]],
          after: [["isla", "Static, static, static... and then, under the static..."], ["isla", "Is that... music?"]] },
        { team: [], enc: { plan: "yard:2", type: "puzzle", title: "The Song in the Static", goal: "Every word catches one note of the song in the sky!", done: "The whole song!", music: "spooky" },
          start: [["!", "staccato", "isla", "Short, sharp notes. Plink, plink, plink. Like somebody tapping on glass.", "Spell the kind of short, sharp notes!"], ["isla", "I know those chords. I know exactly whose voice that is."]],
          after: [["isla", "It's ROCKY! Rocky is singing! From all the way across space!"], ["isla", "But it doesn't sound happy. It sounds like... like when you call somebody and you're scared."], ["mom", "Isla! The phone! It's a woman who says her name is Eva Stratt and she 'requires you immediately.'"]] },
      ],
      end: ["static"], hat: "cowboy",
    },
    // ================================================================= 2. GOLDSTONE
    { id: "gold", world: "gold", set: "gold", num: 2, part: "The Mojave", name: "Goldstone", blurb: "Giant dishes in the desert night, a campfire, and a message in base six.",
      letters: "SIGNAL", color: "#ffb060", music: "school",
      arrive: [
        ["stratt", "Isla. You heard it too. Of course you did. Only nine people on Earth heard it, and eight of them work here."],
        ["isla", "Where are we? It's the middle of the desert, and it's the middle of the night!"],
        ["stratt", "The Goldstone Deep Space Network. The biggest ears on the planet."],
        ["!", "rendezvous", "stratt", "Dr. Grace is already here. This is our rendezvous point.", "Spell the fancy word for a meeting place!"],
        ["grace", "Isla! I knew a girl with a backyard dish would hear it before the experts. Don't tell the experts I said that."],
      ],
      gotAll: [["isla", "S-I-G-N-A-L. A signal is a message that travels. Rocky's traveled a very long way."]],
      notYet: [["stratt", "Six letters, Isla. Then we decode."]],
      stages: [
        { team: ["grace", "stratt"], enc: { plan: "gold:0", type: "puzzle", title: "Point the Great Dish", goal: "Every word turns the seventy-meter dish one step toward Rocky's star!", done: "Locked on!", music: "school" },
          start: [["grace", "Rocky's message is coming from a little probe out past Jupiter. It flew here on Astrophage fuel. It's singing at us."], ["ruiz", "The big dish turns slowly. Very slowly. It weighs as much as a herd of elephants."]],
          after: [["ruiz", "Locked on! The signal's crystal clear. Well. Crystal clear chords."], ["grace", "It's long. It's going to take all night to decode. Somebody get the snacks."]] },
        { team: ["grace", "stratt"], enc: { plan: "gold:1", type: "puzzle", title: "The Campfire Under the Dishes", goal: "Every word adds something good to the midnight campfire!", done: "Warm and full!", music: "home" },
          start: [["ben", "Desert nights get cold. Freezing cold. Grab a blanket and something warm."], ["grace", "A campfire, under the biggest radios on Earth, waiting for a message from an alien. Best night of my life. Again."]],
          after: [["stratt", "The computer has finished. The message is in base six. Rocky's math."], ["isla", "Base six! Rocky counts with six. I can read that!"]] },
        { team: ["grace", "stratt"], enc: { type: "math", title: "Decode in Base Six", goal: "Isla turns Rocky's base-six numbers into ours.", done: "Decoded!", music: "web",
            problems: [
              { q: "In base six, <b>10</b> means one six and zero ones. What is that in our numbers?", a: 6, hint: "One group of six, plus nothing." },
              { q: "Base-six <b>23</b> means two sixes and three ones. What's that in our numbers?", a: 15, hint: "Two sixes is 12. Plus 3." },
              { q: "Rocky says his planet has <b>44</b> towers, in base six. Four sixes and four ones. How many towers?", a: 28, hint: "Four sixes is 24. Plus 4." },
              { q: "And <b>14</b> of them are quiet, in base six. How many quiet towers, in our numbers?", a: 10, hint: "One six and four ones: 6 + 4." },
            ] },
          start: [["isla", "Base six only uses the digits zero to five. So '10' means one six. '20' means two sixes."]],
          after: [["grace", "Twenty-eight towers. Ten of them have gone silent. That's more than a third."], ["stratt", "Then let's hear the rest of it."]] },
        { team: ["grace", "stratt"], gate: true, enc: { plan: "gold:2", type: "puzzle", title: "Rocky's Message", goal: "Every word decodes one line of Rocky's message!", done: "The whole message.", music: "goodbye" },
          start: [["!", "examine", "grace", "We have the numbers. Now we examine the words, line by line.", "Spell what scientists do with evidence!"]],
          after: [["isla", "'Erid going quiet. Towers silent. Eridians cannot hear each other across the world. Ships lost in storms. Rocky's math not enough.'"], ["isla", "'Need small human. Need Isla. Please come. Rocky friend.'"], ["stratt", "Then we go."]] },
      ],
      end: ["message"], hat: "goggles",
    },
    // ================================================================= 3. ASTRONAUT SCHOOL
    { id: "train", world: "train", set: "train", num: 3, part: "Training", name: "Astronaut School", blurb: "A giant pool, a spinning arm, and an Admiral with a whistle.",
      letters: "BRAVE", color: "#9ad8ff", music: "school",
      arrive: [
        ["stratt", "The starship Thimble leaves in six weeks. You'll train like an astronaut. Every astronaut. Even the small ones."],
        ["voss", "Good morning, recruits! Admiral Voss, your instructor! I volunteered! Personally!"],
        ["!", "pentathlete", "voss", "I was a champion pentathlete in my youth. Running, swimming, fencing, riding, shooting. Five events!", "Spell the five-event athlete!"],
        ["grace", "He's been waiting all week to say that."],
        ["!", "precedent", "voss", "There is no precedent for a nine-year-old astronaut. So we shall set one. Proudly!", "Spell the word for 'the first time something is done'!"],
      ],
      gotAll: [["isla", "B-R-A-V-E. Brave isn't not being scared. It's being scared and doing it anyway."]],
      notYet: [["voss", "Five letters, recruit! B-R-A-V-E! Chop chop!"]],
      stages: [
        { team: EARTH, enc: { plan: "train:0", type: "puzzle", title: "The Giant Pool", goal: "Floating in water is like floating in space. Every word does one practice task underwater!", done: "Underwater expert!", music: "forest" },
          start: [["!", "hospital", "grace", "First, the doctors check everybody. It's like a hospital visit, except they also ask if you get dizzy upside down.", "Spell the place with doctors and nurses!"], ["bell", "In the pool, you float, just like in space. Suit on, helmet on, and in you go."]],
          after: [["bell", "Twelve tasks underwater, zero panic. You're a natural."], ["voss", "Next: the centrifuge. Mwa-ha-ha. Sorry. I don't know why I laughed."]] },
        { team: EARTH, enc: { plan: "train:1", type: "battle", foe: "The Spinning Arm", title: "The Centrifuge", goal: "A rocket launch squishes you like a giant hand. Every word helps Isla hold steady!", done: "Isla beat the centrifuge!", music: "action" },
          start: [["bell", "The centrifuge spins you around until you feel four times heavier. That's how a launch feels."], ["isla", "Four times heavier? I'm going to feel like a grand piano."]],
          after: [["voss", "Not a single scream! I screamed. In 1987. Like a teakettle."], ["grace", "Last thing: your spacesuit. Your real one."]] },
        { team: EARTH, gate: true, enc: { plan: "train:2", type: "puzzle", title: "Suiting Up", goal: "Every word adds one piece of Isla's very own spacesuit!", done: "Isla's spacesuit is ready!", music: "show" },
          start: [["stratt", "Erid is hotter than an oven and the air would squish a car. Your suit is the most important thing you'll ever wear."], ["isla", "Can it be purple?"], ["stratt", "...It can be purple."]],
          after: [["isla", "It's purple! It has my name on it! There's a thimble patch on the shoulder!"], ["voss", "Recruit Isla. You are hereby certified for spaceflight. Don't make me cry. I will."]] },
      ],
      end: ["liftoff"], hat: "antenna",
    },
    // ================================================================= 4. THE STARSHIP THIMBLE
    { id: "ship", world: "ship", set: "ship", num: 4, part: "The Voyage", name: "The Starship Thimble", blurb: "A garden in space, a trip that's much too long, and Isla's idea: a shortcut through space.",
      letters: "VOYAGE", color: "#c8b8ff", music: "snow",
      arrive: [
        ["grace", "Welcome aboard the starship Thimble. Rocky sent us the plans. Humans built it. Xenonite hull, Astrophage engines."],
        ["!", "aeolus", "grace", "It's the great-great-grandchild of the little probe that saved our sun.", "Spell the name of that brave little probe!"],
        ["isla", "And it spins! So we can walk around instead of floating. Like a merry-go-round the size of a building."],
        ["!", "sputnik", "isla", "I brought my toy satellite. Aigerim gave it to me. It goes beep.", "Spell the very first satellite!"],
      ],
      gotAll: [["isla", "V-O-Y-A-G-E. A voyage is a trip that's too big to be just a trip."]],
      notYet: [["grace", "Six letters. The Moon is three days away. Take your time. Not too much time."]],
      stages: [
        { team: EARTH, enc: { plan: "ship:0", type: "puzzle", title: "The Garden in Space", goal: "Every word grows one plant in the starship's garden!", done: "The garden is growing!", music: "forest" },
          start: [["grace", "Fresh food for the whole trip. Plants also make air. They're the hardest-working passengers on board."], ["isla", "And the quietest."]],
          after: [["stratt", "Captain's log: the plants are thriving. The Admiral named one of them 'Gerald.'"], ["voss", "Gerald is a very good tomato."]] },
        { team: EARTH, enc: { type: "math", title: "How Long to Erid?", goal: "Isla works out how long the trip to Erid really takes.", done: "Uh oh. That's too long.", music: "snow",
            problems: [
              { q: "Erid is <b>16</b> light-years away. At top speed, the Thimble crosses <b>1</b> light-year every <b>2</b> years. How many years to get there?", a: 32, hint: "16 times 2." },
              { q: "<b>10</b> towers are silent now. The number of silent towers doubles every month. How many will be silent in <b>3</b> months?", a: 80, hint: "10, then 20, then 40, then..." },
              { q: "Erid has <b>120</b> great towers. If <b>80</b> go silent, how many are still singing?", a: 40, hint: "120 - 80." },
              { q: "Rocky's message has <b>12</b> notes for <b>12</b> beacons, spaced evenly around a circle of <b>360</b> degrees. How many degrees apart is each beacon?", a: 30, hint: "360 divided by 12." },
            ] },
          start: [["isla", "Space is big. Really, really big. Let's count how long it takes."]],
          after: [
            ["isla", "Thirty-two years. By the time we get there, every tower on Erid will be silent. We'll be way too late."],
            ["voss", "I will be extremely old. Gerald the tomato will not make it at all."],
            ["isla", "Wait. Rocky's message had twelve notes, played over and over. What if it isn't just a song? What if it's instructions?"],
            ["isla", "Look. Space is like this piece of paper. Earth is here, and Erid is way over here. But if I fold the paper, and poke my pencil straight through..."],
            ["grace", "Then the two places touch. That's a wormhole. A shortcut through space. Isla, nobody has ever made one."],
            ["isla", "Rocky's people know how. Twelve beacons in a ring, each playing one note of the chord. And it needs something big and heavy nearby to hold it steady. Like a paperweight."],
            ["isla", "The Moon! The Moon is our paperweight!"],
            ["stratt", "Change of course. We're going to the Moon. Beacons out of storage, everyone."],
            ["hale", "Thimble, Earth here. Heads up. There's a comet right between you and the Moon. Small, fast and messy."],
          ] },
        { team: EARTH, enc: { plan: "ship:1", type: "ride", title: "Through the Comet's Tail", goal: "Isla flies the Thimble! Every word steers the ship past one chunk of ice!", done: "Through the tail!", music: "action" },
          start: [["!", "elliptical", "grace", "Comets fly in long, stretched-out loops around the sun. Elliptical orbits. And this one's between us and the Moon.", "Spell the shape of a stretched-out loop!"], ["stratt", "Isla. You fly. You're the best at quick thinking on this ship."], ["voss", "I would like it noted that I am also a quick thinker. But fine."]],
          after: [["isla", "We made it! Not a single scratch!"], ["voss", "One scratch. A small one. On the Admiral. I bumped my head."]] },
        { team: EARTH, gate: true, enc: { plan: "ship:2", type: "puzzle", title: "Strap In!", goal: "The wormhole is about to open. Every word straps somebody into a jump pod!", done: "Everyone's strapped in.", music: "goodbye" },
          start: [["isla", "We're at the Moon. The twelve beacons are ready. My brain is too loud."], ["grace", "Into the jump pods, everyone. Wormholes are probably bumpy. Nobody actually knows. Nobody has ever done this."]],
          after: [["isla", "Ready, Grace. Ready, Stratt. Ready, Admiral. Ready, Gerald the tomato."], ["voss", "Gerald is ready. Gerald is a very brave tomato."], ["isla", "Okay, Rocky. Here comes your chord."]] },
      ],
      end: ["wormhole", "arrival"], hat: "space",
    },
    // ================================================================= 5. ECHO-VISION
    { id: "land", world: "erid", set: "land", num: 5, part: "Erid", name: "Echo-Vision", blurb: "A world without light, seen by sound. And an old friend, running.",
      letters: "ECHO", color: "#7af0d0", music: "erid",
      arrive: [
        ["isla", "It's dark. Really dark. Erid's air is so thick that hardly any light gets through."],
        ["grace", "Turn on your echo-vision. Your helmet turns sound into light. Every sound you make draws the world for you."],
        ["!", "echolocation", "grace", "It's how bats find their way. And dolphins. And every Eridian who ever lived.", "Spell finding things with echoes!"],
        ["rocky", "ISLA! ISLA! ROCKY HEAR ISLA SUIT SQUEAK FROM FAR AWAY! FIST MY BUMP!"],
        ["isla", "Rocky! Fist my bump!"],
      ],
      gotAll: [["isla", "E-C-H-O. Everything here is an echo. Even me."]],
      notYet: [["rocky", "Four letters! Rocky help. No. Isla find. Isla good finder."]],
      stages: [
        { team: ERID, enc: { plan: "land:0", type: "puzzle", title: "The Landing Pad", goal: "Every word sends out one ping. Light up the landing pad!", done: "The whole pad, seen by sound!", music: "erid" },
          start: [["rocky", "Ground very hot. Air very heavy. Small human suits good, question?"], ["stratt", "The suits are good. Let's see where we parked."]],
          after: [["isla", "It's beautiful. Everything glows wherever the sound goes."], ["rocky", "Now Isla meet Rocky family. Family is VERY excited. Family is VERY loud."]] },
        { team: ERID, enc: { plan: "land:1", type: "puzzle", title: "Rocky's Family", goal: "Every word is one hello in chords. Meet Rocky's whole family!", done: "Everybody said hello!", music: "home" },
          start: [["!", "inanimate", "isla", "I thought those bumpy rocks by the door were inanimate. Then they all stood up and waved.", "Spell the word for 'not alive'!"], ["opal", "Welcome! Welcome! Opal is mother of Rocky. Rocky is good son. Rocky does not clean his room."]],
          after: [["rocky", "And this is Tik. Tik is Rocky cousin. Tik is small. Tik is fast. Tik is VERY much."], ["tik", "TIK CHALLENGE SMALL HUMAN TO ECHO TAG! TIK UNDEFEATED!"]] },
        { team: ERID, gate: true, enc: { plan: "land:2", type: "battle", foe: "Tik, Echo Tag Champion", title: "Echo Tag", goal: "Tik hides, you ping! Every word finds Tik in the dark!", done: "Isla wins echo tag!", music: "show" },
          start: [["tik", "Rules! Tik hides. Isla pings. Isla finds Tik. Nobody finds Tik. Tik is best."], ["isla", "You're on."]],
          after: [["tik", "Tik is... found. Tik has never been found. Tik is... HAPPY! Isla is Tik's best friend now. Forever. Decided."], ["rocky", "Tik decide fast. Tik decide everything fast."]] },
      ],
      end: ["silence"], hat: "lion",
    },
    // ================================================================= 6. THE CITY OF SONG
    { id: "city", world: "erid", set: "city", num: 6, part: "Erid", name: "The City of Song", blurb: "A market of sounds, a school that counts in sixes, and the first silent tower.",
      letters: "TOWER", color: "#ffb060", music: "erid",
      arrive: [
        ["rocky", "Rocky city! Biggest city on Erid! Usually, very loud. Every tower sings, all day, all night. Everybody hears everybody."],
        ["isla", "But it's so quiet."],
        ["rocky", "Yes. That is problem."],
      ],
      gotAll: [["isla", "T-O-W-E-R. Five letters. Twenty-eight towers. Ten silent. Let's fix that."]],
      notYet: [["tik", "Five letters! Tik help! Tik is helping by standing here!"]],
      stages: [
        { team: ERID, enc: { plan: "city:0", type: "puzzle", title: "The Market of Sounds", goal: "Every word wakes up one market stall with a song!", done: "The market is singing!", music: "show" },
          start: [["grace", "I brought Earth food to trade. Eridians can't eat it. They just like how it sounds when you unwrap it."], ["pip", "Crinkly bag! Pip pays three sound-shells for crinkly bag!"]],
          after: [["isla", "The whole market is humming! But the hum stops right at the edge, like there's a wall."], ["rocky", "That is where the silent towers start."]] },
        { team: ERID, enc: { plan: "city:1", type: "puzzle", title: "Eridian School", goal: "Every word answers one question in Tik's class!", done: "Top of the class!", music: "school" },
          start: [["tik", "Tik's school! Tik is very good student. Tik is sometimes truant. Truant means Tik goes to the hot springs instead."], ["isla", "Tik!"], ["tik", "Only on Fridays."]],
          after: [["isla", "Wait. Your teacher just played two notes together, and they sounded perfect. Then two others, and they sounded awful."], ["isla", "Why? What's the difference?"]] },
        { team: ERID, enc: { type: "math", title: "The Secret of Harmony", goal: "Isla figures out why some notes sound good together.", done: "Harmony is math!", music: "web",
            problems: [
              { q: "A string makes a note. Cut it in <b>half</b>, and the note sounds great with the first one. If the string is <b>60</b> cm, how long is half?", a: 30, hint: "Half of 60." },
              { q: "The other good one is <b>2</b> out of every <b>3</b> parts. A <b>60</b> cm string has <b>3</b> parts of how many cm?", a: 20, hint: "60 divided by 3." },
              { q: "So <b>2</b> of those parts is how many cm?", a: 40, hint: "2 times 20." },
              { q: "Eridians count in sixes. <b>6</b> towers each sing <b>3</b> notes. How many notes in all?", a: 18, hint: "6 times 3." },
            ] },
          start: [["isla", "Notes that go together come from simple fractions. One half. Two thirds. Like magic, but it's math."]],
          after: [["!", "eureka", "isla", "That's it! The towers don't need to be LOUDER. They need to be in harmony!", "Spell what scientists shout when they figure it out!"], ["rocky", "Small human think like Eridian. Rocky always know this."]] },
        { team: ERID, gate: true, enc: { plan: "city:2", type: "puzzle", title: "The First Silent Tower", goal: "Every word rings one stone in the silent tower!", done: "The tower hums again! A little.", music: "erid" },
          start: [["!", "duende", "tik", "Tik climbs! Tik is quick! Tik is a... what does Isla call it?", "Spell Isla's word for a tiny magical trickster!"], ["isla", "A duende. A little magic trickster. That's you."], ["tik", "Tik is DUENDE!"]],
          after: [["isla", "It's humming! Just a little."], ["rocky", "Little is much. Much more than nothing."], ["stratt", "To fix all of them, we need the council's permission. The towers belong to everyone."]] },
      ],
      end: ["council"], hat: "wizard",
    },
    // ================================================================= 7. THE COUNCIL OF ELDERS
    { id: "council", world: "erid", set: "council", num: 7, part: "Erid", name: "The Council of Elders", blurb: "A great round hall, a very old grandmother, and a councilor who does not like humans.",
      letters: "VOTE", color: "#e8c040", music: "web",
      arrive: [
        ["rocky", "Council Hall. Twelve elders. They decide about towers. Rocky's grandmother Granite is one."],
        ["basalt", "Humans. Small, soft, squeaky humans. In OUR hall. Touching OUR towers."],
        ["!", "insurrection", "basalt", "Letting aliens tune the towers? That is practically an insurrection!", "Spell Basalt's word for a rebellion!"],
        ["voss", "I say. I used to sound EXACTLY like that."],
      ],
      gotAll: [["isla", "V-O-T-E. Four letters, twelve elders, one vote."]],
      notYet: [["granite", "Four letters, child. The council waits. The council is good at waiting. The council is very old."]],
      stages: [
        { team: ERID, enc: { plan: "council:0", type: "puzzle", title: "The Council Hall", goal: "Every word lights up one elder's seat!", done: "The whole council is here.", music: "web" },
          start: [["granite", "Each elder speaks for a city. Each city has its own tower. Each tower has its own song."], ["isla", "It's like a choir. A planet-sized choir."]],
          after: [["basalt", "I have heard enough! Now the council will hear MY objections!"]] },
        { team: ERID, enc: { plan: "council:1", type: "battle", foe: "Basalt's Doubts", title: "Basalt's Doubts", goal: "Basalt has a hundred objections. Every word answers one!", done: "Basalt is out of objections!", music: "action" },
          start: [["!", "interruption", "tik", "TIK HAS QUESTION! Why Basalt so grumpy? Is Basalt's shell too tight?", "Spell what Tik just did in the middle of the meeting!"], ["granite", "Tik. Hush. Let the child answer."]],
          after: [["basalt", "...You answer everything. Every single thing. You are very small, and very annoying, and very... smart."], ["isla", "Thank you. I think."]] },
        { team: ERID, gate: true, enc: { plan: "council:2", type: "puzzle", title: "The Vote", goal: "Every word wins over one more elder!", done: "The council says yes!", music: "bee" },
          start: [["!", "fascism", "isla", "On Earth, when one leader decides everything and nobody's allowed to disagree, it's called fascism. A council where everyone gets a voice is better. Even Basalt's voice.", "Spell the word for one leader deciding everything!"], ["granite", "Then let the council vote."]],
          after: [["granite", "Twelve elders. Twelve yes. Even Basalt."], ["basalt", "I voted yes because the towers need fixing. Not because I like you. ...I like you a little."], ["granite", "The trouble starts deep in the Crystal Caverns. That is where the silence comes from."]] },
      ],
      end: ["descent"], hat: "goldcrown",
    },
    // ================================================================= 8. THE CRYSTAL CAVERNS
    { id: "caves", world: "caves", set: "caves", num: 8, part: "Deep Erid", name: "The Crystal Caverns", blurb: "Glowing crystals, a gray crust that eats sound, and something very big, breathing.",
      letters: "LISTEN", color: "#c8a8ff", music: "spooky",
      arrive: [
        ["isla", "The crystals down here are as tall as houses. They're where the towers' songs come from."],
        ["rocky", "But look. Gray. Gray crust on everything. The Hush. Crust eats sound. Crystal cannot sing through it."],
        ["!", "cemetery", "flint", "Old crystals rest deep down here, in the crystal cemetery. Now even they are quiet.", "Spell the resting place!"],
      ],
      gotAll: [["isla", "L-I-S-T-E-N. Again. Listening is the whole trick, isn't it?"]],
      notYet: [["isla", "Six letters first. And let's be quiet. Something down here is listening."]],
      stages: [
        { team: ERID, enc: { plan: "caves:0", type: "puzzle", title: "Into the Deep", goal: "Every word pings one lantern-crystal down the dark tunnel!", done: "All the way down!", music: "spooky" },
          start: [["flint", "Flint mines here. Forty years. Never this quiet."], ["tik", "Tik is not scared. Tik is just walking very close to Isla. For Isla's safety."]],
          after: [["isla", "The crust is thickest here. It's like... it's piled up on purpose."]] },
        { team: ERID, enc: { plan: "caves:1", type: "puzzle", title: "The Quiet Rot", goal: "Every word cleans one crystal. Look closely at the crust!", done: "Clean crystals, and a clue!", music: "web" },
          start: [["grace", "Is it a sickness? A fungus? Let's study it. Scrape, look, scrape, look."]],
          after: [["grace", "It's not alive at all. It's dust. Soft, silvery dust. From... wings?"], ["isla", "Wing scales. Like a moth. A really, really big moth."], ["tik", "Tik does not like 'really, really big.'"]] },
        { team: ERID, enc: { plan: "caves:2", type: "battle", foe: "The Frightened Hushwing", title: "The Hushwing", goal: "It's not attacking. It's scared! Every word sends a soft, gentle chord to calm it down!", done: "The Hushwing is calm.", music: "spooky" },
          start: [["isla", "It's HUGE. And it's covering its ears. It's... it's hurting."], ["rocky", "Towers too loud, for years. Eridians turn towers up, up, up, to hear far. Too loud for Hushwing."], ["!", "psychological", "grace", "It's not angry, it's frightened. When something's that scared, you can't fight it. You calm it.", "Spell the word about how minds feel!"]],
          after: [["isla", "There are babies! Little Hushwings, in a nest! She covered the crystals to keep the noise away from her babies!"], ["granite", "We were too loud. All of us. For a very long time."]] },
        { team: ERID, gate: true, enc: { plan: "caves:3", type: "puzzle", title: "A Lullaby for the Hushwing", goal: "Every word sings one soft line of a lullaby!", done: "The babies are asleep.", music: "goodbye" },
          start: [["!", "lullaby", "isla", "Mom used to sing me a song when I couldn't sleep. Soft and slow. Maybe Hushwings like them too.", "Spell the sleepy song!"]],
          after: [["isla", "She's letting us go. She's not covering the crystals anymore."], ["isla", "If the towers sing in harmony instead of LOUD, they can carry farther and still be gentle. Everybody wins."], ["rocky", "Then we tune Great Tower. Center of the world. Across the ammonia sea."]] },
      ],
      end: ["hushwing"], hat: "leafcrown",
    },
    // ================================================================= 9. THE AMMONIA SEA
    { id: "sea", world: "sea", set: "sea", num: 9, part: "The Sea", name: "The Ammonia Sea", blurb: "A boat with sails that catch sound, a storm, and a lighthouse that sings.",
      letters: "SAIL", color: "#7ab8ff", music: "forest",
      arrive: [
        ["isla", "A whole sea, but not water. Ammonia, glowing where the waves crash."],
        ["tide", "Captain Tide. One hundred years on this sea. The Great Tower is on the island, far across. Three days by sound-sail."],
        ["!", "euphemism", "voss", "The forecast says 'a little weather.' That is a euphemism. It means a very big storm.", "Spell the polite word for something worse!"],
      ],
      gotAll: [["isla", "S-A-I-L. Let's go!"]],
      notYet: [["tide", "Four letters before we sail. Old sailor rule."]],
      stages: [
        { team: ERID, enc: { plan: "sea:0", type: "puzzle", title: "The Sound-Sail Boat", goal: "Every word adds one piece to the boat!", done: "Ready to sail!", music: "home" },
          start: [["tide", "Sound-sail is woven from crystal threads. Catches wind. Catches song. Sing to it, it goes faster."], ["tik", "Tik will sing ALL THE WAY."], ["stratt", "...All the way?"]],
          after: [["tide", "Good boat. Strong boat. Here comes the 'little weather.'"]] },
        { team: ERID, enc: { plan: "sea:1", type: "ride", title: "The Storm Crossing", goal: "Isla steers through the storm! Every word catches one gust in the sound-sail!", done: "Through the storm!", music: "action" },
          start: [["!", "tenuous", "grace", "Our hold on this boat is very tenuous right now! Hold on to something!", "Spell the word for 'weak and wobbly'!"], ["tide", "Small human steers! Tide trusts small human!"]],
          after: [["tide", "One hundred years. Never sailed through a storm like that. Never with a human driving."], ["isla", "Look! A lighthouse! But it's dark."]] },
        { team: ERID, gate: true, enc: { plan: "sea:2", type: "puzzle", title: "The Singing Lighthouse", goal: "Every word wakes up one ring of the lighthouse's song!", done: "The lighthouse sings!", music: "bee" },
          start: [["tide", "Lighthouse sings so ships can find shore. Quiet for one year. One year of lost ships."]],
          after: [["tide", "It sings! Every ship on the sea can hear it now!"], ["isla", "And there it is. The Great Tower."]] },
      ],
      end: ["storm"], hat: "pilgrim",
    },
    // ================================================================= 10. THE GREAT TOWER
    { id: "tower", world: "sea", set: "tower", num: 10, part: "The Tower", name: "The Great Tower", blurb: "A thousand steps, the oldest crystal on Erid, and the Great Chord.",
      letters: "HARMONY", color: "#ffe68a", music: "erid",
      arrive: [
        ["rocky", "Great Tower. Oldest on Erid. Every tower listens to it. When it sings right, all towers sing right."],
        ["!", "dominion", "basalt", "The whole dominion of Erid depends on this tower. Every city. Every Eridian.", "Spell the word for a whole realm!"],
        ["isla", "Councilor Basalt! You came!"],
        ["basalt", "I came to make sure you do it correctly. Also I wanted to watch."],
      ],
      gotAll: [["isla", "H-A-R-M-O-N-Y. Seven letters. Like seven notes in a scale."]],
      notYet: [["granite", "Seven letters, child. Harmony is never in a hurry."]],
      stages: [
        { team: ERID, enc: { plan: "tower:0", type: "puzzle", title: "The Climb", goal: "Every word climbs one flight of the Great Tower!", done: "At the top!", music: "erid" },
          start: [["tik", "One thousand steps! Tik will count! One, two, three, many, many, many..."]],
          after: [["isla", "The great crystal. It's as big as our whole house. And covered in gray crust."]] },
        { team: ERID, enc: { type: "math", title: "The Harmony Equation", goal: "Isla works out the notes for the Great Chord.", done: "The chord is ready!", music: "web",
            problems: [
              { q: "The Great Crystal hums at <b>120</b> beats. Half as long a crystal hums twice as fast. How many beats?", a: 240, hint: "Twice 120." },
              { q: "Another crystal hums at <b>3</b> beats for every <b>2</b> of the first. If the first hums <b>120</b>, the second hums how many?", a: 180, hint: "120 split into 2 parts is 60 each. 3 parts of 60." },
              { q: "Before, each tower shouted at loudness <b>60</b>. In harmony, it only needs one sixth as much. What is <b>60</b> divided by <b>6</b>?", a: 10, hint: "How many 6s are in 60?" },
              { q: "Isla, Rocky, Tik, Grace, Stratt and Voss each sing <b>2</b> notes. How many notes in the Great Chord?", a: 12, hint: "6 singers times 2 notes." },
            ] },
          start: [["isla", "One half, two thirds. Twice as fast, three for two. The same fractions as Tik's classroom."], ["!", "singularity", "grace", "One chord, sung right, at one single point. A kind of singularity of song.", "Spell the word for one single special point!"]],
          after: [["isla", "Everybody take a note. On three. One... two..."]] },
        { team: ERID, enc: { plan: "tower:1", type: "battle", foe: "The Great Crust", title: "The Great Chord", goal: "Every word rings the Great Chord! Crack the crust off the Great Crystal!", done: "The crust is gone!", music: "action" },
          start: [["rocky", "Everybody sing! Not loud! RIGHT!"], ["voss", "I have trained my whole life for this. Mostly in the shower."]],
          after: [["isla", "It's cracking! The crust is falling away like snow!"]] },
        { team: ERID, gate: true, enc: { plan: "tower:2", type: "puzzle", title: "The Song Returns", goal: "Every word lights one more tower across Erid!", done: "Every tower sings!", music: "bee" },
          start: [["isla", "Now the Great Tower sings to the others. Listen. One by one..."]],
          after: [["rocky", "Rocky hear the north city. Rocky hear the south sea. Rocky hear EVERYBODY."], ["granite", "Erid is not quiet anymore. Erid is singing. Softly. Rightly."]] },
      ],
      end: ["song"], hat: "laurel",
    },
    // ================================================================= 11. THE LONG WAY HOME
    { id: "return", world: "ship", set: "return", num: 11, part: "Home", name: "The Long Way Home", blurb: "Goodbye gifts, a Polaroid, and a very suspicious crate.",
      letters: "HOME", color: "#ff9ad0", music: "goodbye",
      arrive: [
        ["isla", "We're going home. I don't know if I want to laugh or cry."],
        ["!", "disappointment", "isla", "Leaving Rocky again feels like a big gray disappointment. But a happy one, somehow.", "Spell the heavy, sad feeling!"],
        ["grace", "That's how you know it was a good adventure."],
        ["stratt", "The Eridian towers are singing our chord now, so the wormhole is still open. One more bumpy ride and we're home."],
      ],
      gotAll: [["isla", "H-O-M-E. Four letters. My favorite four letters."]],
      notYet: [["isla", "Four letters first. H, O, M, E."]],
      stages: [
        { team: EARTH, enc: { plan: "return:0", type: "puzzle", title: "Goodbye Gifts", goal: "Every word unwraps one gift from Erid!", done: "So many gifts!", music: "show" },
          start: [["!", "polaroid", "isla", "Before we left, we took a Polaroid. Rocky didn't know where to look, so he looked everywhere.", "Spell the instant camera photo!"], ["grace", "The Eridians packed us a crate of gifts. A big one. A very big crate."]],
          after: [["voss", "Is it just me, or did that crate just... giggle?"], ["tik", "...Crates do not giggle."], ["isla", "TIK?!"]] },
        { team: EARTH, gate: true, enc: { plan: "return:1", type: "puzzle", title: "Earth Listens", goal: "Every word tunes the radio to one more place on Earth listening to the song!", done: "The whole world heard it.", music: "bee" },
          start: [["tik", "Tik asked Granite! Granite said yes! Tik is ex-change stu-dent. Tik goes to science fair!"], ["hale", "Thimble, Earth here. We played your recording of Erid's song on the radio. Everywhere. Listen to this."]],
          after: [["isla", "The whole world heard Erid sing."], ["!", "predecessor", "stratt", "Someday a girl like you will look at that Polaroid and know you were her predecessor. The first. Then she'll go even farther.", "Spell the one who came before!"]] },
      ],
      end: ["homecoming"], hat: "baker",
    },
    // ================================================================= 12. THE SCIENCE FAIR
    { id: "fair", world: "yard", set: "fair", num: 12, part: "Finale", finale: true, name: "The Science Fair", blurb: "A backyard science fair, an alien exchange student, and the last words of all.",
      letters: "FRIENDS", color: "#ff7ab8", music: "show",
      arrive: [
        ["isla", "The science fair is in our cul-de-sac this year. Everyone's here. Including an alien."],
        ["!", "convertible", "voss", "Admiral Voss, arriving in a shiny black convertible! For the science fair! I bought a ribbon!", "Spell the car with a roof that comes off!"],
        ["tik", "Tik loves Earth. Earth is SO BRIGHT. Earth has dogs."],
      ],
      gotAll: [["isla", "F-R-I-E-N-D-S. The best equation I know."]],
      notYet: [["isla", "Seven letters! Then the last bee of all."]],
      stages: [
        { team: ["grace", "stratt", "voss", "tik"], enc: { plan: "fair:0", type: "puzzle", title: "Tik Meets Earth Animals", goal: "Every word introduces Tik to one Earth animal!", done: "Tik loves them all!", music: "show" },
          start: [["tik", "Furry! Furry rock with legs! What is THIS one?"], ["isla", "That's a dog, Tik. Want to meet every pet on the street?"]],
          after: [["tik", "Tik has chosen. Tik's favorite is the dachshund. Long dog. Efficient design. Rocky was right."]] },
        { team: ["grace", "stratt", "voss", "tik"], enc: { plan: "fair:1", unseen: 16, type: "puzzle", title: "The Last Bee", goal: "The science fair's spelling bee: every word you haven't spelled yet, plus a few favorites!", done: "Isla wins the science fair!", music: "bee" },
          start: [["!", "thimble", "isla", "My silver thimble, for luck. It went to Erid and back.", "Spell the lucky charm!"], ["stratt", "The judges have asked for a spelling bee as a tie-breaker. I may have suggested it."], ["!", "initiation", "grace", "Consider it your initiation into the Interplanetary Science Club. Membership: four humans and two Eridians.", "Spell the welcoming ceremony!"]],
          after: [["stratt", "First prize: Isla. For hearing a song across the stars, and answering it."], ["tik", "Tik won 'most different.' Tik is very proud."]] },
      ],
      end: ["finale"], hat: "flowercrown",
    },
  ];

  // ------------------------------------------------------------------ cutscene captions
  var CINE = {
    intro: [
      "In March, Rocky went home. His ship lifted off with a roar and a cloud of steam, and Isla waved until it was a tiny light.",
      "The sun was bright again. The cactus bloomed. Everybody said the world was saved.",
      "But far beyond Jupiter, a little probe from Erid was falling toward the Sun, singing the whole way.",
      "And in Scottsdale, a girl with a backyard full of radio parts was getting ready to listen.",
    ],
    static: [
      "That night, the old dish turned slowly toward the stars.",
      "And through the hiss of the static, the song came clearer: chords, rising and falling, like somebody calling across a very big room.",
      "Then the phone rang. And then the helicopter landed in the cul-de-sac. The neighbors definitely had questions now.",
    ],
    message: [
      "At dawn, the decoded message played through the giant dish's speakers. Rocky's voice. Then sounds of Erid itself.",
      "Erid is a world without light. Eridians see with sound. Tall crystal towers carry their songs all the way around the planet.",
      "But one by one, the towers had gone gray and quiet. Cities could not hear each other. Ships were lost in the storms.",
      "\"We have a ship,\" said Stratt. \"Rocky sent the plans a year ago. We built it, just in case.\"",
    ],
    liftoff: [
      "Six weeks later, the shuttle roared up into the sky on a column of fire.",
      "In orbit, the starship Thimble was waiting: a silver ring spinning around a long hull, with a thimble painted on the side.",
      "The Astrophage engines lit with a flash brighter than the sun. And Earth fell away behind them.",
    ],
    wormhole: [
      "The Thimble slowed to a stop beside the Moon. One by one, twelve Xenonite beacons floated out and spread into a perfect ring.",
      "Then Isla played Rocky's chord: the twelve notes from his message. Each beacon answered with a note of its own.",
      "Space folded. In the middle of the ring, a glowing sphere appeared, like a soap bubble made of somewhere else.",
      "Inside the bubble were stars from a different sky, and a faint amber glow. \"Is it supposed to look like that?\" asked Voss. \"Nobody knows what it's supposed to look like,\" said Grace.",
      "\"Hold on to something,\" said Stratt. And the Thimble dove straight in.",
      "Everything stretched. Stars became ribbons, the ribbons became rivers of color, and the whole ship rang like a bell.",
      "Inside, the walls glowed every color at once. The Admiral held on to Gerald the tomato. Isla held on to Rocky's chord, humming it over and over.",
      "Then, far ahead, a tiny point of amber light. It grew, and grew, and grew...",
      "...and the Thimble burst out into a different sky. A dim orange star. And a huge amber planet, wrapped in clouds.",
      "Erid. Sixteen light-years from home, in about eleven minutes.",
    ],
    arrival: [
      "The Thimble's lander dropped down into the clouds. Hotter. Thicker. Darker.",
      "Then there was no light at all. Isla switched on her echo-vision.",
      "And the world appeared in rings of light, one sound at a time.",
    ],
    silence: [
      "Rocky led them to the edge of the city, where the great towers stood.",
      "One tower sang, low and warm. The next one only crackled. The next was silent, gray as ash.",
      "\"Ten towers,\" said Rocky. \"Last month, five. Next month, maybe twenty.\"",
    ],
    council: [
      "The council met in a great round hall carved from one enormous stone.",
      "Twelve elders, the oldest Eridians on the planet, hummed as the humans walked in. Most of the hums were friendly. One was not.",
    ],
    descent: [
      "The way to the Crystal Caverns was a long spiral path, down and down into the warm dark.",
      "The deeper they went, the quieter it got. Even their footsteps sounded small.",
      "And somewhere far below, something enormous was breathing.",
    ],
    hushwing: [
      "The Hushwing settled her great silver wings over her nest, and the babies stopped trembling.",
      "Without the noise, she didn't need the crust anymore. Little by little, the crystals began to glow.",
      "\"We'll make the towers sing softer,\" Isla whispered. \"I promise.\"",
    ],
    storm: [
      "The storm hit at the middle of the sea: waves of glowing ammonia, wind like a freight train, and thunder Isla could feel in her bones.",
      "Lightning lit the sky, and for one moment Isla saw everything with real light: the boat, the waves, and Tik, singing at the top of his lungs.",
      "Then the sound-sail caught the song, and the boat leapt forward like it had wings.",
    ],
    song: [
      "The Great Chord rang out across the island. The crust fell from the Great Crystal like snow.",
      "Then the Great Tower sang, softly and perfectly, and far away another tower answered. Then another. Then another.",
      "All over Erid, cities heard each other again. Ships heard the shore. Families heard each other's voices.",
      "And in her helmet, Isla saw the whole planet light up in rings of song.",
    ],
    homecoming: [
      "One more bumpy ride through the wormhole, and the Thimble's lander came down in the desert outside Scottsdale, kicking up a cloud of red dust.",
      "Mom and Dad were waiting. So was half the neighborhood. So was a news van. Possibly two.",
      "Tik stepped out, looked at the blue sky and the bright sun, and screamed with joy. Everyone covered their ears. It was worth it.",
    ],
    finale: [
      "That evening, the whole team gathered in the backyard for one more Polaroid: Isla, Grace, Stratt, the Admiral, Tik, and Mom and Dad squeezing in at the edge.",
      "Rocky couldn't come. But at exactly eight o'clock, the old dish in the backyard turned toward the stars, and a song came through the static.",
      "It was Rocky, and a whole planet of voices behind him, singing in harmony.",
      "Isla taped the Polaroid next to the first one, on the cover of her math notebook. There was still plenty of room.",
    ],
  };
  var SCENES = [["intro", "Rocky Goes Home"], ["static", "A Song in the Static"], ["message", "The Message"], ["liftoff", "Liftoff"], ["wormhole", "The Wormhole"], ["arrival", "Echo-Vision"], ["silence", "The Silent Towers"],
    ["council", "The Council"], ["descent", "Into the Caverns"], ["hushwing", "The Hushwing's Nest"], ["storm", "The Storm"], ["song", "The Song of Erid"], ["homecoming", "Homecoming"], ["finale", "One More Polaroid"]];
  var CATCH = {};

  // everyone you can talk to gets a name for the dialog box
  Object.keys(NPCS).forEach(function (w) { NPCS[w].forEach(function (n) { if (!NAMES[n.id]) NAMES[n.id] = n.name; }); });
  return { WORLDS: WORLDS, NAMES: NAMES, COLORS: COLORS, CHEERS: CHEERS, CLUES: CLUES, POOLS: POOLS, NPCS: NPCS, QUESTS: QUESTS, QUEST_INTRO: QUEST_INTRO, CINE: CINE, SCENES: SCENES, CATCH: CATCH };
})();

// Spelling-bee words, wherever they turn up in the story, are shown bigger, bold and in colour.
window.beeHTML = (function () {
  var one = {}, multi = [];
  [].concat(TIERS.one, TIERS.two, TIERS.three).forEach(function (w) { w = w.toLowerCase().trim(); if (/\s/.test(w)) multi.push(w); else one[w] = true; });
  multi.sort(function (a, b) { return b.length - a.length; });
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  return function (text) {
    var s = esc(String(text)), marks = [];
    multi.forEach(function (ph) { var re = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + ph.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-zÀ-ÿ])", "gi"); s = s.replace(re, function (m, pre, w) { marks.push(w); return pre + "\u0001" + (marks.length - 1) + "\u0002"; }); });
    s = s.replace(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'\-]*/g, function (w) { var k = w.toLowerCase(); if (one[k]) return '<span class="bee">' + w + "</span>"; if (/'s$/.test(k) && one[k.slice(0, -2)]) return '<span class="bee">' + w.slice(0, -2) + "</span>" + w.slice(-2); return w; });
    return s.replace(/\u0001(\d+)\u0002/g, function (m, i) { return '<span class="bee">' + marks[+i] + "</span>"; });
  };
})();
