// Five handcrafted chapters for Agni Step — Siege of Suryagarh
// World coordinates: Y increases downward. Safe ground baseline ~ y=560..620.

// Overarching campaign prologue shown before Chapter I when beginning a journey
const PROLOGUE_SCENES = [
  {
    speaker: "Story · Part 1",
    speakerHi: "कहानी · भाग 1",
    title: "The Fort Goes Dark",
    titleHi: "किले में अंधेरा",
    portrait: "beacon",
    text: "For many years, the fire lamp on top of Suryagarh fort brought peace to the kingdom. Tonight, General Rao Vikram turned against the king. He locked the gates and put Maharaja Surya Dev in prison.",
    textHi: "कई सालों तक सूर्यगढ़ किले के ऊपर जलने वाली आग ने पूरे राज्य में शांति रखी। आज रात सेनापति राव विक्रम ने धोखा दिया। उसने सारे दरवाजे बंद कर दिए और महाराजा सूर्यदेव को जेल में डाल दिया।",
    quote: "“If the top lamp goes dark, the whole kingdom loses hope.”",
    quoteHi: "“जब ऊपर वाला दिया बुझ जाता है, तो पूरा राज्य उम्मीद खो देता है।”",
  },
  {
    speaker: "Story · Part 2",
    speakerHi: "कहानी · भाग 2",
    title: "Tara's Mission",
    titleHi: "तारा का काम",
    portrait: "tara",
    text: "Before he was caught, the Maharaja gave Tara a special fire dagger called the Agni Kataar. With it, she can dash fast and block arrows. Her goal is simple: reach the mirror palace and light the big signal fire.",
    textHi: "पकड़े जाने से पहले महाराजा ने तारा को एक खास आग वाली कटार दी। इससे वह बहुत तेज भाग सकती है और तीर रोक सकती है। उसका काम साफ है। उसे शीश महल पहुँचकर बड़ी आग जलानी है।",
    quote: "“Light the fire at the top, and help will come.”",
    quoteHi: "“ऊपर की आग जला दो, तो मदद जरूर आएगी।”",
  },
  {
    speaker: "Rao Vikram",
    speakerHi: "राव विक्रम",
    title: "Five Hard Stages",
    titleHi: "पाँच कठिन रास्ते",
    portrait: "vikram",
    text: "Rao Vikram sent guards to watch every street, well, and roof. He wants to stop Tara before morning. You must run, jump, and fight through all five parts of the fort to save the king.",
    textHi: "राव विक्रम ने हर गली, बावड़ी और छत पर अपने सिपाही खड़े कर दिए हैं। वह सुबह से पहले तारा को रोकना चाहता है। राजा को बचाने के लिए तुम्हें किले के पाँचों हिस्से पार करने होंगे।",
    quote: "“No one gets past my guards tonight.”",
    quoteHi: "“आज रात कोई भी मेरे सिपाहियों को पार नहीं कर पाएगा।”",
  },
];

const CHAPTERS = [
  // =========================================================================
  // CHAPTER I — THE OLD BAZAAR
  // =========================================================================
  {
    id: 0,
    numeral: "I",
    shortName: "I · Bazaar",
    title: "The Old Bazaar",
    difficulty: "Initiates",
    brutal: false,
    theme: "bazaar",
    storyIntro:
      "At dusk the rebel commander Rao Vikram sealed the gates of Suryagarh. While soldiers patrol the lantern-lit bazaar below, royal messenger Tara slips across the silk awnings to carry the Maharaja's decree toward the palace fort.",
    storyQuote: "“When the streets close to honest feet, the rooftops remember how to run.”",
    storyScenes: [
      {
        speaker: "Chapter 1 · Old Bazaar",
        speakerHi: "अध्याय 1 · पुराना बाज़ार",
        title: "Guards in the Market",
        titleHi: "बाज़ार में सिपाही",
        portrait: "sipahi",
        text: "The busy spice market is now blocked by guards. Vikram's soldiers are looking for Tara everywhere. They know she is carrying the king's message.",
        textHi: "भीड़ वाला मसाला बाज़ार अब सिपाहियों ने बंद कर दिया है। विक्रम के सैनिक हर जगह तारा को ढूँढ रहे हैं। वे जानते हैं कि उसके पास राजा का संदेश है।",
        quote: "“Check every shop! Find the girl in the orange scarf!”",
        quoteHi: "“हर दुकान देखो। नारंगी दुपट्टे वाली लड़की को पकड़ो।”",
      },
      {
        speaker: "Tara",
        speakerHi: "तारा",
        title: "Run the Rooftops",
        titleHi: "छतों से निकलो",
        portrait: "tara",
        text: "The street is too dangerous right now. Use the soft cloth roofs to jump high, stay above the guards, and reach the gate to Chand Stepwell.",
        textHi: "नीचे की सड़क अभी बहुत खतरनाक है। कपड़े की छतों से ऊँची छलांग लगाओ, सिपाहियों से बचकर आगे बढ़ो, और चाँद बावड़ी के दरवाजे तक पहुँचो।",
        quote: "“When the road is blocked, take the rooftops.”",
        quoteHi: "“जब सड़क बंद हो, तो छतों का रास्ता लो।”",
      },
    ],
    storyOutro:
      "You made it past the market guards. The gate shuts behind you, and the rainy stairs of Chand Stepwell lie ahead.",
    storyOutroHi:
      "तुम बाज़ार के सिपाहियों से बच निकली हो। पीछे दरवाजा बंद हो गया है। अब आगे चाँद बावड़ी की बारिश भरी सीढ़ियाँ हैं।",
    width: 2880,
    height: 820,
    spawn: { x: 80, y: 500 },
    goal: { x: 2740, y: 340 },
    wind: { x: 0, y: 0 },
    rain: 0,
    lightning: false,
    platforms: [
      // Starting terrace
      { x: -80, y: 560, w: 380, h: 280, kind: "sandstone" },
      // Low step with first sipahi
      { x: 350, y: 520, w: 280, h: 320, kind: "sandstone" },
      // First silk awning (bouncy!)
      { x: 690, y: 540, w: 130, h: 26, kind: "awning" },
      // Raised stall roof
      { x: 870, y: 400, w: 260, h: 40, kind: "wood" },
      { x: 910, y: 440, w: 18, h: 400, kind: "pillar" },
      { x: 1080, y: 440, w: 18, h: 400, kind: "pillar" },
      // High bonus shelf for Lore Shard #1
      { x: 940, y: 255, w: 130, h: 22, kind: "wood" },
      // Mid courtyard
      { x: 1200, y: 500, w: 340, h: 340, kind: "sandstone" },
      // Wall-jump alley
      { x: 1620, y: 470, w: 140, h: 360, kind: "sandstone" },
      { x: 1820, y: 280, w: 46, h: 260, kind: "wall" },
      { x: 1990, y: 390, w: 220, h: 440, kind: "sandstone" },
      // Crumbling market bridge
      { x: 2270, y: 410, w: 96, h: 24, kind: "crumble" },
      { x: 2420, y: 390, w: 96, h: 24, kind: "crumble" },
      // Final archway terrace
      { x: 2570, y: 400, w: 340, h: 440, kind: "sandstone" },
    ],
    spikes: [
      { x: 1310, y: 484, w: 72, h: 16, rhythm: 0 },
      { x: 1650, y: 454, w: 48, h: 16, rhythm: 0 },
    ],
    bouncePads: [
      { x: 725, y: 526, w: 60, h: 16, power: -780 },
      { x: 1465, y: 486, w: 54, h: 16, power: -760 },
    ],
    lanterns: [
      { x: 1165, y: 350 },
      { x: 1930, y: 250 },
    ],
    pendulums: [],
    checkpoints: [
      { x: 1245, y: 500 },
    ],
    shards: [
      {
        x: 1005,
        y: 220,
        lore: "Seal of the Grain Guild: “Vikram doubled the gate tax before the lamps were even lit.”",
      },
    ],
    enemies: [
      { type: "sipahi", x: 480, y: 520, minX: 370, maxX: 600, hp: 2 },
      { type: "sipahi", x: 1000, y: 400, minX: 890, maxX: 1105, hp: 2 },
      { type: "archer", x: 2150, y: 390, dir: -1, fireRate: 2.35, hp: 2 },
      { type: "sipahi", x: 2640, y: 400, minX: 2590, maxX: 2710, hp: 2 },
    ],
    boss: null,
  },

  // =========================================================================
  // CHAPTER II — CHAND STEPWELL
  // =========================================================================
  {
    id: 1,
    numeral: "II",
    shortName: "II · Stepwell",
    title: "Chand Stepwell",
    difficulty: "Steady",
    brutal: false,
    theme: "stepwell",
    storyIntro:
      "Rain drifts down the symmetrical stairs of Chand Baori. Below the emerald water lie forgotten corridors — and above, swinging iron censers and crossbow sentries guard the only stair climbing to the havelis.",
    storyQuote: "“Count the breath between the falling drops; strike before the bowstring sings.”",
    storyScenes: [
      {
        speaker: "Chapter 2 · Chand Stepwell",
        speakerHi: "अध्याय 2 · चाँद बावड़ी",
        title: "Down in the Rain",
        titleHi: "बारिश में सीढ़ियाँ",
        portrait: "archer",
        text: "Rain falls over the deep stone well. Archers with fire arrows stand on the high steps. They are watching the stairs closely.",
        textHi: "गहरी पत्थर की बावड़ी पर बारिश हो रही है। ऊँची सीढ़ियों पर आग वाले तीर लेकर सिपाही खड़े हैं। वे हर आने वाले पर नजर रख रहे हैं।",
        quote: "“Watch the stairs. Stop anyone who tries to climb up.”",
        quoteHi: "“सीढ़ियों पर नजर रखो। जो भी ऊपर चढ़े, उसे रोक दो।”",
      },
      {
        speaker: "Tara",
        speakerHi: "तारा",
        title: "Climb to the Roofs",
        titleHi: "ऊपर की ओर बढ़ो",
        portrait: "tara",
        text: "Jump between the walls to climb out. Watch the swinging blades, ride the moving lifts, and reach the rich houses above.",
        textHi: "दीवारों से उछलकर ऊपर चढ़ो। झूलते हुए हथियारों से बचो। चलती हुई लिफ्ट पर चढ़ो और ऊपर की हवेलियों तक पहुँचो।",
        quote: "“Stay calm, watch the timing, and keep moving.”",
        quoteHi: "“शांत रहो, सही समय देखो, और आगे बढ़ते रहो।”",
      },
    ],
    storyOutro:
      "Wet from the rain, Tara reaches a high balcony. The big roofs of the old houses lead straight toward the fort.",
    storyOutroHi:
      "बारिश से भीगी तारा एक ऊँचे छज्जे पर पहुँच गई है। अब आगे हवेलियों की छतें सीधे किले की तरफ जाती हैं।",
    width: 3140,
    height: 860,
    spawn: { x: 80, y: 480 },
    goal: { x: 2990, y: 290 },
    wind: { x: 0, y: 0 },
    rain: 1,
    lightning: false,
    platforms: [
      { x: -80, y: 540, w: 300, h: 320, kind: "sandstone" },
      // Stepwell zig-zag ledges
      { x: 280, y: 490, w: 180, h: 36, kind: "sandstone" },
      { x: 520, y: 440, w: 190, h: 420, kind: "sandstone" },
      // Wall-jump well shaft
      { x: 820, y: 240, w: 46, h: 440, kind: "wall" },
      { x: 1000, y: 220, w: 46, h: 420, kind: "wall" },
      { x: 1000, y: 590, w: 280, h: 270, kind: "sandstone" },
      // Secret alcove above shaft for Lore Shard #1
      { x: 820, y: 170, w: 150, h: 22, kind: "wood" },
      // Crumbling walkway over deep pool
      { x: 1360, y: 540, w: 105, h: 24, kind: "crumble" },
      { x: 1530, y: 500, w: 105, h: 24, kind: "crumble" },
      { x: 1700, y: 460, w: 250, h: 400, kind: "sandstone" },
      // Moving stone lift
      { x: 2020, y: 430, w: 120, h: 24, kind: "moving", moveX: 0, moveY: -120, speed: 1.55 },
      // High gallery with archer
      { x: 2210, y: 310, w: 250, h: 40, kind: "sandstone" },
      // Pendulum crossing
      { x: 2520, y: 360, w: 100, h: 24, kind: "crumble" },
      { x: 2680, y: 350, w: 100, h: 24, kind: "crumble" },
      { x: 2840, y: 350, w: 320, h: 520, kind: "sandstone" },
    ],
    spikes: [
      { x: 560, y: 424, w: 72, h: 16, rhythm: 0 },
      { x: 1120, y: 574, w: 72, h: 16, rhythm: 2.0 },
      { x: 1760, y: 444, w: 72, h: 16, rhythm: 0 },
      { x: 2295, y: 294, w: 60, h: 16, rhythm: 1.8 },
    ],
    bouncePads: [
      { x: 1060, y: 576, w: 54, h: 16, power: -790 },
    ],
    lanterns: [
      { x: 760, y: 410 },
      { x: 1475, y: 405 },
      { x: 2645, y: 250 },
    ],
    pendulums: [
      { cx: 1465, cy: 190, length: 240, amp: 0.72, speed: 1.9, phase: 0 },
      { cx: 2635, cy: 110, length: 205, amp: 0.78, speed: 2.1, phase: 1.1 },
    ],
    checkpoints: [
      { x: 1190, y: 590 },
      { x: 1890, y: 460 },
    ],
    shards: [
      {
        x: 895,
        y: 135,
        lore: "Stepwell Ledger: “Three loyal captains disappeared down this well the night Vikram rode in.”",
      },
      {
        x: 2080,
        y: 230,
        lore: "Carved Verse: “Water yields to stone, yet wears the fortress smooth in time.”",
      },
    ],
    enemies: [
      { type: "sipahi", x: 350, y: 490, minX: 295, maxX: 440, hp: 2 },
      { type: "archer", x: 675, y: 440, dir: -1, fireRate: 2.15, hp: 2 },
      { type: "sipahi", x: 1820, y: 460, minX: 1715, maxX: 1925, hp: 3 },
      { type: "archer", x: 2410, y: 310, dir: -1, fireRate: 1.95, hp: 2 },
      { type: "sipahi", x: 2890, y: 350, minX: 2850, maxX: 2960, hp: 2 },
    ],
    boss: null,
  },

  // =========================================================================
  // CHAPTER III — THE HAVELI ROOFTOPS
  // =========================================================================
  {
    id: 2,
    numeral: "III",
    shortName: "III · Havelis",
    title: "The Haveli Rooftops",
    difficulty: "Challenging",
    brutal: false,
    theme: "haveli",
    storyIntro:
      "Marigold garlands whip across the gilded balconies of the noble quarter. Here Vikram's archers hold the high terraces while moving timber palanquins sway over empty alleys. Keep your dash charged — hesitation invites steel.",
    storyQuote: "“Leap where the lanterns burn brightest, and trust the ember in your sleeve.”",
    storyScenes: [
      {
        speaker: "Chapter 3 · Haveli Rooftops",
        speakerHi: "अध्याय 3 · हवेलियों की छतें",
        title: "A Quiet Evening",
        titleHi: "शांत शाम",
        portrait: "archer",
        text: "People are hiding safely inside their homes. Up on the rooftops, archers guard the wide gaps between the houses.",
        textHi: "लोग अपने घरों के अंदर डर से छिपे हुए हैं। ऊपर छतों पर तीरंदाज बैठे हैं और दोनों घरों के बीच के रास्तों पर नजर रखे हुए हैं।",
        quote: "“Keep watching the roofs. Do not let her pass.”",
        quoteHi: "“छतों पर नजर रखो। उसे आगे मत जाने देना।”",
      },
      {
        speaker: "Tara",
        speakerHi: "तारा",
        title: "Follow the Lanterns",
        titleHi: "लाल कंदीलों का रास्ता",
        portrait: "tara",
        text: "The red lanterns hanging in the air give power to your dash. Hit them to dash again across the big gaps. Keep going until you reach the fort wall.",
        textHi: "हवा में लटकते लाल कंदील तुम्हें फिर से तेज छलांग लगाने की ताकत देते हैं। उन पर वार करके बड़ी खाइयों को पार करो और किले की दीवार तक पहुँचो।",
        quote: "“Jump for the bright lanterns and keep going forward.”",
        quoteHi: "“चमकते कंदीलों की तरफ छलांग लगाओ और आगे बढ़ती रहो।”",
      },
    ],
    storyOutro:
      "The houses are behind you now. Ahead stands the giant stone wall of Suryagarh Fort under dark storm clouds.",
    storyOutroHi:
      "हवेलियाँ अब पीछे छूट गई हैं। आगे काले बादलों के नीचे सूर्यगढ़ किले की बड़ी दीवार खड़ी है।",
    width: 3480,
    height: 860,
    spawn: { x: 80, y: 500 },
    goal: { x: 3320, y: 270 },
    wind: { x: 0, y: 0 },
    rain: 0,
    lightning: false,
    platforms: [
      { x: -80, y: 560, w: 300, h: 300, kind: "sandstone" },
      // Bouncing tabla run
      { x: 290, y: 560, w: 120, h: 26, kind: "awning" },
      { x: 470, y: 420, w: 230, h: 42, kind: "sandstone" },
      // Horizontal moving palanquin
      { x: 780, y: 410, w: 120, h: 24, kind: "moving", moveX: 160, moveY: 0, speed: 1.5 },
      // Mid haveli terrace
      { x: 1120, y: 430, w: 280, h: 440, kind: "sandstone" },
      // Upper balcony for shard
      { x: 1185, y: 250, w: 130, h: 22, kind: "wood" },
      // Chained lantern dash chasm
      { x: 1470, y: 450, w: 120, h: 24, kind: "crumble" },
      { x: 1890, y: 410, w: 240, h: 460, kind: "sandstone" },
      // Vertical twin-tower climb
      { x: 2200, y: 240, w: 46, h: 380, kind: "wall" },
      { x: 2360, y: 180, w: 46, h: 380, kind: "wall" },
      { x: 2360, y: 490, w: 260, h: 380, kind: "sandstone" },
      // Crumbling bridge with pendulum
      { x: 2690, y: 410, w: 96, h: 24, kind: "crumble" },
      { x: 2860, y: 370, w: 115, h: 24, kind: "moving", moveX: 0, moveY: -95, speed: 1.8 },
      { x: 3060, y: 330, w: 420, h: 540, kind: "sandstone" },
    ],
    spikes: [
      { x: 525, y: 404, w: 72, h: 16, rhythm: 1.8 },
      { x: 1220, y: 414, w: 72, h: 16, rhythm: 0 },
      { x: 1960, y: 394, w: 72, h: 16, rhythm: 1.7 },
      { x: 2475, y: 474, w: 72, h: 16, rhythm: 1.6 },
    ],
    bouncePads: [
      { x: 320, y: 546, w: 60, h: 16, power: -820 },
      { x: 2560, y: 476, w: 54, h: 16, power: -790 },
    ],
    lanterns: [
      { x: 1675, y: 385 },
      { x: 1800, y: 335 },
      { x: 2790, y: 275 },
    ],
    pendulums: [
      { cx: 1255, cy: 115, length: 210, amp: 0.72, speed: 2.0, phase: 0.5 },
      { cx: 2735, cy: 110, length: 240, amp: 0.78, speed: 2.25, phase: 0.0 },
    ],
    checkpoints: [
      { x: 1145, y: 430 },
      { x: 2395, y: 490 },
    ],
    shards: [
      {
        x: 1250,
        y: 212,
        lore: "Lady Meera's Note: “The secret stair to the Sheesh Mahal opens when the storm bell tolls.”",
      },
      {
        x: 1735,
        y: 265,
        lore: "Broken Anklet: “Even the palace dancers carried messages when the horsemen were barred.”",
      },
    ],
    enemies: [
      { type: "archer", x: 655, y: 420, dir: -1, fireRate: 1.9, hp: 2 },
      { type: "sipahi", x: 1320, y: 430, minX: 1140, maxX: 1380, hp: 3 },
      { type: "archer", x: 2090, y: 410, dir: -1, fireRate: 1.75, hp: 2 },
      { type: "sipahi", x: 2440, y: 490, minX: 2380, maxX: 2560, hp: 3 },
      { type: "archer", x: 3210, y: 330, dir: -1, fireRate: 1.7, hp: 2 },
    ],
    boss: null,
  },

  // =========================================================================
  // CHAPTER IV — RAMPARTS OF SURYAGARH (Punishing!)
  // =========================================================================
  {
    id: 3,
    numeral: "IV",
    shortName: "IV · Ramparts",
    title: "Ramparts of Suryagarh",
    difficulty: "Punishing",
    brutal: true,
    theme: "ramparts",
    storyIntro:
      "Thunder fractures the sky above the great fort wall. Crosswinds howl across narrow battlements lined with bronze cannons and veteran guards. Every misstep drops straight into the flooded moat — show no mercy.",
    storyQuote: "“The ramparts ask nothing of your courage until the wind steals your footing.”",
    storyScenes: [
      {
        speaker: "Chapter 4 · Fort Walls",
        speakerHi: "अध्याय 4 · किले की दीवार",
        title: "Storm and Cannons",
        titleHi: "आँधी और तोपें",
        portrait: "cannon",
        text: "A strong storm is blowing over the fort wall. Rao Vikram put big cannons here to stop anyone from getting into the palace.",
        textHi: "किले की दीवार पर तेज आँधी चल रही है। राव विक्रम ने यहाँ बड़ी तोपें लगा दी हैं ताकि कोई भी महल के अंदर न जा सके।",
        quote: "“Fire the cannons! Stop her before the door!”",
        quoteHi: "“तोपें चलाओ। उसे दरवाजे से पहले रोक दो।”",
      },
      {
        speaker: "Tara",
        speakerHi: "तारा",
        title: "Push Against the Wind",
        titleHi: "हवा का सामना करो",
        portrait: "tara",
        text: "The wind will push you back, and the stone bridges break fast. Dodge the cannonballs, block the arrows, and reach the door of Sheesh Mahal.",
        textHi: "हवा तुम्हें पीछे धकेलेगी और पत्थर के पुल जल्दी टूट जाते हैं। तोप के गोलों से बचो, तीरों को काटो, और शीश महल के दरवाजे तक पहुँचो।",
        quote: "“One more gate left. Do not give up now.”",
        quoteHi: "“बस एक दरवाजा और बाकी है। अब हार मत मानो।”",
      },
    ],
    storyOutro:
      "You passed the cannons and opened the doors of Sheesh Mahal. Inside, Rao Vikram is waiting for you.",
    storyOutroHi:
      "तुम तोपों को पार कर शीश महल का दरवाजा खोल चुकी हो। अंदर राव विक्रम तुम्हारा इंतजार कर रहा है।",
    width: 3760,
    height: 880,
    spawn: { x: 80, y: 500 },
    goal: { x: 3610, y: 270 },
    wind: { x: -52, y: 0 }, // Headwind pushing Tara back!
    rain: 1.6,
    lightning: true,
    platforms: [
      { x: -80, y: 560, w: 280, h: 320, kind: "sandstone" },
      // Narrow spiked parapet
      { x: 270, y: 500, w: 220, h: 380, kind: "sandstone" },
      { x: 560, y: 450, w: 100, h: 24, kind: "crumble" },
      { x: 740, y: 420, w: 250, h: 460, kind: "sandstone" },
      // High cannon perch (slash enemy/dodge arcs)
      { x: 1080, y: 310, w: 160, h: 30, kind: "sandstone" },
      { x: 1080, y: 510, w: 290, h: 370, kind: "sandstone" },
      // Double lantern storm chasm
      { x: 1450, y: 460, w: 92, h: 24, kind: "crumble" },
      { x: 1940, y: 440, w: 260, h: 440, kind: "sandstone" },
      // Moving siege elevator
      { x: 2270, y: 450, w: 112, h: 24, kind: "moving", moveX: 0, moveY: -155, speed: 1.9 },
      // Upper wall-jump gauntlet
      { x: 2460, y: 260, w: 46, h: 340, kind: "wall" },
      { x: 2625, y: 210, w: 46, h: 340, kind: "wall" },
      { x: 2625, y: 490, w: 260, h: 390, kind: "sandstone" },
      // Final crumbling cannon run
      { x: 2960, y: 430, w: 90, h: 24, kind: "crumble" },
      { x: 3120, y: 385, w: 90, h: 24, kind: "crumble" },
      { x: 3280, y: 340, w: 90, h: 24, kind: "crumble" },
      { x: 3430, y: 330, w: 360, h: 560, kind: "sandstone" },
    ],
    spikes: [
      { x: 335, y: 484, w: 60, h: 16, rhythm: 1.5 },
      { x: 820, y: 404, w: 72, h: 16, rhythm: 1.45 },
      { x: 1150, y: 494, w: 72, h: 16, rhythm: 0 },
      { x: 2020, y: 424, w: 72, h: 16, rhythm: 1.4 },
      { x: 2720, y: 474, w: 72, h: 16, rhythm: 1.35 },
    ],
    bouncePads: [
      { x: 1300, y: 496, w: 54, h: 16, power: -800 },
      { x: 2820, y: 476, w: 54, h: 16, power: -810 },
    ],
    lanterns: [
      { x: 1640, y: 390 },
      { x: 1795, y: 335 },
      { x: 3045, y: 310 },
      { x: 3205, y: 265 },
    ],
    pendulums: [
      { cx: 1720, cy: 110, length: 225, amp: 0.78, speed: 2.35, phase: 0.3 },
      { cx: 2925, cy: 120, length: 240, amp: 0.82, speed: 2.45, phase: 1.2 },
    ],
    checkpoints: [
      { x: 1105, y: 510 },
      { x: 1965, y: 440 },
    ],
    shards: [
      {
        x: 1158,
        y: 270,
        lore: "Gunner's Tally: “Order of Rao Vikram — turn the western cannons toward the inner palace.”",
      },
      {
        x: 2542,
        y: 195,
        lore: "Signet Fragment: “The Maharaja still breathes inside the tower. Light the beacon!”",
      },
    ],
    enemies: [
      { type: "sipahi", x: 360, y: 500, minX: 285, maxX: 475, hp: 3 },
      { type: "cannon", x: 940, y: 420, dir: -1, fireRate: 2.2, hp: 3 },
      { type: "archer", x: 1200, y: 310, dir: -1, fireRate: 1.6, hp: 2 },
      { type: "sipahi", x: 2070, y: 440, minX: 1960, maxX: 2180, hp: 3 },
      { type: "cannon", x: 2845, y: 490, dir: -1, fireRate: 2.0, hp: 3 },
      { type: "archer", x: 3530, y: 330, dir: -1, fireRate: 1.55, hp: 3 },
    ],
    boss: null,
  },

  // =========================================================================
  // CHAPTER V — SHEESH MAHAL (Boss Arena!)
  // =========================================================================
  {
    id: 4,
    numeral: "V",
    shortName: "V · Boss",
    title: "Sheesh Mahal",
    difficulty: "Punishing · Boss",
    brutal: true,
    theme: "palace",
    storyIntro:
      "A thousand inlaid mirrors throw back your flickering shadow. Across the marble approach waits Rao Vikram, Iron Commander of the coup. Dodge his talwar charges, leap his crimson shockwaves, and shatter his guard to light the signal beacon!",
    storyQuote: "“One lamp can undo an army of shadows — if the hand that holds it does not tremble.”",
    storyScenes: [
      {
        speaker: "Chapter 5 · Sheesh Mahal",
        speakerHi: "अध्याय 5 · शीश महल",
        title: "The Mirror Hall",
        titleHi: "शीशे वाला महल",
        portrait: "beacon",
        text: "You are finally inside the Mirror Palace. Just past this hall is the big signal fire. Light it, and the people outside will come to free the king.",
        textHi: "आखिरकार तुम शीश महल के अंदर पहुँच गई हो। इस आँगन के ठीक पार बड़ी आग का स्थान है। उसे जलाते ही बाहर के लोग राजा को छुड़ाने आ जाएँगे।",
        quote: "“Light the lamp before sunrise.”",
        quoteHi: "“सूरज निकलने से पहले दिया जला दो।”",
      },
      {
        speaker: "Rao Vikram",
        speakerHi: "राव विक्रम",
        title: "The Final Fight",
        titleHi: "आखिरी लड़ाई",
        portrait: "vikram",
        text: "Rao Vikram steps in front of the fire with his big sword. He laughs at Tara. To save Suryagarh, you must beat him right here.",
        textHi: "राव विक्रम अपनी बड़ी तलवार लेकर आग के सामने आ खड़ा होता है। वह तारा को देखकर हँसता है। सूर्यगढ़ को बचाने के लिए अब उसे यहीं हराना होगा।",
        quote: "“You came this far, little runner. Now face me!”",
        quoteHi: "“तुम यहाँ तक आ गई हो। अब मेरा सामना करो।”",
      },
      {
        speaker: "Tara",
        speakerHi: "तारा",
        title: "How to Win",
        titleHi: "कैसे जीतें",
        portrait: "tara",
        text: "Watch when he glows red before he attacks. Dash through his sword, jump over his floor waves, and hit him whenever he stops.",
        textHi: "जब वह हमला करने से पहले लाल चमके, तो ध्यान से देखो। उसकी तलवार से बचकर निकल जाओ, जमीन की लहरों के ऊपर कूदो, और जब वह रुके तब उस पर वार करो।",
        quote: "“One small spark can beat the dark.”",
        quoteHi: "“एक छोटी चिंगारी भी अंधेरे को हरा सकती है।”",
      },
    ],
    storyOutro:
      "Rao Vikram is defeated. Suryagarh is safe again.",
    storyOutroHi:
      "राव विक्रम हार चुका है। सूर्यगढ़ अब फिर से सुरक्षित है।",
    width: 2180,
    height: 820,
    spawn: { x: 80, y: 500 },
    // Goal beacon spawns/activates once boss is defeated
    goal: { x: 1580, y: 495, requiresBoss: true },
    wind: { x: 0, y: 0 },
    rain: 0,
    lightning: true,
    platforms: [
      // Short tense gauntlet approach
      { x: -80, y: 560, w: 300, h: 280, kind: "marble" },
      { x: 290, y: 520, w: 100, h: 24, kind: "crumble" },
      { x: 460, y: 500, w: 220, h: 340, kind: "marble" },
      { x: 750, y: 540, w: 200, h: 300, kind: "marble" },
      // Grand Sheesh Mahal Boss Arena
      { x: 950, y: 560, w: 1220, h: 280, kind: "marble" },
      // Side elevated balconies inside arena (dodge + pogo + dash!)
      { x: 1120, y: 420, w: 160, h: 22, kind: "wood" },
      { x: 1810, y: 420, w: 160, h: 22, kind: "wood" },
      // High center chandelier beam
      { x: 1470, y: 315, w: 180, h: 22, kind: "wood" },
      // Arena far wall
      { x: 2080, y: 80, w: 120, h: 740, kind: "wall" },
    ],
    spikes: [
      { x: 525, y: 484, w: 72, h: 16, rhythm: 1.5 },
    ],
    bouncePads: [
      { x: 1030, y: 546, w: 54, h: 16, power: -780 },
      { x: 1990, y: 546, w: 54, h: 16, power: -780 },
    ],
    lanterns: [
      { x: 1380, y: 370 },
      { x: 1730, y: 370 },
    ],
    pendulums: [],
    checkpoints: [
      { x: 840, y: 540 },
    ],
    shards: [
      {
        x: 1560,
        y: 278,
        lore: "Royal Decree: “When the signal beacon burns atop the mirrors, every gate of Suryagarh opens.”",
      },
    ],
    enemies: [
      { type: "cannon", x: 635, y: 500, dir: -1, fireRate: 2.0, hp: 2 },
    ],
    boss: {
      name: "RAO VIKRAM",
      x: 1760,
      y: 560,
      arenaMinX: 980,
      arenaMaxX: 2060,
      hp: 18,
      triggerX: 1030,
    },
  },
];
