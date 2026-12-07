/* Nirmaanco Motion Studio — Cartoon Shorts data.
   Fresh 5-beat scripts (35–60 words each) for the 7 starter questions.
   Facts are modest, textbook-level and uncontroversial. Where a source URL
   is needed, see assets/cartoon-sources.js — this file carries no URLs. */
(function(){
  "use strict";

  var BEAT_HINTS = {
    opening:  "Start with the question in the scene — show, don't explain yet.",
    build:    "Ask the question out loud, in Bholu's own words.",
    reaction: "A quick, funny beat — keep it short, one surprise.",
    answer:   "The one fact the viewer must remember. Say it plainly.",
    end:      "End on a smile and the takeaway, in one short line."
  };
  var BEAT_CAMERAS = {
    opening:  "Wide shot — Bholu small in the scene, key object in view.",
    build:    "Medium shot — Bholu turns to ask; key object stays in frame.",
    reaction: "Close-up — Bholu's face, big reaction, quick push-in.",
    answer:   "Medium shot — key object large in frame while Bholu explains.",
    end:      "Wide shot — Bholu waves; scene settles, takeaway on screen."
  };
  function beats(o, b, r, a, e){
    return [
      { id:"opening",  from:0,  to:3,  label:"Opening",  hint:BEAT_HINTS.opening,  camera:BEAT_CAMERAS.opening,  text:o },
      { id:"build",    from:3,  to:8,  label:"Build",    hint:BEAT_HINTS.build,    camera:BEAT_CAMERAS.build,    text:b },
      { id:"reaction", from:8,  to:11, label:"Reaction", hint:BEAT_HINTS.reaction, camera:BEAT_CAMERAS.reaction, text:r },
      { id:"answer",   from:11, to:16, label:"Answer",   hint:BEAT_HINTS.answer,   camera:BEAT_CAMERAS.answer,   text:a },
      { id:"end",      from:16, to:19, label:"End",      hint:BEAT_HINTS.end,      camera:BEAT_CAMERAS.end,      text:e }
    ];
  }

  window.CARTOON_TOPICS = [
    {
      id:"train-x",
      question:"Why do many Indian trains have a big X on the last coach?",
      answer:"The big X marks the last coach, so everyone can tell the whole train has passed safely.",
      facts:[
        "The X is painted on the rear of the last coach of the train.",
        "It lets station staff and the guard confirm the whole train has passed a point.",
        "If the X is not seen, the train may be incomplete — a coach could have detached."
      ],
      keyObject:"Big yellow X on the last coach",
      place:"platform",
      beats: beats(
        "Bholu waves at the train rolling in. At the very back, he spots a big yellow X.",
        "Why does the last coach wear an X? he asks the guard.",
        "The guard smiles. Good eyes, Bholu!",
        "The X marks the last coach. If it passes, the whole train is safe and complete.",
        "Bholu grins. X means all aboard, all safe!"
      )
    },
    {
      id:"pressure-cooker",
      question:"How does a pressure cooker know when to whistle?",
      answer:"The whistle is steam escaping when pressure inside lifts the cooker's weight.",
      facts:[
        "Water inside boils and makes steam, which builds pressure.",
        "When pressure is high enough, it lifts the small weight on the lid.",
        "Steam escapes through the gap and makes the whistling sound, then pressure drops."
      ],
      keyObject:"Pressure cooker with whistling weight",
      place:"kitchen",
      beats: beats(
        "Bholu watches the cooker on the stove. It sits quiet, then suddenly — pheeew!",
        "How does it know when to whistle? he asks Amma.",
        "Amma smiles. It doesn't know. Steam tells it.",
        "Water boils, steam builds pressure, and lifts the weight. Steam escapes — whistle!",
        "Bholu nods. Pressure up, whistle out, dinner soon!"
      )
    },
    {
      id:"track-switch",
      question:"How does a train change tracks?",
      answer:"Movable rails called points guide the train's wheels from one track to another.",
      facts:[
        "At a junction, short movable rails — points — can swing to connect a different track.",
        "The wheels follow the rails they are guided onto.",
        "Once set, the points lock so the train stays on the chosen track."
      ],
      keyObject:"Track points (switch rails)",
      place:"platform",
      beats: beats(
        "Bholu watches a train slow down. Ahead, the rails split into two paths.",
        "How does the driver choose a track? he asks the guard.",
        "The guard points. Watch the little rails move!",
        "Moving rails, called points, guide the wheels onto the other track. Then they lock.",
        "Bholu cheers. Click, and the train turns!"
      )
    },
    {
      id:"onions",
      question:"Why do onions make you cry?",
      answer:"Cutting an onion releases a gas that irritates your eyes, and tears wash it away.",
      facts:[
        "An onion's cells hold sulfur compounds.",
        "Cutting breaks the cells and releases a gas that stings the eyes.",
        "Your eyes make tears to wash the gas away."
      ],
      keyObject:"Onion and tears",
      place:"kitchen",
      beats: beats(
        "Bholu chops an onion for dinner. His eyes start to water.",
        "Why do onions make us cry? he asks Amma, blinking.",
        "Amma laughs. The onion is fighting back!",
        "Cutting frees a gas that stings your eyes. Tears wash it away.",
        "Bholu grins. Brave onion, brave tears!"
      )
    },
    {
      id:"popcorn",
      question:"How does popcorn pop?",
      answer:"Heat turns the water inside a kernel to steam; the pressure pops the shell and the starch puffs up.",
      facts:[
        "A popcorn kernel has a hard shell with a little water and starch inside.",
        "Heating turns the water to steam, and pressure builds up.",
        "The shell bursts and the soft starch expands into the fluffy popcorn."
      ],
      keyObject:"Popping popcorn kernel",
      place:"kitchen",
      beats: beats(
        "Bholu drops hard kernels into a hot pan. Pop! One jumps.",
        "How does a tiny kernel turn into a fluffy cloud? he asks.",
        "Amma smiles. Wait. It is full of secrets.",
        "Heat turns the water inside to steam. Pressure pops the shell, and the starch puffs up.",
        "Bholu laughs. Tiny kernel, big pop!"
      )
    },
    {
      id:"fireflies",
      question:"How do fireflies glow?",
      answer:"Fireflies mix chemicals with oxygen inside their bodies to make a cold light, and flash to signal each other.",
      facts:[
        "Fireflies make light with chemicals called luciferin and luciferase, plus oxygen.",
        "The light is cold — almost no heat is made.",
        "They flash in patterns to signal to other fireflies."
      ],
      keyObject:"Glowing firefly",
      place:"garden",
      beats: beats(
        "Bholu walks through the garden at night. Tiny lights blink all around.",
        "How do fireflies glow without a bulb? he whispers.",
        "A firefly blinks back. Hello, little light!",
        "Inside, two chemicals mix with air and make cold light. Fireflies flash to talk.",
        "Bholu smiles. Nature's own tiny torch!"
      )
    },
    {
      id:"noise-cancelling",
      question:"How do noise-cancelling headphones work?",
      answer:"Microphones hear outside noise, and the headphones play an opposite sound wave that cancels it out.",
      facts:[
        "Small microphones on the headphones listen to the noise around you.",
        "The headphones make a sound wave that is the opposite of that noise.",
        "The two waves cancel each other, so you hear much less noise."
      ],
      keyObject:"Noise-cancelling headphones",
      place:"street",
      beats: beats(
        "Bholu puts on big headphones. The noisy street goes quiet.",
        "How do they silence the world? he asks, amazed.",
        "His friend grins. Magic? No — clever sound!",
        "Tiny mics hear the noise, and the headphones play the opposite sound. The two cancel out.",
        "Bholu nods. Quiet, on demand!"
      )
    }
  ];

  /* Bholu — the main character. Defaults only; the page lets the user change every part. */
  window.CARTOON_CHARACTER = {
    name:"Bholu",
    role:"the curious guard",
    defaults:{
      skin:"#C68642", hat:"turban-orange", outfit:"#FFF3D6", turban:"#FF7A00",
      glasses:false, moustache:true, beard:false,
      sidekick:"billu", mood:"day", place:"platform", keySize:1.0
    },
    skins:[
      { id:"skin-1", label:"Light",  hex:"#F1C27D" },
      { id:"skin-2", label:"Tan",    hex:"#E0AC69" },
      { id:"skin-3", label:"Warm",   hex:"#C68642" },
      { id:"skin-4", label:"Deep",   hex:"#8D5524" },
      { id:"skin-5", label:"Rich",   hex:"#6B4226" },
      { id:"skin-6", label:"Fair",   hex:"#FFDBAC" }
    ],
    hats:[
      { id:"turban-orange", label:"Orange turban", hex:"#FF7A00" },
      { id:"turban-red",    label:"Red turban",    hex:"#D92B00" },
      { id:"turban-amber",  label:"Amber turban",  hex:"#FFB020" },
      { id:"cap",           label:"Guard cap",     hex:"#111111" },
      { id:"hair-spiky",    label:"Spiky hair",    hex:"#2B2B29" }
    ],
    outfits:[
      { id:"outfit-cream",  label:"Cream kurta",  hex:"#FFF3D6" },
      { id:"outfit-orange", label:"Orange kurta", hex:"#FF7A00" },
      { id:"outfit-teal",   label:"Teal kurta",   hex:"#02706B" },
      { id:"outfit-green",  label:"Green kurta",  hex:"#2E7D32" },
      { id:"outfit-blue",   label:"Blue kurta",   hex:"#1565C0" },
      { id:"outfit-red",    label:"Red kurta",    hex:"#D92B00" },
      { id:"outfit-yellow", label:"Yellow kurta", hex:"#FFB020" },
      { id:"outfit-purple", label:"Purple kurta", hex:"#6A1B9A" }
    ]
  };

  window.CARTOON_MOODS = [
    { id:"day",        label:"Day",         sky:"#BFE3F2", sky2:"#EAF7FF", ground:"#7CB342", sun:"#FFB020" },
    { id:"golden",     label:"Golden hour", sky:"#FFB37A", sky2:"#FFE3B3", ground:"#8D6E63", sun:"#FF7A00" },
    { id:"night",      label:"Night",       sky:"#1B2F6E", sky2:"#0E1B3D", ground:"#2E4A2F", sun:"#FFF3D6" }
  ];

  window.CARTOON_PLACES = [
    { id:"platform", label:"Railway platform", detail:"platform edge, rails and a train with the big X" },
    { id:"street",   label:"Town street",      detail:"street, shops and a bus stop" },
    { id:"garden",   label:"Garden & hills",   detail:"garden, trees and hills behind" },
    { id:"kitchen",  label:"Kitchen corner",   detail:"kitchen counter, stove and shelves" }
  ];

  window.CARTOON_SIDEKICKS = [
    { id:"billu",  name:"Billu the cat",    note:"orange cat, sits by Bholu's feet" },
    { id:"moti",   name:"Moti the dog",     note:"brown dog, wagging tail" },
    { id:"chunnu", name:"Chunnu the chick", note:"yellow chick, hops around" },
    { id:"none",   name:"No sidekick",      note:"Bholu alone in the scene" }
  ];
})();
