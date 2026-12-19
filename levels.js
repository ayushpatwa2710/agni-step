// Five handcrafted chapters for Agni Step — Siege of Suryagarh
// World coordinates: Y increases downward. Safe ground baseline ~ y=560..620.

// Overarching campaign prologue shown before Chapter I when beginning a journey
const PROLOGUE_SCENES = [
  {
    speaker: "Chronicle of Suryagarh · I",
    title: "The Night of Iron Gates",
    portrait: "beacon",
    text: "For three centuries the signal beacon atop Suryagarh burned at dawn, calling the hill clans to peace. Tonight, at dusk, the flame went dark. General Rao Vikram turned the fort's cannons inward, imprisoned Maharaja Surya Dev, and locked every gate in iron.",
    quote: "“A kingdom does not fall to arrows alone — it falls when the lamp at the summit is snuffed.”",
  },
  {
    speaker: "Chronicle of Suryagarh · II",
    title: "The Ember Decree",
    portrait: "tara",
    text: "Before the coup closed around the inner court, the imprisoned Maharaja entrusted his swiftest messenger, Tara, with a sacred signet and the Agni Kataar — a dagger forged with embers from the royal beacon. With it, Tara can dash through fire and shatter steel.",
    quote: "“Carry the spark to the Sheesh Mahal, Tara. Light the dome, and the valleys will march.”",
  },
  {
    speaker: "Rao Vikram · Usurper",
    title: "A Fort Sealed in Shadow",
    portrait: "vikram",
    text: "Rao Vikram's sipahis now patrol every bazaar, stepwell, and battlement. “No courier leaves the market alive,” he swore before the iron banners. To free the Maharaja and break the siege, Tara must climb from the lower awnings to the Mirror Palace before sunrise.",
    quote: "“Five gates stand between a messenger and my throne. Not one of them yields to mercy.”",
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
        speaker: "Chapter I · The Old Bazaar",
        title: "Trapped Beneath the Awnings",
        portrait: "sipahi",
        text: "Suryagarh's spice market is usually alive with drums and marigold sellers. Tonight, overturned carts and iron spears block the square. Vikram's sipahis are hunting door to door for the Maharaja's missing messenger.",
        quote: "“Double the torches on the south gate! Find the girl with the saffron dupatta!”",
      },
      {
        speaker: "Tara · Royal Messenger",
        title: "Above the Spears",
        portrait: "tara",
        text: "I can't fight a garrison in the open street — but I grew up running these rooftops. Bounce off the silk awnings, slip past the sipahi patrols, and reach the hidden archway leading down into Chand Stepwell.",
        quote: "“When the streets close to honest feet, the rooftops remember how to run.”",
      },
    ],
    storyOutro:
      "Behind you, the iron gate clangs shut. The first sipahis lie defeated among spilled marigolds, and the cool mist of Chand Stepwell breathes ahead.",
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
        speaker: "Chapter II · Chand Stepwell",
        title: "The Sunken Passage",
        portrait: "archer",
        text: "Slipping past the bazaar gate brings you into the echoing depths of Chand Stepwell. Rain pours down the carved stone tiers while Vikram's fire-arrow sentries watch the ledges above the dark emerald pool.",
        quote: "“Hold the narrow stair. Nothing climbs out of the well without taking a bolt.”",
      },
      {
        speaker: "Tara · Royal Messenger",
        title: "Through Rain & Iron",
        portrait: "tara",
        text: "The loyal captains who resisted Vikram were dragged down these very stairs. Climb the shaft by wall-jumping, time the swinging censers, and ride the rising lifts to the noble quarter above.",
        quote: "“Count the breath between the falling drops; strike before the bowstring sings.”",
      },
    ],
    storyOutro:
      "Soaked in monsoon rain, Tara emerges onto a painted balcony bathed in saffron twilight. The haveli rooftops stretch like embers toward the fort.",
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
        speaker: "Chapter III · The Haveli Rooftops",
        title: "Silence Over the Courtyards",
        portrait: "archer",
        text: "From the stepwell you surface among the gilded havelis of the noble quarter. Behind bolted jharokha shutters, families wait in the dark as Vikram's sentries string fire-arrows between the balconies.",
        quote: "“Keep the lanterns lit — if she dashes across the roofs, burn her shadow down.”",
      },
      {
        speaker: "Tara · Royal Messenger",
        title: "Lanterns of the Ember Path",
        portrait: "tara",
        text: "Every red paper lantern above the chasms carries a flicker of beacon oil. Slash or strike through them to recharge the Agni Dash, ride the swaying palanquins, and reach the outer storm wall of Suryagarh.",
        quote: "“Leap where the lanterns burn brightest, and trust the ember in your sleeve.”",
      },
    ],
    storyOutro:
      "The noble roofs drop behind you into glowing dusk. Rising straight out of the storm clouds ahead are the massive sandstone bastions of Suryagarh Fort.",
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
        speaker: "Chapter IV · Ramparts of Suryagarh",
        title: "The Turning of the Cannons",
        portrait: "cannon",
        text: "Monsoon thunder splits the sky over the fortress crest. Vikram has dragged the bronze siege cannons onto the parapets, aiming them not at foreign armies — but straight at the Maharaja's inner palace.",
        quote: "“Light the fuses on my mark! No soul reaches the mirror doors tonight.”",
      },
      {
        speaker: "Tara · Royal Messenger",
        title: "Against the Gale",
        portrait: "tara",
        text: "The headwind tears at my scarf and threatens every leap across the crumbling stone. Deflect fire-arrows with the Kataar, dodge the booming cannon arcs, and break through to the doors of the Sheesh Mahal.",
        quote: "“The ramparts ask nothing of your courage until the wind steals your footing.”",
      },
    ],
    storyOutro:
      "You slip past the last thunderous battery and pry open the lotus-etched doors of the Sheesh Mahal. Inside waits Rao Vikram.",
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
        speaker: "Chapter V · Sheesh Mahal",
        title: "The Hall of a Thousand Mirrors",
        portrait: "beacon",
        text: "Inside the palace cupola, endless inlaid mirrors reflect lightning and ember-light. Just beyond the final marble span stands the dark signal beacon — the last hope of Suryagarh before dawn breaks.",
        quote: "“Ignite the flame atop the glass, and every valley from here to the Aravallis will answer.”",
      },
      {
        speaker: "Rao Vikram · Iron Commander",
        title: "The Traitor's Stand",
        portrait: "vikram",
        text: "Steel rings against marble as Rao Vikram steps between you and the beacon. “A courier thinks she can undo a siege with a spark? My blade broke three captains on this very floor. Come, little ember — let us see how bright you burn!”",
        quote: "“Your Maharaja clings to old vows. Strength rules Suryagarh now.”",
      },
      {
        speaker: "Tara · Royal Messenger",
        title: "For Suryagarh",
        portrait: "tara",
        text: "His great-talwar charges carry fury, and when wounded his fury shakes the marble floor with crimson waves. Wait for the telegraph, dash through his lunge, pogo above his slams, and strike until the iron banner falls.",
        quote: "“One lamp can undo an army of shadows — if the hand that holds it does not tremble.”",
      },
    ],
    storyOutro:
      "Rao Vikram kneels amid shattered glass and dimming embers. The crown of Suryagarh belongs to the dawn once more.",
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
