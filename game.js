(() => {
  "use strict";

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const hud = document.getElementById("hud");
  const hudLevel = document.getElementById("hud-level");
  const hudHearts = document.getElementById("hud-hearts");
  const hudDeaths = document.getElementById("hud-deaths");
  const hudTimer = document.getElementById("hud-timer");
  const hudShards = document.getElementById("hud-shards");
  const hudDashOrb = document.getElementById("hud-dash-orb");
  const hudModeBadge = document.getElementById("hud-mode-badge");

  const bossHud = document.getElementById("boss-hud");
  const bossBarFill = document.getElementById("boss-bar-fill");
  const bossPhaseTag = document.getElementById("boss-phase-tag");

  const titleOverlay = document.getElementById("title-overlay");
  const levelsOverlay = document.getElementById("levels-overlay");
  const levelGrid = document.getElementById("level-grid");
  const storyOverlay = document.getElementById("story-overlay");
  const storyPortrait = document.getElementById("story-portrait");
  const storyDots = document.getElementById("story-dots");
  const clearOverlay = document.getElementById("clear-overlay");
  const pauseOverlay = document.getElementById("pause-overlay");
  const victoryOverlay = document.getElementById("victory-overlay");
  const toastEl = document.getElementById("toast");
  const loreToastEl = document.getElementById("lore-toast");
  const loreTextEl = document.getElementById("lore-text");
  const chkTapasya = document.getElementById("chk-tapasya");
  const touchControls = document.getElementById("touch-controls");

  // Buttons
  const btnPlay = document.getElementById("btn-play");
  const btnLevels = document.getElementById("btn-levels");
  const btnLevelsBack = document.getElementById("btn-levels-back");
  const btnStoryBack = document.getElementById("btn-story-back");
  const btnStoryGo = document.getElementById("btn-story-go");
  const btnStorySkip = document.getElementById("btn-story-skip");
  const btnLangEn = document.getElementById("btn-lang-en");
  const btnLangHi = document.getElementById("btn-lang-hi");
  const btnNarrateToggle = document.getElementById("btn-narrate-toggle");
  const narrateLabel = document.getElementById("narrate-label");
  const btnNarrateReplay = document.getElementById("btn-narrate-replay");
  const narrateStatus = document.getElementById("narrate-status");
  const btnNextLevel = document.getElementById("btn-next-level");
  const btnRetryLevel = document.getElementById("btn-retry-level");
  const btnMute = document.getElementById("btn-mute");
  const btnRestart = document.getElementById("btn-restart");
  const btnPause = document.getElementById("btn-pause");
  const btnResume = document.getElementById("btn-resume");
  const btnPauseRestart = document.getElementById("btn-pause-restart");
  const btnPauseLevels = document.getElementById("btn-pause-levels");
  const btnPauseTitle = document.getElementById("btn-pause-title");
  const btnVicReplay = document.getElementById("btn-vic-replay");
  const btnVicTitle = document.getElementById("btn-vic-title");

  // =========================================================================
  // CONSTANTS & THEME PALETTES
  // =========================================================================
  const GRAVITY = 1520;
  const MAX_FALL = 880;
  const RUN_SPEED = 315;
  const GROUND_ACCEL = 2600;
  const AIR_ACCEL = 1850;
  const JUMP_VEL = -595;
  const DOUBLE_JUMP_VEL = -535;
  const WALL_SLIDE_MAX = 175;
  const WALL_JUMP_VX = 365;
  const WALL_JUMP_VY = -575;
  const DASH_SPEED = 760;
  const DASH_DUR = 0.17;
  const DASH_COOLDOWN = 0.24;
  const COYOTE_TIME = 0.11;
  const JUMP_BUFFER = 0.12;
  const SLASH_DUR = 0.16;
  const SLASH_COOLDOWN = 0.28;

  const THEMES = {
    bazaar: {
      skyTop: "#1f142e",
      skyMid: "#5b2540",
      skyBot: "#d96d38",
      moon: "#ffe4a0",
      farHill: "#2c172c",
      midArch: "#3e1d30",
      stoneTop: "#d99259",
      stoneMain: "#6f3c2e",
      stoneDark: "#43211c",
      accent: "#f5b942",
      ambientType: "ember",
    },
    stepwell: {
      skyTop: "#0e1b29",
      skyMid: "#193a4a",
      skyBot: "#2c6870",
      moon: "#d7f7ff",
      farHill: "#112835",
      midArch: "#183947",
      stoneTop: "#7fa7a2",
      stoneMain: "#385257",
      stoneDark: "#1d2f34",
      accent: "#7de2d1",
      ambientType: "rain",
    },
    haveli: {
      skyTop: "#24142d",
      skyMid: "#6f2646",
      skyBot: "#f08a4b",
      moon: "#ffd89b",
      farHill: "#341932",
      midArch: "#4c2238",
      stoneTop: "#e6a777",
      stoneMain: "#7b3d3a",
      stoneDark: "#492123",
      accent: "#ffcf5c",
      ambientType: "petal",
    },
    ramparts: {
      skyTop: "#090d1f",
      skyMid: "#1b2144",
      skyBot: "#433159",
      moon: "#d8e2ff",
      farHill: "#12152b",
      midArch: "#1f203d",
      stoneTop: "#918aa3",
      stoneMain: "#46415c",
      stoneDark: "#242133",
      accent: "#fb923c",
      ambientType: "rain",
    },
    palace: {
      skyTop: "#140710",
      skyMid: "#3c1020",
      skyBot: "#7d1d2d",
      moon: "#ff9b70",
      farHill: "#210a15",
      midArch: "#341122",
      stoneTop: "#e8dfd2",
      stoneMain: "#7d6864",
      stoneDark: "#3e2e30",
      accent: "#f5b942",
      ambientType: "ember",
    },
  };

  // =========================================================================
  // PERSISTENCE (localStorage)
  // =========================================================================
  const SAVE_KEY = "agni_step_suryagarh_v1";
  let saveData = loadSave();

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          best: parsed.best || {},
          completed: parsed.completed || {},
          storyLang: parsed.storyLang === "hi" ? "hi" : "en",
          narrateEnabled: parsed.narrateEnabled !== false,
        };
      }
    } catch (_) {}
    return { best: {}, completed: {}, storyLang: "en", narrateEnabled: true };
  }

  let storyLang = saveData.storyLang || "en";
  let narrateEnabled = saveData.narrateEnabled !== false;
  let lastSpoken = null;
  let activeUtterance = null; // Prevent Chromium GC of active utterance
  let speakTimer = null;
  let speakSessionId = 0;
  let cachedVoices = [];

  function setNarrateStatus(msg) {
    if (!narrateStatus) return;
    if (!msg) {
      narrateStatus.textContent = "";
      narrateStatus.classList.add("hidden");
    } else {
      narrateStatus.textContent = msg;
      narrateStatus.classList.remove("hidden");
    }
  }

  function refreshVoices() {
    if (!window.speechSynthesis) return;
    try {
      const list = window.speechSynthesis.getVoices();
      if (list && list.length) cachedVoices = list;
    } catch (_) {}
  }

  if (window.speechSynthesis) {
    refreshVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => {
        refreshVoices();
      };
    }
  }

  function stopNarration() {
    speakSessionId++;
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    activeUtterance = null;
    if (window.speechSynthesis) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (_) {}
    }
    if (btnNarrateToggle) btnNarrateToggle.classList.remove("speaking");
    AgniAudio.setDroneDuck(false);
  }

  function scoreVoice(v, lang) {
    const name = (v.name || "").toLowerCase();
    const vlang = (v.lang || "").toLowerCase();
    let score = 0;

    // Language match
    if (lang === "hi") {
      if (vlang === "hi-in") score += 100;
      else if (vlang.startsWith("hi")) score += 80;
      else return -1;
    } else {
      if (vlang === "en-in") score += 100;
      else if (vlang === "en-gb") score += 90;
      else if (vlang === "en-us") score += 85;
      else if (vlang.startsWith("en")) score += 70;
      else return -1;
    }

    // Prefer smoother, higher-quality voices over compact/novelty voices
    if (/natural|neural|online|enhanced|premium/.test(name)) score += 40;
    if (/google/.test(name)) score += 32;
    if (/lekha|rishi|veena|samantha|daniel|karen|moira|tessa|serena/.test(name)) score += 22;
    if (/compact|espeak|festival|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox/.test(name)) score -= 50;
    return score;
  }

  function pickVoice(lang) {
    if (!window.speechSynthesis) return null;
    refreshVoices();
    const voices = cachedVoices;
    if (!voices.length) return null;
    let best = null;
    let bestScore = -1;
    for (const v of voices) {
      const s = scoreVoice(v, lang);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  }

  function cleanForSpeech(raw) {
    return (raw || "")
      .replace(/[“”"‘’']/g, "")
      .replace(/[—–]/g, ", ")
      .replace(/·/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitIntoSentences(text) {
    const cleaned = cleanForSpeech(text);
    if (!cleaned) return [];
    // Split on English period/question/exclamation and Hindi purna viram (।)
    const parts = cleaned
      .split(/(?<=[.!?।])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length ? parts : [cleaned];
  }

  function updateStoryControlsUI() {
    if (btnLangEn) btnLangEn.classList.toggle("active", storyLang === "en");
    if (btnLangHi) btnLangHi.classList.toggle("active", storyLang === "hi");
    if (btnNarrateToggle) btnNarrateToggle.classList.toggle("active", narrateEnabled);
    if (narrateLabel) {
      if (storyLang === "hi") {
        narrateLabel.textContent = narrateEnabled ? "स्वर: चालू" : "स्वर: बंद";
      } else {
        narrateLabel.textContent = narrateEnabled ? "Narrate: ON" : "Narrate: OFF";
      }
    }
  }

  function speakStory(text, lang, portrait) {
    lastSpoken = { text, lang, portrait };
    setNarrateStatus("");
    stopNarration();

    if (!narrateEnabled || AgniAudio.isMuted() || !text) return;
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      setNarrateStatus(
        lang === "hi"
          ? "इस ब्राउज़र में वॉइस नैरेशन उपलब्ध नहीं है।"
          : "Voice narration isn't supported in this browser."
      );
      return;
    }

    const sentences = splitIntoSentences(text);
    if (!sentences.length) return;
    const session = speakSessionId;

    const speakNext = (idx) => {
      if (session !== speakSessionId || !narrateEnabled || AgniAudio.isMuted()) return;
      if (idx >= sentences.length) {
        activeUtterance = null;
        if (btnNarrateToggle) btnNarrateToggle.classList.remove("speaking");
        AgniAudio.setDroneDuck(false);
        return;
      }

      try {
        const synth = window.speechSynthesis;
        if (synth.paused) synth.resume();

        const utter = new SpeechSynthesisUtterance(sentences[idx]);
        activeUtterance = utter;
        utter.volume = 1;
        // Keep pitch at natural 1.0 and rate near 1.0 to avoid robotic jitter/stutter
        utter.pitch = 1.0;
        utter.rate = lang === "hi" ? 0.96 : 0.98;

        const voice = pickVoice(lang);
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang;
        } else {
          utter.lang = lang === "hi" ? "hi-IN" : "en-US";
          if (lang === "hi" && cachedVoices.length > 0 && idx === 0) {
            setNarrateStatus("No Hindi voice installed on this device — add one in System Settings or switch to EN.");
          }
        }

        utter.onstart = () => {
          if (session !== speakSessionId) return;
          if (btnNarrateToggle) btnNarrateToggle.classList.add("speaking");
          AgniAudio.setDroneDuck(true);
        };
        utter.onend = () => {
          if (session !== speakSessionId) return;
          speakTimer = setTimeout(() => speakNext(idx + 1), 90);
        };
        utter.onerror = (ev) => {
          if (session !== speakSessionId) return;
          activeUtterance = null;
          if (btnNarrateToggle) btnNarrateToggle.classList.remove("speaking");
          AgniAudio.setDroneDuck(false);
          if (ev && ev.error && ev.error !== "canceled" && ev.error !== "interrupted") {
            setNarrateStatus(
              ev.error === "not-allowed"
                ? "Click ↻ to allow voice narration."
                : `Voice unavailable (${ev.error}).`
            );
          }
        };

        synth.speak(utter);
      } catch (_) {
        setNarrateStatus("Click ↻ to play narration.");
      }
    };

    // Small delay after cancel() avoids a Chromium bug where the new utterance is dropped
    speakTimer = setTimeout(() => speakNext(0), 80);
  }

  function getVictoryText(lang) {
    return lang === "hi"
      ? "राव विक्रम हार गया। तारा ने शीश महल के ऊपर बड़ी आग जला दी। लोगों ने आकर किले के दरवाजे खोल दिए। महाराजा सूर्यदेव आजाद हो गए और सूर्यगढ़ बच गया।"
      : "Rao Vikram is defeated. Tara climbed to the top of the Sheesh Mahal and lit the big fire. Help arrived, the gates opened, Maharaja Surya Dev is free, and Suryagarh is safe.";
  }

  function setStoryLang(lang) {
    storyLang = lang === "hi" ? "hi" : "en";
    saveData.storyLang = storyLang;
    persistSave();
    updateStoryControlsUI();
    if (mode === "story") {
      renderStoryScene();
    } else if (mode === "clear") {
      const outro = storyLang === "hi" && chapter.storyOutroHi ? chapter.storyOutroHi : chapter.storyOutro;
      document.getElementById("clear-story").textContent = outro;
      speakStory(outro, storyLang, "beacon");
    } else if (mode === "victory") {
      const vicEl = document.getElementById("victory-story");
      const vicText = getVictoryText(storyLang);
      if (vicEl) vicEl.textContent = vicText;
      speakStory(vicText, storyLang, "beacon");
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
    } catch (_) {}
  }

  // =========================================================================
  // GAME STATE
  // =========================================================================
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let mode = "title"; // title | levels | story | playing | paused | clear | victory
  let chapterIdx = 0;
  let chapter = CHAPTERS[0];
  let tapasya = false;

  // Dynamic level entities
  let platforms = [];
  let spikes = [];
  let bouncePads = [];
  let lanterns = [];
  let pendulums = [];
  let checkpoints = [];
  let shards = [];
  let enemies = [];
  let projectiles = [];
  let shockwaves = [];
  let particles = [];
  let ambient = [];
  let boss = null;
  let bossLocked = false;
  let bossDefeated = false;

  let activeSpawn = { x: 80, y: 500 };
  let worldTime = 0;
  let chapterTime = 0;
  let chapterDeaths = 0;
  let totalTime = 0;
  let totalDeaths = 0;
  let totalShardsCollected = 0;
  let totalShardsPossible = CHAPTERS.reduce((s, c) => s + c.shards.length, 0);
  let hitstop = 0;
  let shakeTime = 0;
  let shakeMag = 0;
  let lightningAlpha = 0;
  let nextLightning = 5.5;
  let toastTimer = 0;
  let loreTimer = 0;
  let slowMoTimer = 0;

  // Camera
  const cam = { x: 0, y: 0 };

  // Player
  const player = {
    x: 80,
    y: 500,
    w: 24,
    h: 42,
    vx: 0,
    vy: 0,
    dir: 1,
    grounded: false,
    onWall: 0, // -1 left wall, +1 right wall
    coyote: 0,
    jumpBuffer: 0,
    jumpsLeft: 2,
    canDash: true,
    dashTimer: 0,
    dashCooldown: 0,
    dashVx: 0,
    dashVy: 0,
    wallLock: 0,
    hp: 3,
    maxHp: 3,
    invuln: 0,
    dead: false,
    respawnTimer: 0,
    slashTimer: 0,
    slashCooldown: 0,
    slashDir: { x: 1, y: 0 },
    slashHitIds: new Set(),
    runCycle: 0,
    scarf: [],
  };

  function initScarf() {
    player.scarf = [];
    for (let i = 0; i < 8; i++) {
      player.scarf.push({ x: player.x, y: player.y + 12 });
    }
  }

  // Input state
  const keys = {
    left: false,
    right: false,
    up: false,
    down: false,
    jumpHeld: false,
  };
  let jumpJustPressed = false;
  let dashJustPressed = false;
  let slashJustPressed = false;

  // =========================================================================
  // RESIZE & TOUCH SETUP
  // =========================================================================
  function resize() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = viewW + "px";
    canvas.style.height = viewH + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0 || viewW < 760;
    if (mode === "playing" && isTouch) {
      touchControls.classList.remove("hidden");
    } else {
      touchControls.classList.add("hidden");
    }
  }
  window.addEventListener("resize", resize);

  // =========================================================================
  // HELPERS
  // =========================================================================
  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${s < 10 ? "0" : ""}${s.toFixed(1)}`;
  }

  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }

  function aabb(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function addShake(mag, dur) {
    shakeMag = Math.max(shakeMag, mag);
    shakeTime = Math.max(shakeTime, dur);
  }

  function showToast(msg, dur = 1.9) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    toastTimer = dur;
  }

  function showLore(text, dur = 4.5) {
    loreTextEl.textContent = text;
    loreToastEl.classList.remove("hidden");
    loreTimer = dur;
  }

  function spawnParticles(x, y, count, color, speed = 180, life = 0.45, gravity = 320, size = 3.5) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.75) * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 30,
        life: life * (0.65 + Math.random() * 0.65),
        maxLife: life,
        color,
        gravity,
        size: size * (0.6 + Math.random() * 0.8),
      });
    }
  }

  // =========================================================================
  // LEVEL LOADING
  // =========================================================================
  function loadChapter(idx, resetCampaignStats = false) {
    chapterIdx = idx;
    chapter = CHAPTERS[idx];
    if (resetCampaignStats) {
      totalTime = 0;
      totalDeaths = 0;
      totalShardsCollected = 0;
    }

    tapasya = chkTapasya.checked;
    chapterTime = 0;
    chapterDeaths = 0;
    hitstop = 0;
    slowMoTimer = 0;
    bossLocked = false;
    bossDefeated = false;
    lightningAlpha = 0;
    nextLightning = 4 + Math.random() * 5;

    platforms = chapter.platforms.map((p) => ({
      ...p,
      baseX: p.x,
      baseY: p.y,
      dx: 0,
      dy: 0,
      phase: Math.random() * Math.PI * 2,
      crumbleState: "solid", // solid | shaking | gone
      crumbleTimer: 0,
    }));

    spikes = chapter.spikes.map((s) => ({
      ...s,
      active: true,
      phase: Math.random() * 1.5,
    }));

    bouncePads = chapter.bouncePads.map((b) => ({ ...b, squash: 0 }));

    lanterns = chapter.lanterns.map((l) => ({
      ...l,
      active: true,
      cooldown: 0,
    }));

    pendulums = chapter.pendulums.map((p) => ({ ...p, bx: p.cx, by: p.cy + p.length, angle: 0 }));

    checkpoints = chapter.checkpoints.map((cp) => ({
      ...cp,
      activated: false,
    }));

    shards = chapter.shards.map((sh) => ({
      ...sh,
      collected: false,
      bob: Math.random() * Math.PI * 2,
    }));

    let nextEnemyId = 1;
    enemies = chapter.enemies.map((e) => ({
      id: nextEnemyId++,
      type: e.type,
      x: e.x,
      y: e.y,
      w: e.type === "cannon" ? 38 : 26,
      h: e.type === "cannon" ? 28 : 42,
      minX: e.minX ?? e.x,
      maxX: e.maxX ?? e.x,
      dir: e.dir ?? 1,
      vx: e.type === "sipahi" ? 85 : 0,
      hp: e.hp ?? 2,
      maxHp: e.hp ?? 2,
      alive: true,
      flash: 0,
      fireRate: (e.fireRate ?? 2.0) * (tapasya ? 0.74 : 1.0),
      fireTimer: 0.9 + Math.random() * 0.9,
      telegraph: 0,
      lungeTimer: 0,
      lungeCooldown: 0,
    }));

    if (chapter.boss) {
      boss = {
        ...chapter.boss,
        w: 44,
        h: 64,
        hp: chapter.boss.hp,
        maxHp: chapter.boss.hp,
        dir: -1,
        vx: 0,
        vy: 0,
        grounded: true,
        state: "idle", // idle | telegraph_dash | dash | stun | telegraph_volley | telegraph_slam | slam_air | dead
        stateTimer: 1.0,
        phase: 1,
        dashesLeft: 0,
        flash: 0,
        active: false,
        alive: true,
      };
    } else {
      boss = null;
    }

    projectiles = [];
    shockwaves = [];
    particles = [];
    ambient = [];
    initAmbient();

    activeSpawn = { x: chapter.spawn.x, y: chapter.spawn.y };
    resetPlayerToSpawn(true);

    cam.x = clamp(player.x - viewW * 0.35, 0, Math.max(0, chapter.width - viewW));
    cam.y = clamp(player.y - viewH * 0.55, 0, Math.max(0, chapter.height - viewH));

    bossHud.classList.add("hidden");
    updateHUD();
  }

  function initAmbient() {
    const theme = THEMES[chapter.theme];
    const count = chapter.rain > 0 ? Math.floor(70 * chapter.rain) : 34;
    for (let i = 0; i < count; i++) {
      ambient.push({
        x: Math.random() * viewW,
        y: Math.random() * viewH,
        speed: theme.ambientType === "rain" ? 420 + Math.random() * 260 : 28 + Math.random() * 44,
        drift: (Math.random() - 0.5) * 40,
        size: theme.ambientType === "rain" ? 12 + Math.random() * 12 : 2 + Math.random() * 3.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function resetPlayerToSpawn(fullReset = false) {
    player.x = activeSpawn.x;
    player.y = activeSpawn.y;
    player.vx = 0;
    player.vy = 0;
    player.dir = 1;
    player.grounded = false;
    player.onWall = 0;
    player.coyote = 0;
    player.jumpBuffer = 0;
    player.jumpsLeft = 2;
    player.canDash = true;
    player.dashTimer = 0;
    player.dashCooldown = 0;
    player.wallLock = 0;
    player.maxHp = tapasya ? 1 : 3;
    player.hp = player.maxHp;
    player.invuln = fullReset ? 0 : 0.9;
    player.dead = false;
    player.respawnTimer = 0;
    player.slashTimer = 0;
    player.slashCooldown = 0;
    player.slashHitIds.clear();
    initScarf();

    // Restore crumbling platforms on respawn so player isn't trapped
    platforms.forEach((p) => {
      if (p.kind === "crumble") {
        p.crumbleState = "solid";
        p.crumbleTimer = 0;
      }
    });
    lanterns.forEach((l) => {
      l.active = true;
      l.cooldown = 0;
    });
    projectiles = [];
    shockwaves = [];

    // If dying in boss room, reset boss cleanly
    if (boss && boss.active && boss.alive && !fullReset) {
      boss.x = chapter.boss.x;
      boss.y = chapter.boss.y;
      boss.hp = boss.maxHp;
      boss.phase = 1;
      boss.state = "idle";
      boss.stateTimer = 1.0;
      boss.vx = 0;
      boss.vy = 0;
      updateBossHUD();
    }
  }

  // =========================================================================
  // UI FLOW
  // =========================================================================
  function hideAllOverlays() {
    titleOverlay.classList.add("hidden");
    levelsOverlay.classList.add("hidden");
    storyOverlay.classList.add("hidden");
    clearOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
  }

  function showTitle() {
    mode = "title";
    stopNarration();
    hideAllOverlays();
    hud.classList.add("hidden");
    bossHud.classList.add("hidden");
    touchControls.classList.add("hidden");
    titleOverlay.classList.remove("hidden");
  }

  function showLevelSelect() {
    mode = "levels";
    stopNarration();
    hideAllOverlays();
    levelGrid.innerHTML = "";
    CHAPTERS.forEach((ch, idx) => {
      const card = document.createElement("button");
      card.className = "level-card";
      const done = saveData.completed[idx];
      const best = saveData.best[idx];
      card.innerHTML = `
        ${done ? '<span class="level-card-done">✦</span>' : ""}
        <div class="level-card-num">Chapter ${ch.numeral}</div>
        <div class="level-card-title">${ch.title}</div>
        <div class="level-card-diff ${ch.brutal ? "hard" : ""}">${ch.difficulty}</div>
        <div class="level-card-best">${best ? `Best: ${fmtTime(best.time)} · ☠ ${best.deaths}` : "Not cleared yet"}</div>
      `;
      card.addEventListener("click", () => {
        AgniAudio.startDrone();
        loadChapter(idx, false);
        showStoryIntro(idx === 0 && !saveData.completed[0]);
      });
      levelGrid.appendChild(card);
    });
    levelsOverlay.classList.remove("hidden");
  }

  let storyQueue = [];
  let storyIndex = 0;

  function renderStoryPortrait(kind) {
    if (!storyPortrait) return;
    const p = storyPortrait.getContext("2d");
    const W = storyPortrait.width;
    const H = storyPortrait.height;
    p.clearRect(0, 0, W, H);

    // Subtle warm radial glow backdrop
    const bg = p.createRadialGradient(W / 2, H * 0.44, 8, W / 2, H / 2, W * 0.56);
    if (kind === "vikram") {
      bg.addColorStop(0, "rgba(220, 38, 38, 0.38)");
      bg.addColorStop(1, "rgba(20, 8, 16, 0.96)");
    } else if (kind === "archer") {
      bg.addColorStop(0, "rgba(96, 165, 250, 0.25)");
      bg.addColorStop(1, "rgba(16, 18, 32, 0.96)");
    } else if (kind === "cannon") {
      bg.addColorStop(0, "rgba(249, 115, 22, 0.34)");
      bg.addColorStop(1, "rgba(20, 12, 16, 0.96)");
    } else if (kind === "beacon") {
      bg.addColorStop(0, "rgba(255, 225, 130, 0.45)");
      bg.addColorStop(1, "rgba(24, 12, 22, 0.96)");
    } else {
      bg.addColorStop(0, "rgba(245, 185, 66, 0.34)");
      bg.addColorStop(1, "rgba(26, 12, 22, 0.96)");
    }
    p.fillStyle = bg;
    p.fillRect(0, 0, W, H);

    p.save();
    if (kind === "beacon") {
      // Ornate sandstone cupola + signal brazier flame
      p.translate(W / 2, H * 0.72);
      p.fillStyle = "#4d2b24";
      p.fillRect(-34, -8, 68, 22);
      p.fillStyle = "#d99259";
      p.fillRect(-38, -12, 76, 8);
      p.fillStyle = "#2f1b1f";
      p.beginPath();
      p.moveTo(-24, -12);
      p.lineTo(24, -12);
      p.lineTo(18, -28);
      p.lineTo(-18, -28);
      p.closePath();
      p.fill();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 2;
      p.stroke();
      // Multi-layered golden flame
      const fg = p.createRadialGradient(0, -48, 4, 0, -48, 44);
      fg.addColorStop(0, "rgba(255, 248, 200, 0.95)");
      fg.addColorStop(0.5, "rgba(245, 158, 11, 0.5)");
      fg.addColorStop(1, "transparent");
      p.fillStyle = fg;
      p.beginPath();
      p.arc(0, -48, 44, 0, Math.PI * 2);
      p.fill();
      p.fillStyle = "#f97316";
      p.beginPath();
      p.moveTo(-20, -28);
      p.quadraticCurveTo(-24, -56, 0, -82);
      p.quadraticCurveTo(24, -56, 20, -28);
      p.closePath();
      p.fill();
      p.fillStyle = "#ffe680";
      p.beginPath();
      p.moveTo(-10, -28);
      p.quadraticCurveTo(-12, -48, 0, -68);
      p.quadraticCurveTo(12, -48, 10, -28);
      p.closePath();
      p.fill();
      p.fillStyle = "#fffbe6";
      p.beginPath();
      p.moveTo(-5, -28);
      p.quadraticCurveTo(-4, -40, 0, -52);
      p.quadraticCurveTo(4, -40, 5, -28);
      p.closePath();
      p.fill();
    } else if (kind === "tara") {
      p.translate(W / 2, H * 0.94);
      p.scale(2.15, 2.15);
      // Flowing scarf behind shoulder
      p.strokeStyle = "#f06d2f";
      p.lineWidth = 6;
      p.lineCap = "round";
      p.beginPath();
      p.moveTo(-8, -22);
      p.quadraticCurveTo(-24, -18, -32, -4);
      p.stroke();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 1.6;
      p.beginPath();
      p.moveTo(-8, -24);
      p.quadraticCurveTo(-23, -20, -31, -6);
      p.stroke();
      // Shoulders / angrakha tunic
      p.fillStyle = "#9e2432";
      p.beginPath();
      p.moveTo(-18, 0);
      p.lineTo(-12, -23);
      p.lineTo(12, -23);
      p.lineTo(18, 0);
      p.closePath();
      p.fill();
      // Gold diagonal baldric & neckline
      p.strokeStyle = "#f5b942";
      p.lineWidth = 2.4;
      p.beginPath();
      p.moveTo(-8, -23);
      p.lineTo(8, -2);
      p.moveTo(-5, -23);
      p.lineTo(0, -14);
      p.lineTo(5, -23);
      p.stroke();
      // Head
      p.fillStyle = "#f0c8a0";
      p.beginPath();
      p.arc(0, -35, 11, 0, Math.PI * 2);
      p.fill();
      // Hair & bun
      p.fillStyle = "#1b1117";
      p.beginPath();
      p.arc(-10, -38, 6, 0, Math.PI * 2);
      p.fill();
      p.beginPath();
      p.arc(0, -38, 11.2, Math.PI * 0.92, Math.PI * 2.15);
      p.fill();
      // Gold maang tikka & bindi
      p.fillStyle = "#f5b942";
      p.fillRect(-1, -46, 2, 7);
      p.beginPath();
      p.arc(0, -39, 1.9, 0, Math.PI * 2);
      p.fill();
      p.fillStyle = "#b8323e";
      p.beginPath();
      p.arc(2.5, -36.5, 1.2, 0, Math.PI * 2);
      p.fill();
      // Eyes
      p.fillStyle = "#1b1117";
      p.fillRect(3, -34, 2.8, 2.2);
      p.fillStyle = "#fff8d6";
      p.fillRect(4.3, -34, 1.1, 1.1);
      // Raised Agni Kataar blade glow
      p.save();
      p.translate(15, -18);
      p.rotate(-0.4);
      p.fillStyle = "#e5e7eb";
      p.beginPath();
      p.moveTo(0, -2);
      p.lineTo(14, 0);
      p.lineTo(0, 2.5);
      p.closePath();
      p.fill();
      p.fillStyle = "#f59e0b";
      p.fillRect(-2, -4, 3.2, 8);
      p.restore();
    } else if (kind === "vikram") {
      p.translate(W / 2, H * 0.96);
      p.scale(1.55, 1.55);
      // Royal crimson cape
      p.fillStyle = "#6e1420";
      p.beginPath();
      p.moveTo(-28, 0);
      p.lineTo(-22, -42);
      p.lineTo(22, -42);
      p.lineTo(28, 0);
      p.closePath();
      p.fill();
      // Armored torso & gold-trimmed pauldrons
      p.fillStyle = "#2b2133";
      p.fillRect(-22, -38, 44, 38);
      p.fillStyle = "#3a2e44";
      p.beginPath();
      p.arc(-22, -32, 10, Math.PI * 0.6, Math.PI * 1.9);
      p.arc(22, -32, 10, Math.PI * 1.1, Math.PI * 0.4);
      p.fill();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 2.2;
      p.strokeRect(-22, -38, 44, 38);
      // Sun crest medallion
      p.fillStyle = "#f5b942";
      p.beginPath();
      p.arc(0, -20, 6, 0, Math.PI * 2);
      p.fill();
      // Face & stern beard/moustache
      p.fillStyle = "#d9a980";
      p.beginPath();
      p.arc(0, -52, 13, 0, Math.PI * 2);
      p.fill();
      p.fillStyle = "#1d141a";
      p.beginPath();
      p.arc(0, -49, 12.2, 0.15, Math.PI - 0.15);
      p.fill();
      // Curved moustache
      p.strokeStyle = "#1a1216";
      p.lineWidth = 3;
      p.beginPath();
      p.moveTo(-10, -49);
      p.quadraticCurveTo(-4, -54, 0, -50);
      p.quadraticCurveTo(4, -54, 10, -49);
      p.stroke();
      // Glowing amber-red eyes
      p.fillStyle = "#fb923c";
      p.fillRect(-7, -55, 4, 2.5);
      p.fillRect(3, -55, 4, 2.5);
      // Grand crowned turban
      p.fillStyle = "#a32230";
      p.beginPath();
      p.ellipse(0, -64, 18, 11, 0, 0, Math.PI * 2);
      p.fill();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 2;
      p.beginPath();
      p.moveTo(-16, -63);
      p.quadraticCurveTo(0, -70, 16, -63);
      p.stroke();
      // Sarpech jewel & feather plume
      p.fillStyle = "#f5b942";
      p.fillRect(-5, -76, 10, 10);
      p.fillStyle = "#fde68a";
      p.beginPath();
      p.moveTo(2, -74);
      p.quadraticCurveTo(18, -86, 20, -68);
      p.quadraticCurveTo(10, -70, 2, -74);
      p.fill();
    } else if (kind === "sipahi") {
      p.translate(W / 2, H * 0.96);
      p.scale(1.85, 1.85);
      p.fillStyle = "#8f2326";
      p.fillRect(-16, -28, 32, 28);
      p.strokeStyle = "#f5b942";
      p.lineWidth = 2;
      p.beginPath();
      p.moveTo(-16, -12);
      p.lineTo(16, -12);
      p.stroke();
      // Round dhal shield
      p.fillStyle = "#4d2722";
      p.beginPath();
      p.arc(-14, -14, 10, 0, Math.PI * 2);
      p.fill();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 1.8;
      p.stroke();
      p.fillStyle = "#f5b942";
      p.beginPath();
      p.arc(-14, -14, 2, 0, Math.PI * 2);
      p.fill();
      // Face + Rajput moustache
      p.fillStyle = "#e0b38a";
      p.beginPath();
      p.arc(0, -39, 10.5, 0, Math.PI * 2);
      p.fill();
      p.strokeStyle = "#1f1414";
      p.lineWidth = 2.6;
      p.beginPath();
      p.moveTo(-8, -36);
      p.quadraticCurveTo(-3, -40, 0, -37);
      p.quadraticCurveTo(3, -40, 8, -36);
      p.stroke();
      p.fillStyle = "#1f1414";
      p.fillRect(-5, -42, 2.5, 2);
      p.fillRect(2.5, -42, 2.5, 2);
      // Saffron wrapped turban + kalgi
      p.fillStyle = "#d97706";
      p.beginPath();
      p.ellipse(0, -49, 14, 9, 0, 0, Math.PI * 2);
      p.fill();
      p.strokeStyle = "#fde68a";
      p.lineWidth = 1.5;
      p.beginPath();
      p.moveTo(-12, -48);
      p.quadraticCurveTo(0, -54, 12, -48);
      p.stroke();
      p.fillStyle = "#f5b942";
      p.fillRect(-2, -60, 4, 6);
    } else if (kind === "archer") {
      p.translate(W / 2, H * 0.96);
      p.scale(1.85, 1.85);
      // Quiver behind back
      p.fillStyle = "#5c3422";
      p.save();
      p.rotate(-0.28);
      p.fillRect(-16, -42, 7, 24);
      p.fillStyle = "#f97316";
      p.fillRect(-15, -47, 2, 6);
      p.fillRect(-12, -46, 2, 5);
      p.restore();
      // Indigo brigandine
      p.fillStyle = "#2f2b4a";
      p.fillRect(-14, -28, 28, 28);
      p.strokeStyle = "#d97706";
      p.lineWidth = 1.8;
      p.strokeRect(-14, -28, 28, 28);
      // Face
      p.fillStyle = "#dcb08a";
      p.beginPath();
      p.arc(0, -39, 10, 0, Math.PI * 2);
      p.fill();
      p.fillStyle = "#1c1824";
      p.fillRect(-4.5, -42, 2.6, 2);
      p.fillRect(2, -42, 2.6, 2);
      // Crimson wrapped turban
      p.fillStyle = "#9f2b3a";
      p.beginPath();
      p.ellipse(0, -49, 13.5, 8.5, 0, 0, Math.PI * 2);
      p.fill();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 1.4;
      p.beginPath();
      p.moveTo(-11, -48);
      p.quadraticCurveTo(0, -53, 11, -48);
      p.stroke();
      // Bow + flaming arrow tip
      p.strokeStyle = "#d97706";
      p.lineWidth = 2.6;
      p.beginPath();
      p.arc(10, -24, 16, -1.0, 1.0);
      p.stroke();
      p.fillStyle = "#fde68a";
      p.beginPath();
      p.arc(24, -24, 3.2, 0, Math.PI * 2);
      p.fill();
    } else if (kind === "cannon") {
      p.translate(W / 2, H * 0.66);
      p.scale(1.65, 1.65);
      // Timber carriage
      p.fillStyle = "#523226";
      p.fillRect(-26, 2, 52, 16);
      // Bronze barrel
      p.save();
      p.rotate(-0.3);
      p.fillStyle = "#332c3b";
      p.fillRect(-20, -14, 48, 20);
      p.fillStyle = "#d99259";
      p.fillRect(-6, -15, 5, 22);
      p.fillRect(20, -16, 7, 24);
      p.restore();
      // Spoked wheel
      p.fillStyle = "#3b231b";
      p.beginPath();
      p.arc(-6, 16, 12, 0, Math.PI * 2);
      p.fill();
      p.strokeStyle = "#f5b942";
      p.lineWidth = 2;
      p.stroke();
      // Fuse spark
      p.fillStyle = "#f97316";
      p.beginPath();
      p.arc(-22, -4, 4.5, 0, Math.PI * 2);
      p.fill();
      p.fillStyle = "#fff3b0";
      p.beginPath();
      p.arc(-22, -4, 2, 0, Math.PI * 2);
      p.fill();
    }
    p.restore();
  }

  function renderStoryScene() {
    const scene = storyQueue[storyIndex];
    if (!scene) return;
    const isLast = storyIndex === storyQueue.length - 1;
    const isHi = storyLang === "hi";
    const speaker = isHi && scene.speakerHi ? scene.speakerHi : scene.speaker;
    const title = isHi && scene.titleHi ? scene.titleHi : scene.title;
    const text = isHi && scene.textHi ? scene.textHi : scene.text;
    const quote = isHi && scene.quoteHi ? scene.quoteHi : (scene.quote || "");

    document.getElementById("story-numeral").textContent = scene.isPrologue ? "✺" : chapter.numeral;
    document.getElementById("story-tag").textContent = `${speaker}${tapasya ? (isHi ? " · तपस्या मोड" : " · Tapasya Mode") : ""}`;
    document.getElementById("story-title").textContent = title;
    const diffEl = document.getElementById("story-difficulty");
    if (scene.isPrologue) {
      diffEl.classList.add("hidden");
    } else {
      diffEl.classList.remove("hidden");
      diffEl.textContent = isHi ? `कठिनाई: ${chapter.difficulty}` : `Difficulty: ${chapter.difficulty}`;
      diffEl.className = `difficulty-pill${chapter.brutal ? " brutal" : ""}`;
    }
    document.getElementById("story-text").textContent = text;
    document.getElementById("story-quote").textContent = quote;
    renderStoryPortrait(scene.portrait || "tara");
    updateStoryControlsUI();

    // Progress dots
    if (storyDots) {
      storyDots.innerHTML = "";
      storyQueue.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = `story-dot${i === storyIndex ? " active" : ""}`;
        storyDots.appendChild(dot);
      });
    }

    if (btnStoryBack) {
      btnStoryBack.classList.toggle("hidden", storyIndex === 0);
      btnStoryBack.textContent = isHi ? "पीछे" : "Back";
    }
    btnStoryGo.textContent = isLast
      ? (isHi ? "अध्याय आरंभ करें" : "Enter Chapter")
      : (isHi ? "आगे बढ़ें →" : "Continue →");
    if (btnStorySkip) btnStorySkip.textContent = isHi ? "कथा छोड़ें" : "Skip Story";

    // Speak the story body cleanly without repeating header punctuation
    const spoken = quote ? `${text} ${quote}` : text;
    speakStory(spoken, storyLang, scene.portrait || "tara");
  }

  function showStoryIntro(includePrologue = false) {
    mode = "story";
    hideAllOverlays();
    hud.classList.add("hidden");
    bossHud.classList.add("hidden");
    touchControls.classList.add("hidden");

    const prologue =
      includePrologue && typeof PROLOGUE_SCENES !== "undefined"
        ? PROLOGUE_SCENES.map((s) => ({ ...s, isPrologue: true }))
        : [];
    const chScenes =
      chapter.storyScenes && chapter.storyScenes.length > 0
        ? chapter.storyScenes.map((s) => ({ ...s, isPrologue: false }))
        : [
            {
              speaker: `Chapter ${chapter.numeral}`,
              title: chapter.title,
              portrait: "tara",
              text: chapter.storyIntro,
              quote: chapter.storyQuote,
              isPrologue: false,
            },
          ];

    storyQueue = prologue.concat(chScenes);
    storyIndex = 0;
    renderStoryScene();
    storyOverlay.classList.remove("hidden");
  }

  function advanceStory() {
    if (storyIndex < storyQueue.length - 1) {
      storyIndex++;
      renderStoryScene();
    } else {
      startPlaying();
    }
  }

  function prevStory() {
    if (storyIndex > 0) {
      storyIndex--;
      renderStoryScene();
    }
  }

  function startPlaying() {
    mode = "playing";
    stopNarration();
    hideAllOverlays();
    hud.classList.remove("hidden");
    resize();
    AgniAudio.startDrone();
    if (boss && boss.active && boss.alive) {
      bossHud.classList.remove("hidden");
    }
    updateHUD();
  }

  function togglePause() {
    if (mode === "playing") {
      mode = "paused";
      pauseOverlay.classList.remove("hidden");
    } else if (mode === "paused") {
      mode = "playing";
      pauseOverlay.classList.add("hidden");
    }
  }

  function triggerChapterClear() {
    AgniAudio.playGong();
    totalTime += chapterTime;
    totalDeaths += chapterDeaths;
    const collectedHere = shards.filter((s) => s.collected).length;
    totalShardsCollected += collectedHere;

    // Save personal best
    saveData.completed[chapterIdx] = true;
    const prev = saveData.best[chapterIdx];
    if (!prev || chapterTime < prev.time) {
      saveData.best[chapterIdx] = { time: chapterTime, deaths: chapterDeaths };
    }
    persistSave();

    bossHud.classList.add("hidden");
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");

    if (chapterIdx === CHAPTERS.length - 1) {
      mode = "victory";
      const vicEl = document.getElementById("victory-story");
      const vicText = getVictoryText(storyLang);
      if (vicEl) vicEl.textContent = vicText;
      document.getElementById("vic-time").textContent = fmtTime(totalTime);
      document.getElementById("vic-deaths").textContent = String(totalDeaths);
      document.getElementById("vic-shards").textContent = `${totalShardsCollected}/${totalShardsPossible}`;
      victoryOverlay.classList.remove("hidden");
      speakStory(vicText, storyLang, "beacon");
    } else {
      mode = "clear";
      const outroText = storyLang === "hi" && chapter.storyOutroHi ? chapter.storyOutroHi : chapter.storyOutro;
      document.getElementById("clear-eyebrow").textContent = `Chapter ${chapter.numeral} Cleared`;
      document.getElementById("clear-title").textContent = chapter.title;
      document.getElementById("clear-story").textContent = outroText;
      document.getElementById("clear-time").textContent = fmtTime(chapterTime);
      document.getElementById("clear-deaths").textContent = String(chapterDeaths);
      document.getElementById("clear-shards").textContent = `${collectedHere}/${shards.length}`;
      clearOverlay.classList.remove("hidden");
      speakStory(outroText, storyLang, "beacon");
    }
  }

  function updateHUD() {
    hudLevel.textContent = chapter.shortName;
    hudDeaths.textContent = String(chapterDeaths);
    hudTimer.textContent = fmtTime(chapterTime);
    const collected = shards.filter((s) => s.collected).length;
    hudShards.textContent = `${collected}/${shards.length}`;
    hudModeBadge.classList.toggle("hidden", !tapasya);
    hudDashOrb.classList.toggle("ready", player.canDash && player.dashCooldown <= 0);

    // Hearts
    let html = "";
    for (let i = 0; i < player.maxHp; i++) {
      html += `<span class="heart-flame ${i < player.hp ? "full" : "lost"}"></span>`;
    }
    hudHearts.innerHTML = html;
  }

  function updateBossHUD() {
    if (!boss) return;
    const pct = clamp(boss.hp / boss.maxHp, 0, 1) * 100;
    bossBarFill.style.width = `${pct}%`;
    bossPhaseTag.textContent = boss.phase === 2 ? "Enraged · Sheesh Mahal" : "Iron Commander";
  }

  // =========================================================================
  // COMBAT & DAMAGE
  // =========================================================================
  function damagePlayer(amount, knockX = 0, instantKill = false) {
    if (player.dead || (!instantKill && (player.invuln > 0 || player.dashTimer > 0))) return;

    player.hp = instantKill ? 0 : Math.max(0, player.hp - amount);
    updateHUD();

    if (player.hp <= 0) {
      player.dead = true;
      player.respawnTimer = 0.52;
      chapterDeaths++;
      AgniAudio.playDeath();
      addShake(11, 0.28);
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 26, "#f59e0b", 260, 0.55, 420, 4.5);
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 14, "#ef4444", 190, 0.45, 360, 3.5);
      updateHUD();
    } else {
      AgniAudio.playHit();
      player.invuln = 1.05;
      hitstop = 0.06;
      addShake(7, 0.18);
      player.vx = knockX !== 0 ? knockX : -player.dir * 240;
      player.vy = -290;
      player.grounded = false;
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 14, "#ff9c6e", 210, 0.35, 300, 3.5);
    }
  }

  function getSlashBox() {
    const cx = player.x + player.w / 2;
    const cy = player.y + player.h / 2;
    const dx = player.slashDir.x;
    const dy = player.slashDir.y;
    if (dy > 0.5 && !player.grounded) {
      return { x: cx - 32, y: cy + 8, w: 64, h: 48 };
    }
    if (dx >= 0) {
      return { x: cx + 2, y: cy - 28, w: 58, h: 56 };
    }
    return { x: cx - 60, y: cy - 28, w: 58, h: 56 };
  }

  function performSlash() {
    if (player.slashCooldown > 0 || player.dead) return;
    player.slashTimer = SLASH_DUR;
    player.slashCooldown = SLASH_COOLDOWN;
    player.slashHitIds.clear();
    if (keys.down && !player.grounded) {
      player.slashDir = { x: 0, y: 1 };
    } else {
      player.slashDir = { x: player.dir, y: 0 };
    }
    AgniAudio.playSlash();
  }

  function checkSlashHits() {
    if (player.slashTimer <= 0) return;
    const box = getSlashBox();

    // Enemies
    for (const e of enemies) {
      if (!e.alive || player.slashHitIds.has("e" + e.id)) continue;
      const eBox = { x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h };
      if (aabb(box, eBox)) {
        player.slashHitIds.add("e" + e.id);
        e.hp -= 1;
        e.flash = 0.14;
        hitstop = 0.045;
        addShake(4.5, 0.1);
        spawnParticles(e.x, e.y - e.h / 2, 12, "#ffce5c", 220, 0.3, 280, 3.2);

        if (player.slashDir.y > 0.5) {
          player.vy = -510;
          player.canDash = true;
          player.jumpsLeft = 1;
        }

        if (e.hp <= 0) {
          e.alive = false;
          AgniAudio.playEnemyDown();
          spawnParticles(e.x, e.y - e.h / 2, 22, "#f06d2f", 260, 0.5, 360, 4);
        } else {
          AgniAudio.playParry();
        }
      }
    }

    // Boss
    if (boss && boss.active && boss.alive && !player.slashHitIds.has("boss")) {
      const bBox = { x: boss.x - boss.w / 2, y: boss.y - boss.h, w: boss.w, h: boss.h };
      if (aabb(box, bBox)) {
        player.slashHitIds.add("boss");
        boss.hp -= 1;
        boss.flash = 0.13;
        hitstop = 0.055;
        addShake(6.5, 0.14);
        spawnParticles(boss.x, boss.y - boss.h / 2, 16, "#ffe18c", 260, 0.38, 300, 3.8);
        AgniAudio.playParry();

        if (player.slashDir.y > 0.5) {
          player.vy = -540;
          player.canDash = true;
          player.jumpsLeft = 1;
        }

        // Phase 2 transition
        if (boss.phase === 1 && boss.hp <= Math.ceil(boss.maxHp * 0.55) && boss.hp > 0) {
          boss.phase = 2;
          addShake(11, 0.32);
          showToast("Rao Vikram enters a crimson fury!", 2.4);
          spawnParticles(boss.x, boss.y - 32, 34, "#ef4444", 320, 0.65, 220, 4.5);
          AgniAudio.playBossSlam();
        }

        if (boss.hp <= 0) {
          boss.alive = false;
          boss.state = "dead";
          bossDefeated = true;
          bossHud.classList.add("hidden");
          slowMoTimer = 0.7;
          addShake(16, 0.55);
          AgniAudio.playGong();
          spawnParticles(boss.x, boss.y - 32, 65, "#f5b942", 380, 0.95, 260, 5.2);
          spawnParticles(boss.x, boss.y - 32, 35, "#ffffff", 320, 0.7, 200, 3.5);
          showToast("Victory! Light the Golden Signal Beacon!", 3.2);
        }
        updateBossHUD();
      }
    }

    // Projectiles (deflect / destroy arrows & cannonballs!)
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i];
      const pBox = { x: pr.x - pr.r, y: pr.y - pr.r, w: pr.r * 2, h: pr.r * 2 };
      if (aabb(box, pBox)) {
        AgniAudio.playParry();
        hitstop = 0.03;
        addShake(3, 0.07);
        spawnParticles(pr.x, pr.y, 10, "#fff0b3", 190, 0.25, 180, 3);
        projectiles.splice(i, 1);
        player.canDash = true;
      }
    }
  }

  // =========================================================================
  // UPDATE LOOP
  // =========================================================================
  function update(rawDt) {
    let dt = Math.min(rawDt, 0.05);
    worldTime += dt;

    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0) toastEl.classList.add("hidden");
    }
    if (loreTimer > 0) {
      loreTimer -= dt;
      if (loreTimer <= 0) loreToastEl.classList.add("hidden");
    }

    // Ambient particles always drift
    updateAmbient(dt);

    if (mode !== "playing") return;

    if (slowMoTimer > 0) {
      slowMoTimer -= dt;
      dt *= 0.42;
    }

    if (hitstop > 0) {
      hitstop -= rawDt;
      return;
    }

    chapterTime += dt;

    if (shakeTime > 0) {
      shakeTime -= dt;
      if (shakeTime <= 0) shakeMag = 0;
    }

    // Storm lightning
    if (chapter.lightning) {
      nextLightning -= dt;
      if (nextLightning <= 0) {
        lightningAlpha = 0.55;
        nextLightning = 4.2 + Math.random() * 6.0;
      }
      if (lightningAlpha > 0) lightningAlpha = Math.max(0, lightningAlpha - dt * 2.2);
    }

    updatePlatforms(dt);
    updateSpikes(dt);
    updatePendulums(dt);
    updateLanterns(dt);
    updateBouncePads(dt);
    updatePlayer(dt);
    updateEnemies(dt);
    updateBoss(dt);
    updateProjectiles(dt);
    updateShockwaves(dt);
    updateCheckpoints();
    updateShards(dt);
    updateGoal();
    updateParticles(dt);

    // Camera follow with look-ahead
    const lookX = player.dir * 85;
    const targetX = clamp(player.x + lookX - viewW * 0.45, 0, Math.max(0, chapter.width - viewW));
    const targetY = clamp(player.y - viewH * 0.54, 0, Math.max(0, chapter.height - viewH));
    cam.x += (targetX - cam.x) * Math.min(1, dt * 6.5);
    cam.y += (targetY - cam.y) * Math.min(1, dt * 5.0);

    // Lock camera cleanly inside boss arena
    if (bossLocked && boss && boss.alive) {
      const arenaCenter = (boss.arenaMinX + boss.arenaMaxX) / 2 - viewW / 2;
      cam.x += (clamp(arenaCenter, 0, Math.max(0, chapter.width - viewW)) - cam.x) * Math.min(1, dt * 4);
    }

    updateHUD();
  }

  function updateAmbient(dt) {
    const theme = THEMES[chapter.theme];
    for (const a of ambient) {
      if (theme.ambientType === "rain") {
        a.y += a.speed * dt;
        a.x += (chapter.wind.x * 2.2 - 55) * dt;
      } else {
        a.y -= a.speed * dt;
        a.x += (Math.sin(worldTime * 1.4 + a.phase) * 28 + a.drift * 0.25) * dt;
      }
      if (a.y > viewH + 20) {
        a.y = -20;
        a.x = Math.random() * viewW;
      } else if (a.y < -20) {
        a.y = viewH + 20;
        a.x = Math.random() * viewW;
      }
      if (a.x < -20) a.x = viewW + 20;
      if (a.x > viewW + 20) a.x = -20;
    }
  }

  function updatePlatforms(dt) {
    for (const p of platforms) {
      p.dx = 0;
      p.dy = 0;
      if (p.kind === "moving") {
        const prevX = p.x;
        const prevY = p.y;
        p.phase += dt * p.speed;
        const t = (Math.sin(p.phase) + 1) * 0.5;
        p.x = p.baseX + (p.moveX || 0) * t;
        p.y = p.baseY + (p.moveY || 0) * t;
        p.dx = p.x - prevX;
        p.dy = p.y - prevY;
      } else if (p.kind === "crumble") {
        if (p.crumbleState === "shaking") {
          p.crumbleTimer -= dt;
          if (p.crumbleTimer <= 0) {
            p.crumbleState = "gone";
            p.crumbleTimer = 2.6;
            spawnParticles(p.x + p.w / 2, p.y + p.h / 2, 12, "#d99259", 150, 0.45, 420, 4);
          }
        } else if (p.crumbleState === "gone") {
          p.crumbleTimer -= dt;
          if (p.crumbleTimer <= 0) {
            p.crumbleState = "solid";
          }
        }
      }
    }
  }

  function updateSpikes(dt) {
    for (const s of spikes) {
      if (s.rhythm > 0) {
        s.phase += dt;
        const cycle = s.phase % s.rhythm;
        s.active = cycle < s.rhythm * 0.52;
      } else {
        s.active = true;
      }
    }
  }

  function updatePendulums(dt) {
    for (const p of pendulums) {
      p.angle = Math.sin(worldTime * p.speed + p.phase) * p.amp;
      p.bx = p.cx + Math.sin(p.angle) * p.length;
      p.by = p.cy + Math.cos(p.angle) * p.length;
    }
  }

  function updateLanterns(dt) {
    for (const l of lanterns) {
      if (!l.active) {
        l.cooldown -= dt;
        if (l.cooldown <= 0) l.active = true;
      }
    }
  }

  function updateBouncePads(dt) {
    for (const b of bouncePads) {
      if (b.squash > 0) b.squash = Math.max(0, b.squash - dt * 5);
    }
  }

  function updatePlayer(dt) {
    if (player.dead) {
      player.respawnTimer -= dt;
      if (player.respawnTimer <= 0) {
        resetPlayerToSpawn(false);
      }
      jumpJustPressed = false;
      dashJustPressed = false;
      slashJustPressed = false;
      return;
    }

    if (player.invuln > 0) player.invuln -= dt;
    if (player.dashCooldown > 0) player.dashCooldown -= dt;
    if (player.slashCooldown > 0) player.slashCooldown -= dt;
    if (player.wallLock > 0) player.wallLock -= dt;

    if (jumpJustPressed) {
      player.jumpBuffer = JUMP_BUFFER;
      jumpJustPressed = false;
    } else if (player.jumpBuffer > 0) {
      player.jumpBuffer -= dt;
    }

    if (slashJustPressed) {
      performSlash();
      slashJustPressed = false;
    }

    if (player.slashTimer > 0) {
      player.slashTimer -= dt;
      checkSlashHits();
    }

    const moveInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (moveInput !== 0 && player.dashTimer <= 0 && player.wallLock <= 0) {
      player.dir = moveInput;
    }

    // Start Agni Dash
    if (dashJustPressed && player.canDash && player.dashCooldown <= 0) {
      dashJustPressed = false;
      player.canDash = false;
      player.dashTimer = DASH_DUR;
      player.dashCooldown = DASH_COOLDOWN;
      let dx = moveInput;
      let dy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      if (dx === 0 && dy === 0) dx = player.dir;
      const len = Math.hypot(dx, dy) || 1;
      player.dashVx = (dx / len) * DASH_SPEED;
      player.dashVy = (dy / len) * DASH_SPEED;
      player.vx = player.dashVx;
      player.vy = player.dashVy;
      player.grounded = false;
      hitstop = 0.025;
      addShake(4, 0.09);
      AgniAudio.playDash();
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 12, "#f59e0b", 180, 0.28, 80, 3.5);
    } else {
      dashJustPressed = false;
    }

    if (player.dashTimer > 0) {
      player.dashTimer -= dt;
      player.vx = player.dashVx;
      player.vy = player.dashVy;
      spawnParticles(player.x + player.w / 2, player.y + player.h / 2, 2, "#fb923c", 60, 0.2, 0, 3);
      if (player.dashTimer <= 0) {
        player.vx *= 0.52;
        player.vy *= 0.45;
      }
    } else {
      // Horizontal movement + gentle level wind
      const windX = chapter.wind ? chapter.wind.x : 0;
      const accel = player.grounded ? GROUND_ACCEL : AIR_ACCEL;
      if (player.wallLock <= 0) {
        const targetVx = moveInput * RUN_SPEED + (player.grounded ? 0 : windX);
        if (player.vx < targetVx) {
          player.vx = Math.min(targetVx, player.vx + accel * dt);
        } else if (player.vx > targetVx) {
          player.vx = Math.max(targetVx, player.vx - accel * dt);
        }
      }

      // Gravity
      player.vy += GRAVITY * dt;
      if (player.onWall !== 0 && !player.grounded && player.vy > WALL_SLIDE_MAX && moveInput === player.onWall) {
        player.vy = WALL_SLIDE_MAX;
        if (Math.random() < 0.35) {
          spawnParticles(
            player.onWall === 1 ? player.x + player.w : player.x,
            player.y + player.h * 0.65,
            1,
            "#e8c391",
            45,
            0.22,
            120,
            2.2
          );
        }
      } else if (player.vy > MAX_FALL) {
        player.vy = MAX_FALL;
      }
    }

    // Coyote time
    if (player.grounded) {
      player.coyote = COYOTE_TIME;
      player.jumpsLeft = 2;
      player.canDash = true;
    } else if (player.coyote > 0) {
      player.coyote -= dt;
    }

    // Execute buffered jump
    if (player.jumpBuffer > 0) {
      if (player.coyote > 0) {
        player.vy = JUMP_VEL;
        player.grounded = false;
        player.coyote = 0;
        player.jumpBuffer = 0;
        player.jumpsLeft = 1;
        player.dashTimer = 0;
        AgniAudio.playJump();
        spawnParticles(player.x + player.w / 2, player.y + player.h, 6, "#f5d7a0", 90, 0.22, 160, 2.5);
      } else if (player.onWall !== 0 && !player.grounded) {
        player.vx = -player.onWall * WALL_JUMP_VX;
        player.vy = WALL_JUMP_VY;
        player.dir = -player.onWall;
        player.wallLock = 0.13;
        player.jumpBuffer = 0;
        player.jumpsLeft = 1;
        player.dashTimer = 0;
        AgniAudio.playWallJump();
        spawnParticles(
          player.onWall === 1 ? player.x + player.w : player.x,
          player.y + player.h * 0.5,
          8,
          "#ffe18c",
          120,
          0.26,
          160,
          2.8
        );
      } else if (player.jumpsLeft > 0) {
        player.vy = DOUBLE_JUMP_VEL;
        player.jumpsLeft--;
        player.jumpBuffer = 0;
        player.dashTimer = 0;
        AgniAudio.playDoubleJump();
        spawnParticles(player.x + player.w / 2, player.y + player.h, 10, "#ffcf5c", 130, 0.3, 60, 3);
      }
    }

    // Variable jump height cut
    if (!keys.jumpHeld && player.vy < -220 && player.dashTimer <= 0) {
      player.vy *= 0.86;
    }

    // Move & resolve collisions X then Y
    player.x += player.vx * dt;
    player.onWall = 0;

    // Arena lock boundaries during boss fight
    if (bossLocked && boss && boss.alive) {
      if (player.x < boss.arenaMinX) {
        player.x = boss.arenaMinX;
        player.vx = Math.max(0, player.vx);
      }
    } else if (player.x < 0) {
      player.x = 0;
      player.vx = 0;
    }
    if (player.x + player.w > chapter.width - 10) {
      player.x = chapter.width - 10 - player.w;
      player.vx = 0;
    }

    for (const p of platforms) {
      if (p.kind === "crumble" && p.crumbleState === "gone") continue;
      if (aabb(player, p)) {
        if (player.vx > 0) {
          player.x = p.x - player.w;
          player.vx = 0;
          player.onWall = 1;
        } else if (player.vx < 0) {
          player.x = p.x + p.w;
          player.vx = 0;
          player.onWall = -1;
        }
      }
    }

    const wasGrounded = player.grounded;
    player.grounded = false;
    player.y += player.vy * dt;

    for (const p of platforms) {
      if (p.kind === "crumble" && p.crumbleState === "gone") continue;
      if (aabb(player, p)) {
        if (player.vy >= 0) {
          player.y = p.y - player.h;
          player.vy = 0;
          player.grounded = true;
          // Ride moving platforms
          if (p.kind === "moving") {
            player.x += p.dx;
            player.y += p.dy;
          }
          // Trigger crumble
          if (p.kind === "crumble" && p.crumbleState === "solid") {
            p.crumbleState = "shaking";
            p.crumbleTimer = tapasya ? 0.36 : 0.55;
          }
        } else if (player.vy < 0) {
          player.y = p.y + p.h;
          player.vy = 0;
        }
      }
    }

    if (!wasGrounded && player.grounded) {
      spawnParticles(player.x + player.w / 2, player.y + player.h, 5, "#e0c090", 75, 0.2, 220, 2.2);
    }

    // Bounce pads (Tabla / Silk Awning pads)
    for (const b of bouncePads) {
      if (aabb(player, b) && player.vy >= -40) {
        player.vy = b.power;
        player.grounded = false;
        player.jumpsLeft = 1;
        player.canDash = true;
        player.dashTimer = 0;
        b.squash = 1.0;
        AgniAudio.playBounce();
        addShake(3.5, 0.08);
        spawnParticles(b.x + b.w / 2, b.y, 12, "#ffcf5c", 160, 0.32, 180, 3);
      }
    }

    // Diya Lanterns (refresh dash & double jump!)
    const pcx = player.x + player.w / 2;
    const pcy = player.y + player.h / 2;
    for (const l of lanterns) {
      if (!l.active) continue;
      if (Math.hypot(pcx - l.x, pcy - l.y) < 34) {
        l.active = false;
        l.cooldown = 2.4;
        player.canDash = true;
        player.dashCooldown = 0;
        player.jumpsLeft = 1;
        AgniAudio.playLantern();
        spawnParticles(l.x, l.y, 14, "#ffe18c", 190, 0.36, 40, 3.4);
      }
    }

    // Spikes
    for (const s of spikes) {
      if (!s.active) continue;
      const hurtBox = { x: s.x + 4, y: s.y + 4, w: s.w - 8, h: s.h - 4 };
      if (aabb(player, hurtBox)) {
        damagePlayer(1, -player.dir * 220);
      }
    }

    // Pendulums
    for (const p of pendulums) {
      if (Math.hypot(pcx - p.bx, pcy - p.by) < 28) {
        damagePlayer(1, Math.sign(pcx - p.bx || 1) * 290);
      }
    }

    // Bottomless fall pit
    if (player.y > chapter.height + 60) {
      damagePlayer(99, 0, true);
    }

    // Animation cycle & flowing scarf
    if (player.grounded && Math.abs(player.vx) > 20) {
      player.runCycle += dt * 13;
    } else {
      player.runCycle += dt * 2;
    }

    const anchorX = player.x + player.w / 2 - player.dir * 5;
    const anchorY = player.y + 13;
    player.scarf[0].x = anchorX;
    player.scarf[0].y = anchorY;
    for (let i = 1; i < player.scarf.length; i++) {
      const prev = player.scarf[i - 1];
      const cur = player.scarf[i];
      cur.x -= player.dir * 42 * dt;
      cur.y += (Math.sin(worldTime * 9 + i * 0.9) * 35 + 14) * dt;
      const dx = cur.x - prev.x;
      const dy = cur.y - prev.y;
      const dist = Math.hypot(dx, dy) || 1;
      const segLen = 5.5;
      if (dist > segLen) {
        cur.x = prev.x + (dx / dist) * segLen;
        cur.y = prev.y + (dy / dist) * segLen;
      }
    }
  }

  function updateEnemies(dt) {
    const pcx = player.x + player.w / 2;
    const pcy = player.y + player.h / 2;

    for (const e of enemies) {
      if (!e.alive) continue;
      if (e.flash > 0) e.flash -= dt;

      if (e.type === "sipahi") {
        if (e.lungeCooldown > 0) e.lungeCooldown -= dt;
        const dist = Math.abs(pcx - e.x);
        const sameY = Math.abs(pcy - (e.y - 20)) < 68;

        if (e.lungeTimer > 0) {
          e.lungeTimer -= dt;
          e.x += e.dir * 215 * dt;
        } else if (dist < 155 && sameY && e.lungeCooldown <= 0) {
          e.dir = pcx >= e.x ? 1 : -1;
          e.telegraph += dt;
          if (e.telegraph >= 0.42) {
            e.telegraph = 0;
            e.lungeTimer = 0.28;
            e.lungeCooldown = 1.6;
          }
        } else {
          e.telegraph = 0;
          e.x += e.vx * dt;
          if (e.x <= e.minX) {
            e.x = e.minX;
            e.vx = Math.abs(e.vx);
            e.dir = 1;
          } else if (e.x >= e.maxX) {
            e.x = e.maxX;
            e.vx = -Math.abs(e.vx);
            e.dir = -1;
          }
        }
        e.x = clamp(e.x, e.minX, e.maxX);
      } else if (e.type === "archer" || e.type === "cannon") {
        const dx = pcx - e.x;
        const inRange = Math.abs(dx) < (e.type === "cannon" ? 760 : 560);
        if (inRange) {
          e.dir = dx >= 0 ? 1 : -1;
          e.fireTimer -= dt;
          e.telegraph = e.fireTimer < 0.48 ? 1 - e.fireTimer / 0.48 : 0;
          if (e.fireTimer <= 0) {
            e.fireTimer = e.fireRate;
            e.telegraph = 0;
            if (e.type === "archer") {
              AgniAudio.playArrow();
              projectiles.push({
                kind: "arrow",
                x: e.x + e.dir * 14,
                y: e.y - 26,
                vx: e.dir * (tapasya ? 430 : 350),
                vy: 0,
                r: 7,
                gravity: 0,
                life: 3.0,
              });
            } else {
              AgniAudio.playCannon();
              addShake(3.2, 0.1);
              spawnParticles(e.x + e.dir * 20, e.y - 18, 10, "#fb923c", 140, 0.35, -40, 4);
              projectiles.push({
                kind: "cannonball",
                x: e.x + e.dir * 22,
                y: e.y - 18,
                vx: e.dir * (tapasya ? 365 : 310),
                vy: -310,
                r: 11,
                gravity: 690,
                life: 3.4,
              });
            }
          }
        } else {
          e.telegraph = 0;
        }
      }

      // Contact damage with player (unless dashing through with i-frames!)
      const eBox = { x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h };
      if (!player.dead && aabb(player, eBox)) {
        damagePlayer(1, Math.sign(pcx - e.x || 1) * 260);
      }
    }
  }

  function updateBoss(dt) {
    if (!boss || !boss.alive) return;

    if (!boss.active) {
      if (player.x > boss.triggerX) {
        boss.active = true;
        bossLocked = true;
        bossHud.classList.remove("hidden");
        updateBossHUD();
        AgniAudio.playGong();
        addShake(7, 0.25);
        showToast("Rao Vikram blocks the Signal Beacon!", 2.5);
      }
      return;
    }

    if (boss.flash > 0) boss.flash -= dt;
    const pcx = player.x + player.w / 2;
    const speedMult = boss.phase === 2 ? 1.28 : 1.0;

    boss.stateTimer -= dt;

    if (boss.state === "idle") {
      boss.dir = pcx >= boss.x ? 1 : -1;
      boss.vx = 0;
      if (boss.stateTimer <= 0) {
        const roll = Math.random();
        if (boss.phase === 2 && roll < 0.36) {
          boss.state = "telegraph_slam";
          boss.stateTimer = 0.55;
        } else if (roll < 0.68) {
          boss.state = "telegraph_dash";
          boss.stateTimer = boss.phase === 2 ? 0.45 : 0.62;
          boss.dashesLeft = boss.phase === 2 ? 2 : 1;
        } else {
          boss.state = "telegraph_volley";
          boss.stateTimer = 0.55;
        }
      }
    } else if (boss.state === "telegraph_dash") {
      boss.dir = pcx >= boss.x ? 1 : -1;
      if (boss.stateTimer <= 0) {
        boss.state = "dash";
        boss.stateTimer = 0.55;
        boss.vx = boss.dir * 520 * speedMult;
        AgniAudio.playDash();
        addShake(4, 0.1);
      }
    } else if (boss.state === "dash") {
      boss.x += boss.vx * dt;
      spawnParticles(boss.x, boss.y - 28, 2, "#dc2626", 80, 0.25, 0, 3.5);
      if (boss.x <= boss.arenaMinX + 26 || boss.x >= boss.arenaMaxX - 26 || boss.stateTimer <= 0) {
        boss.x = clamp(boss.x, boss.arenaMinX + 26, boss.arenaMaxX - 26);
        addShake(7, 0.16);
        AgniAudio.playBossSlam();
        boss.dashesLeft--;
        if (boss.dashesLeft > 0) {
          boss.state = "telegraph_dash";
          boss.stateTimer = 0.38;
        } else {
          boss.state = "stun";
          boss.stateTimer = boss.phase === 2 ? 0.95 : 1.25;
        }
      }
    } else if (boss.state === "telegraph_volley") {
      boss.dir = pcx >= boss.x ? 1 : -1;
      if (boss.stateTimer <= 0) {
        AgniAudio.playArrow();
        const count = boss.phase === 2 ? 5 : 3;
        const spread = boss.phase === 2 ? 0.22 : 0.2;
        const baseAng = Math.atan2((player.y + 18) - (boss.y - 36), pcx - boss.x);
        for (let i = 0; i < count; i++) {
          const offset = (i - (count - 1) / 2) * spread;
          const spd = (boss.phase === 2 ? 420 : 350) * (tapasya ? 1.12 : 1.0);
          projectiles.push({
            kind: "arrow",
            x: boss.x + boss.dir * 20,
            y: boss.y - 36,
            vx: Math.cos(baseAng + offset) * spd,
            vy: Math.sin(baseAng + offset) * spd,
            r: 8,
            gravity: 0,
            life: 3.0,
          });
        }
        boss.state = "idle";
        boss.stateTimer = boss.phase === 2 ? 0.9 : 1.2;
      }
    } else if (boss.state === "telegraph_slam") {
      boss.dir = pcx >= boss.x ? 1 : -1;
      if (boss.stateTimer <= 0) {
        boss.state = "slam_air";
        boss.vy = -660;
        boss.vx = clamp((pcx - boss.x) * 1.45, -360, 360);
        boss.grounded = false;
        AgniAudio.playJump();
      }
    } else if (boss.state === "slam_air") {
      boss.vy += GRAVITY * 1.08 * dt;
      boss.x += boss.vx * dt;
      boss.y += boss.vy * dt;
      boss.x = clamp(boss.x, boss.arenaMinX + 28, boss.arenaMaxX - 28);
      if (boss.y >= 560) {
        boss.y = 560;
        boss.vy = 0;
        boss.vx = 0;
        boss.grounded = true;
        AgniAudio.playBossSlam();
        addShake(11, 0.28);
        spawnParticles(boss.x, boss.y, 24, "#f59e0b", 260, 0.45, 220, 4);
        // Send two low crimson shockwaves!
        shockwaves.push({ x: boss.x - 24, y: 560, vx: -360, w: 34, h: 36, life: 2.6 });
        shockwaves.push({ x: boss.x + 24, y: 560, vx: 360, w: 34, h: 36, life: 2.6 });
        boss.state = "stun";
        boss.stateTimer = 0.95;
      }
    } else if (boss.state === "stun") {
      boss.vx = 0;
      if (boss.stateTimer <= 0) {
        boss.state = "idle";
        boss.stateTimer = boss.phase === 2 ? 0.55 : 0.85;
      }
    }

    // Contact damage
    const bBox = { x: boss.x - boss.w / 2 + 4, y: boss.y - boss.h + 6, w: boss.w - 8, h: boss.h - 6 };
    if (!player.dead && aabb(player, bBox)) {
      damagePlayer(1, Math.sign(pcx - boss.x || 1) * 320);
    }
  }

  function updateProjectiles(dt) {
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i];
      pr.life -= dt;
      pr.vy += pr.gravity * dt;
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;

      if (pr.life <= 0 || pr.y > chapter.height + 40) {
        projectiles.splice(i, 1);
        continue;
      }

      // Check player hit
      const pBox = { x: pr.x - pr.r, y: pr.y - pr.r, w: pr.r * 2, h: pr.r * 2 };
      if (!player.dead && aabb(player, pBox)) {
        damagePlayer(1, Math.sign(pr.vx || 1) * 240);
        if (player.dashTimer <= 0) {
          spawnParticles(pr.x, pr.y, 10, "#fb923c", 160, 0.3, 180, 3);
          projectiles.splice(i, 1);
        }
        continue;
      }

      // Hit solid wall
      let hitWall = false;
      for (const p of platforms) {
        if (p.kind === "crumble" && p.crumbleState === "gone") continue;
        if (pr.kind === "cannonball" && aabb(pBox, p)) {
          hitWall = true;
          spawnParticles(pr.x, pr.y, 12, "#d99259", 180, 0.38, 300, 3.5);
          break;
        }
      }
      if (hitWall) projectiles.splice(i, 1);
    }
  }

  function updateShockwaves(dt) {
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.x += sw.vx * dt;
      sw.life -= dt;
      if (Math.random() < 0.5) {
        spawnParticles(sw.x, sw.y - 6, 1, "#ef4444", 70, 0.22, -60, 3);
      }
      const box = { x: sw.x - sw.w / 2, y: sw.y - sw.h, w: sw.w, h: sw.h };
      if (!player.dead && aabb(player, box)) {
        damagePlayer(1, Math.sign(sw.vx) * 280);
      }
      if (sw.life <= 0 || sw.x < 940 || sw.x > 2100) {
        shockwaves.splice(i, 1);
      }
    }
  }

  function updateCheckpoints() {
    if (tapasya) return; // Zero checkpoints in Tapasya mode!
    for (const cp of checkpoints) {
      if (!cp.activated && Math.hypot(player.x + player.w / 2 - cp.x, player.y + player.h / 2 - (cp.y - 24)) < 48) {
        cp.activated = true;
        activeSpawn = { x: cp.x - player.w / 2, y: cp.y - player.h - 4 };
        player.hp = player.maxHp; // Heal at lit shrine checkpoint
        AgniAudio.playBell();
        spawnParticles(cp.x, cp.y - 34, 18, "#ffe18c", 180, 0.55, 60, 3.6);
        showToast("Shrine Checkpoint Lit · Vitality Restored", 2.0);
      }
    }
  }

  function updateShards(dt) {
    for (const sh of shards) {
      sh.bob += dt * 3.0;
      if (sh.collected) continue;
      if (Math.hypot(player.x + player.w / 2 - sh.x, player.y + player.h / 2 - (sh.y + Math.sin(sh.bob) * 6)) < 32) {
        sh.collected = true;
        AgniAudio.playShard();
        spawnParticles(sh.x, sh.y, 22, "#ffe18c", 210, 0.58, 40, 3.8);
        showLore(sh.lore, 4.8);
      }
    }
  }

  function updateGoal() {
    if (chapter.goal.requiresBoss && !bossDefeated) return;
    if (Math.hypot(player.x + player.w / 2 - chapter.goal.x, player.y + player.h / 2 - chapter.goal.y) < 52) {
      triggerChapterClear();
    }
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      pt.vy += pt.gravity * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
    }
  }

  // =========================================================================
  // RENDERER (Rich Layered 2D Rajput Vector Art)
  // =========================================================================
  function render() {
    const theme = THEMES[chapter.theme];

    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
    skyGrad.addColorStop(0, theme.skyTop);
    skyGrad.addColorStop(0.55, theme.skyMid);
    skyGrad.addColorStop(1, theme.skyBot);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Moon / Sun disk with soft halo
    const moonX = viewW * 0.76 - cam.x * 0.03;
    const moonY = viewH * 0.22;
    const halo = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, 160);
    halo.addColorStop(0, theme.moon + "99");
    halo.addColorStop(0.4, theme.moon + "28");
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 160, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.moon;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 38, 0, Math.PI * 2);
    ctx.fill();

    // Parallax Rajput skyline (chhatri domes, minarets, palace walls)
    drawParallaxSkyline(theme.farHill, 0.14, viewH * 0.68, 1.0, false);
    drawParallaxSkyline(theme.midArch, 0.28, viewH * 0.77, 1.25, true);

    // World space transform with screen shake
    const sx = shakeTime > 0 ? (Math.random() - 0.5) * shakeMag * 2 : 0;
    const sy = shakeTime > 0 ? (Math.random() - 0.5) * shakeMag * 2 : 0;
    ctx.save();
    ctx.translate(-Math.round(cam.x - sx), -Math.round(cam.y - sy));

    // Chapter V Sheesh Mahal mirror pillars backdrop
    if (chapter.theme === "palace") {
      drawMirrorHallBackdrop();
    }

    // Marigold garlands draped between pillars
    drawGarlands();

    // Platforms
    for (const p of platforms) {
      drawPlatform(p, theme);
    }

    // Bounce pads (Tabla / Silk Pads)
    for (const b of bouncePads) {
      drawBouncePad(b);
    }

    // Spikes
    for (const s of spikes) {
      drawSpikes(s);
    }

    // Pendulums
    for (const p of pendulums) {
      drawPendulum(p);
    }

    // Diya Lanterns
    for (const l of lanterns) {
      drawLantern(l);
    }

    // Checkpoints
    for (const cp of checkpoints) {
      drawCheckpoint(cp);
    }

    // Lore Shards
    for (const sh of shards) {
      if (!sh.collected) drawShard(sh);
    }

    // Goal Gate / Signal Beacon
    drawGoal(chapter.goal, theme);

    // Enemies
    for (const e of enemies) {
      if (e.alive) drawEnemy(e);
    }

    // Boss
    if (boss && boss.alive) {
      drawBoss(boss);
    }

    // Shockwaves
    for (const sw of shockwaves) {
      drawShockwave(sw);
    }

    // Projectiles
    for (const pr of projectiles) {
      drawProjectile(pr);
    }

    // Player (Tara)
    if (!player.dead) {
      drawPlayer();
    }

    // Particles
    for (const pt of particles) {
      const alpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    // Ambient foreground (rain / embers / petals)
    drawAmbient(theme);

    // Storm lightning flash
    if (lightningAlpha > 0) {
      ctx.fillStyle = `rgba(220, 232, 255, ${lightningAlpha})`;
      ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  function drawParallaxSkyline(color, factor, baseY, scale, showWindows) {
    ctx.fillStyle = color;
    const span = 340 * scale;
    const startIdx = Math.floor((cam.x * factor) / span) - 1;
    const count = Math.ceil(viewW / span) + 3;

    for (let i = startIdx; i < startIdx + count; i++) {
      const ox = i * span - cam.x * factor;
      const seed = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      const h = (80 + seed * 105) * scale;
      const w = span * 0.86;
      const topY = baseY - h;

      // Fort block
      ctx.fillRect(ox, topY, w, viewH - topY);

      // Battlement merlons
      for (let m = 0; m < 6; m++) {
        ctx.fillRect(ox + m * (w / 6) + 4, topY - 12 * scale, w / 10, 14 * scale);
      }

      // Chhatri Onion Dome
      const domeX = ox + w * (0.25 + seed * 0.45);
      const domeY = topY - 10 * scale;
      ctx.beginPath();
      ctx.arc(domeX, domeY - 18 * scale, 26 * scale, Math.PI, 0);
      ctx.lineTo(domeX + 26 * scale, domeY);
      ctx.lineTo(domeX - 26 * scale, domeY);
      ctx.closePath();
      ctx.fill();

      // Spire finial
      ctx.fillRect(domeX - 2, domeY - 58 * scale, 4, 20 * scale);

      // Warm glowing jharokha windows
      if (showWindows) {
        ctx.fillStyle = "rgba(245, 185, 66, 0.32)";
        for (let wx = ox + 28 * scale; wx < ox + w - 28 * scale; wx += 48 * scale) {
          ctx.beginPath();
          ctx.arc(wx, topY + 38 * scale, 6 * scale, Math.PI, 0);
          ctx.lineTo(wx + 6 * scale, topY + 52 * scale);
          ctx.lineTo(wx - 6 * scale, topY + 52 * scale);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = color;
      }
    }
  }

  function drawMirrorHallBackdrop() {
    ctx.fillStyle = "rgba(255, 215, 160, 0.06)";
    for (let x = 980; x <= 2040; x += 132) {
      ctx.fillRect(x, 120, 48, 440);
      ctx.strokeStyle = "rgba(245, 185, 66, 0.25)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 120, 48, 440);
      // Pointed Mughal arch top
      ctx.beginPath();
      ctx.moveTo(x, 180);
      ctx.quadraticCurveTo(x + 24, 120, x + 48, 180);
      ctx.stroke();
    }
  }

  function drawGarlands() {
    if (chapter.theme === "ramparts" || chapter.theme === "palace") return;
    ctx.strokeStyle = "rgba(245, 158, 11, 0.55)";
    ctx.lineWidth = 2;
    for (let x = 160; x < chapter.width - 200; x += 480) {
      ctx.beginPath();
      ctx.moveTo(x, 150);
      ctx.quadraticCurveTo(x + 110, 210, x + 220, 150);
      ctx.stroke();
      for (let t = 0.1; t <= 0.9; t += 0.16) {
        const gx = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * (x + 110) + t * t * (x + 220);
        const gy = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 210 + t * t * 150;
        ctx.fillStyle = t % 0.32 < 0.16 ? "#f97316" : "#fbbf24";
        ctx.beginPath();
        ctx.arc(gx, gy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawPlatform(p, theme) {
    if (p.kind === "crumble" && p.crumbleState === "gone") {
      ctx.strokeStyle = "rgba(245, 185, 66, 0.25)";
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(p.x + 2, p.y + 2, p.w - 4, p.h - 4);
      ctx.setLineDash([]);
      return;
    }

    const jitterX = p.kind === "crumble" && p.crumbleState === "shaking" ? (Math.random() - 0.5) * 5 : 0;
    const x = p.x + jitterX;
    const y = p.y;

    if (p.kind === "awning") {
      // Striped silk bazaar awning
      const stripes = 6;
      const sw = p.w / stripes;
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#c83232" : "#f5c55a";
        ctx.fillRect(x + i * sw, y, sw + 0.5, p.h);
      }
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(x, y + p.h - 5, p.w, 5);
      return;
    }

    if (p.kind === "wood" || p.kind === "moving") {
      ctx.fillStyle = "#5a3222";
      ctx.fillRect(x, y, p.w, p.h);
      ctx.fillStyle = "#a36339";
      ctx.fillRect(x, y, p.w, 6);
      ctx.strokeStyle = "rgba(245, 185, 66, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 1, y + 1, p.w - 2, p.h - 2);
      return;
    }

    if (p.kind === "pillar") {
      ctx.fillStyle = "#4d2c20";
      ctx.fillRect(x, y, p.w, p.h);
      return;
    }

    // Sandstone / Wall / Marble / Crumble
    const grad = ctx.createLinearGradient(x, y, x, y + Math.min(p.h, 160));
    grad.addColorStop(0, p.kind === "crumble" ? "#c97a49" : theme.stoneMain);
    grad.addColorStop(1, theme.stoneDark);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, p.w, p.h);

    // Carved top trim
    ctx.fillStyle = p.kind === "crumble" ? "#f5b942" : theme.stoneTop;
    ctx.fillRect(x, y, p.w, 8);

    // Subtle Rajput diamond inlay along top edge
    if (p.w >= 90) {
      ctx.fillStyle = "rgba(255, 225, 140, 0.35)";
      for (let ix = x + 16; ix < x + p.w - 16; ix += 28) {
        ctx.beginPath();
        ctx.moveTo(ix, y + 12);
        ctx.lineTo(ix + 5, y + 17);
        ctx.lineTo(ix, y + 22);
        ctx.lineTo(ix - 5, y + 17);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Wall-jump chalk grip marks
    if (p.kind === "wall") {
      ctx.fillStyle = "rgba(255, 230, 175, 0.25)";
      for (let wy = y + 20; wy < y + p.h - 20; wy += 32) {
        ctx.fillRect(x + 2, wy, 5, 14);
        ctx.fillRect(x + p.w - 7, wy, 5, 14);
      }
    }
  }

  function drawBouncePad(b) {
    const sy = b.squash * 5;
    ctx.fillStyle = "#4d2318";
    ctx.fillRect(b.x, b.y + sy + 4, b.w, b.h - sy);
    ctx.fillStyle = "#f5b942";
    ctx.beginPath();
    ctx.ellipse(b.x + b.w / 2, b.y + sy + 5, b.w / 2, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff5c8";
    ctx.beginPath();
    ctx.ellipse(b.x + b.w / 2, b.y + sy + 4, b.w * 0.26, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawSpikes(s) {
    const count = Math.max(2, Math.floor(s.w / 14));
    const sw = s.w / count;
    if (!s.active) {
      ctx.fillStyle = "rgba(180, 150, 130, 0.45)";
      ctx.fillRect(s.x, s.y + s.h - 4, s.w, 4);
      return;
    }
    for (let i = 0; i < count; i++) {
      const bx = s.x + i * sw;
      ctx.fillStyle = "#d9c4b0";
      ctx.beginPath();
      ctx.moveTo(bx + 1, s.y + s.h);
      ctx.lineTo(bx + sw / 2, s.y);
      ctx.lineTo(bx + sw - 1, s.y + s.h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#b8323e";
      ctx.beginPath();
      ctx.moveTo(bx + sw * 0.32, s.y + 7);
      ctx.lineTo(bx + sw / 2, s.y);
      ctx.lineTo(bx + sw * 0.68, s.y + 7);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawPendulum(p) {
    ctx.strokeStyle = "#b8965f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p.cx, p.cy);
    ctx.lineTo(p.bx, p.by);
    ctx.stroke();

    // Ornate spiked brass censer blade
    ctx.fillStyle = "#4f3224";
    ctx.beginPath();
    ctx.arc(p.bx, p.by, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#ff7c3a";
    ctx.beginPath();
    ctx.arc(p.bx, p.by, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawLantern(l) {
    const pulse = 1 + Math.sin(worldTime * 5 + l.x) * 0.12;
    if (l.active) {
      const glow = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, 38 * pulse);
      glow.addColorStop(0, "rgba(255, 225, 130, 0.9)");
      glow.addColorStop(0.5, "rgba(245, 158, 11, 0.3)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(l.x, l.y, 38 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Brass diamond lantern
      ctx.fillStyle = "#ffe18c";
      ctx.beginPath();
      ctx.moveTo(l.x, l.y - 14);
      ctx.lineTo(l.x + 11, l.y);
      ctx.lineTo(l.x, l.y + 14);
      ctx.lineTo(l.x - 11, l.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#c2410c";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.strokeStyle = "rgba(245, 185, 66, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(l.x, l.y, 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawCheckpoint(cp) {
    ctx.fillStyle = "#5c3b2c";
    ctx.fillRect(cp.x - 4, cp.y - 42, 8, 42);
    ctx.fillStyle = "#8f5f3b";
    ctx.fillRect(cp.x - 14, cp.y - 44, 28, 8);
    if (cp.activated) {
      const flick = Math.sin(worldTime * 11) * 3;
      const g = ctx.createRadialGradient(cp.x, cp.y - 54, 4, cp.x, cp.y - 54, 46);
      g.addColorStop(0, "rgba(255, 240, 175, 0.9)");
      g.addColorStop(0.5, "rgba(245, 158, 11, 0.35)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y - 54, 46, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(cp.x - 9, cp.y - 44);
      ctx.quadraticCurveTo(cp.x, cp.y - 74 + flick, cp.x + 9, cp.y - 44);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff8c4";
      ctx.beginPath();
      ctx.arc(cp.x, cp.y - 50, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawShard(sh) {
    const y = sh.y + Math.sin(sh.bob) * 6;
    const g = ctx.createRadialGradient(sh.x, y, 2, sh.x, y, 28);
    g.addColorStop(0, "rgba(255, 232, 155, 0.9)");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sh.x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffe18c";
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sh.x, y - 13);
    ctx.lineTo(sh.x + 10, y);
    ctx.lineTo(sh.x, y + 13);
    ctx.lineTo(sh.x - 10, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  function drawGoal(goal, theme) {
    const locked = goal.requiresBoss && !bossDefeated;
    const x = goal.x;
    const y = goal.y;

    // Ornate Rajput archway / beacon pedestal
    ctx.fillStyle = locked ? "#3b2429" : "#6b3f2b";
    ctx.fillRect(x - 36, y - 78, 72, 138);
    ctx.strokeStyle = locked ? "rgba(200,120,120,0.35)" : theme.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 36, y - 78, 72, 138);

    // Archway glow
    const g = ctx.createRadialGradient(x, y - 10, 6, x, y - 10, locked ? 42 : 76);
    g.addColorStop(0, locked ? "rgba(180,50,62,0.45)" : "rgba(255,240,175,0.95)");
    g.addColorStop(0.55, locked ? "rgba(120,30,40,0.18)" : "rgba(245,158,11,0.38)");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 10, locked ? 42 : 76, 0, Math.PI * 2);
    ctx.fill();

    // Flame icon inside beacon
    if (!locked) {
      const f = Math.sin(worldTime * 8) * 5;
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(x - 16, y + 18);
      ctx.quadraticCurveTo(x, y - 34 + f, x + 16, y + 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff8c4";
      ctx.beginPath();
      ctx.arc(x, y + 6, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawEnemy(e) {
    ctx.save();
    ctx.translate(e.x, e.y);

    // Subtle ground contact shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 1, e.type === "cannon" ? 22 : 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    if (e.type === "cannon") {
      // Stacked iron cannonballs behind carriage
      const stackX = -e.dir * 22;
      ctx.fillStyle = "#1d1924";
      ctx.beginPath();
      ctx.arc(stackX, -4, 4, 0, Math.PI * 2);
      ctx.arc(stackX - e.dir * 7, -4, 4, 0, Math.PI * 2);
      ctx.arc(stackX - e.dir * 3.5, -10, 4, 0, Math.PI * 2);
      ctx.fill();

      // Reinforced wooden carriage frame
      ctx.fillStyle = "#523226";
      ctx.fillRect(-19, -15, 38, 12);
      ctx.fillStyle = "#704533";
      ctx.fillRect(-17, -14, 34, 4);
      ctx.strokeStyle = "#2b1914";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-19, -15, 38, 12);

      // Barrel with cast-bronze reinforcing bands & flared muzzle
      const recoil = e.flash > 0 ? -e.dir * 4 : 0;
      ctx.save();
      ctx.translate(recoil, -20);
      ctx.rotate(e.dir === 1 ? -0.35 : Math.PI + 0.35);
      ctx.fillStyle = e.flash > 0 ? "#ffffff" : "#2f2938";
      ctx.beginPath();
      ctx.moveTo(-10, -8.5);
      ctx.lineTo(22, -6.5);
      ctx.lineTo(24, 6.5);
      ctx.lineTo(-10, 8.5);
      ctx.closePath();
      ctx.fill();
      // Breech knob
      ctx.beginPath();
      ctx.arc(-12, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      // Brass bands & flared muzzle
      ctx.fillStyle = "#e09f3e";
      ctx.fillRect(-4, -8.8, 3.5, 17.6);
      ctx.fillRect(8, -7.8, 3.5, 15.6);
      ctx.fillStyle = "#f5b942";
      ctx.fillRect(19, -8.8, 5, 17.6);
      ctx.restore();

      // Spoked wooden wheel with iron rim
      ctx.fillStyle = "#3a221a";
      ctx.beginPath();
      ctx.arc(0, -8, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d99259";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.strokeStyle = "#9c623d";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * -7, -8 + Math.sin(a) * -7);
        ctx.lineTo(Math.cos(a) * 7, -8 + Math.sin(a) * 7);
        ctx.stroke();
      }
      ctx.fillStyle = "#f5b942";
      ctx.beginPath();
      ctx.arc(0, -8, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Fuse glow / muzzle telegraph
      if (e.telegraph > 0) {
        ctx.fillStyle = `rgba(255, 140, 50, ${0.4 + e.telegraph * 0.6})`;
        ctx.beginPath();
        ctx.arc(e.dir * 22, -26, 5 + e.telegraph * 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff6cc";
        ctx.beginPath();
        ctx.arc(e.dir * 22, -26, 2.5 + e.telegraph * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    const walk = Math.sin(worldTime * 8 + e.x * 0.05) * (e.type === "sipahi" ? 3.5 : 0);
    const bob = e.type === "sipahi" ? Math.abs(Math.sin(worldTime * 8 + e.x * 0.05)) * 1.6 : Math.sin(worldTime * 3 + e.x) * 1.1;

    ctx.save();
    ctx.scale(e.dir, 1);
    ctx.translate(0, -bob);

    // Back leg / boot
    ctx.strokeStyle = "#221518";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-3, -15);
    ctx.lineTo(-4 - walk, -1);
    ctx.stroke();

    // Front leg / boot
    ctx.strokeStyle = "#2f1d22";
    ctx.beginPath();
    ctx.moveTo(4, -15);
    ctx.lineTo(5 + walk, -1);
    ctx.stroke();

    if (e.type === "sipahi") {
      // Flowing turban tail behind head
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-7, -40);
      ctx.quadraticCurveTo(-15, -34 + Math.sin(worldTime * 5) * 2, -16, -24);
      ctx.stroke();

      // Pleated Rajput dhoti skirt
      ctx.fillStyle = "#ebe0cf";
      ctx.beginPath();
      ctx.moveTo(-10, -19);
      ctx.lineTo(10, -19);
      ctx.lineTo(12, -10);
      ctx.lineTo(-12, -10);
      ctx.closePath();
      ctx.fill();

      // Layered crimson-iron cuirass
      ctx.fillStyle = e.flash > 0 ? "#ffffff" : "#962426";
      ctx.beginPath();
      ctx.moveTo(-11, -34);
      ctx.lineTo(11, -34);
      ctx.lineTo(10, -18);
      ctx.lineTo(-10, -18);
      ctx.closePath();
      ctx.fill();
      // Gold waist sash & shoulder trim
      ctx.fillStyle = "#f5b942";
      ctx.fillRect(-10.5, -21, 21, 3.5);
      ctx.strokeStyle = "#f5b942";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-9, -34);
      ctx.lineTo(9, -22);
      ctx.stroke();

      // Head + Rajput moustache
      ctx.fillStyle = "#e3b48c";
      ctx.beginPath();
      ctx.arc(0, -39, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1c1215";
      ctx.fillRect(2.5, -41, 2.2, 1.8);
      ctx.strokeStyle = "#1c1215";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-1, -36);
      ctx.quadraticCurveTo(3.5, -38.5, 7.5, -35);
      ctx.stroke();

      // Ornate saffron pagri turban + gold kalgi brooch
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.ellipse(0, -45, 10.5, 6.2, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      pArc(ctx, -8, -44, 0, -49, 8, -44);
      ctx.stroke();
      ctx.fillStyle = "#f5b942";
      ctx.fillRect(1, -52, 3, 5);

      // Curved talwar blade (pulls back during lunge telegraph)
      ctx.save();
      ctx.translate(4, -26);
      ctx.rotate(e.telegraph > 0.1 ? -0.42 : 0.05);
      ctx.strokeStyle = e.telegraph > 0.1 ? "#ff9248" : "#e5e7eb";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-2, 2);
      ctx.quadraticCurveTo(16, -2, 26, -7);
      ctx.stroke();
      ctx.fillStyle = "#f5b942";
      ctx.fillRect(-3, -2, 4, 6);
      ctx.restore();

      // Painted round dhal shield with brass bosses
      ctx.fillStyle = "#4d2320";
      ctx.beginPath();
      ctx.arc(-8, -25, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f5b942";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = "#f5b942";
      ctx.beginPath();
      ctx.arc(-8, -25, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Quiver of feathered fire-arrows on back
      ctx.save();
      ctx.translate(-8, -32);
      ctx.rotate(-0.35);
      ctx.fillStyle = "#5b3222";
      ctx.fillRect(-3, -8, 6, 18);
      ctx.fillStyle = "#f97316";
      ctx.fillRect(-2.5, -11, 2, 4);
      ctx.fillRect(0.5, -10.5, 2, 4);
      ctx.restore();

      // Indigo-maroon armored vest
      ctx.fillStyle = e.flash > 0 ? "#ffffff" : "#342f52";
      ctx.beginPath();
      ctx.moveTo(-10, -34);
      ctx.lineTo(10, -34);
      ctx.lineTo(9, -15);
      ctx.lineTo(-9, -15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#b8323e";
      ctx.fillRect(-9.5, -20, 19, 4);
      ctx.strokeStyle = "#f5b942";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-9, -33, 18, 13);

      // Head + short beard
      ctx.fillStyle = "#dfb28c";
      ctx.beginPath();
      ctx.arc(0, -39, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1d1624";
      ctx.beginPath();
      ctx.arc(1, -37, 6.2, 0.25, Math.PI * 0.9);
      ctx.fill();
      ctx.fillRect(2.5, -41, 2.2, 1.8);

      // Wrapped crimson turban with fluttering tail
      ctx.strokeStyle = "#881f2c";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-8, -42);
      ctx.quadraticCurveTo(-15, -38, -16, -30);
      ctx.stroke();
      ctx.fillStyle = "#a82a3b";
      ctx.beginPath();
      ctx.ellipse(0, -45, 9.8, 5.8, -0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f5b942";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      pArc(ctx, -7, -44, 0, -48, 7, -44);
      ctx.stroke();

      // Recurved brass-tipped bow + taut string + burning arrow
      ctx.strokeStyle = "#d99259";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(7, -25, 13, -1.12, 1.12);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,245,220,0.65)";
      ctx.lineWidth = 1;
      const pull = e.telegraph > 0 ? 5 * e.telegraph : 0;
      ctx.beginPath();
      ctx.moveTo(12, -36);
      ctx.lineTo(10 - pull, -25);
      ctx.lineTo(12, -14);
      ctx.stroke();
      if (e.telegraph > 0) {
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(10 - pull, -25);
        ctx.lineTo(22, -25);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 165, 60, ${0.45 + e.telegraph * 0.55})`;
        ctx.beginPath();
        ctx.arc(22, -25, 3.5 + e.telegraph * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Subtle HP pips when damaged
    if (e.maxHp && e.hp < e.maxHp) {
      const pipW = 6;
      const gap = 3;
      const totalW = e.maxHp * pipW + (e.maxHp - 1) * gap;
      for (let i = 0; i < e.maxHp; i++) {
        ctx.fillStyle = i < e.hp ? "#f97316" : "rgba(255,255,255,0.22)";
        ctx.fillRect(-totalW / 2 + i * (pipW + gap), -58, pipW, 3);
      }
    }

    ctx.restore();
  }

  function pArc(c, x1, y1, cx, cy, x2, y2) {
    c.moveTo(x1, y1);
    c.quadraticCurveTo(cx, cy, x2, y2);
  }

  function drawBoss(b) {
    ctx.save();
    ctx.translate(b.x, b.y);

    // Ground shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 28, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Enraged aura in Phase 2
    if (b.phase === 2) {
      const g = ctx.createRadialGradient(0, -34, 8, 0, -34, 68);
      g.addColorStop(0, "rgba(239, 68, 68, 0.45)");
      g.addColorStop(0.55, "rgba(245, 158, 11, 0.2)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -34, 68, 0, Math.PI * 2);
      ctx.fill();
    }

    // Telegraph ring
    if (b.state.startsWith("telegraph")) {
      ctx.strokeStyle = "rgba(255, 110, 80, 0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -36, 48 + Math.sin(worldTime * 30) * 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.scale(b.dir, 1);

    // Dynamic billowing royal cape
    const capeWave = Math.sin(worldTime * (b.phase === 2 ? 12 : 6)) * 6;
    ctx.fillStyle = b.phase === 2 ? "#8b1a20" : "#5e1824";
    ctx.beginPath();
    ctx.moveTo(-10, -52);
    ctx.quadraticCurveTo(-30, -34 + capeWave * 0.4, -42, -6 + capeWave * 0.2);
    ctx.lineTo(-10, -10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-42, -6 + capeWave * 0.2);
    ctx.lineTo(-10, -10);
    ctx.stroke();

    // Heavy armored greaves
    const stride = b.state === "dash" ? 8 : Math.sin(worldTime * 5) * 2;
    ctx.fillStyle = "#1f1726";
    ctx.fillRect(-13 - stride * 0.4, -16, 10, 16);
    ctx.fillRect(4 + stride * 0.4, -16, 10, 16);
    ctx.fillStyle = "#f5b942";
    ctx.fillRect(-13 - stride * 0.4, -6, 10, 2.5);
    ctx.fillRect(4 + stride * 0.4, -6, 10, 2.5);

    // Studded armored skirt / pteruges
    ctx.fillStyle = "#4d1f28";
    ctx.fillRect(-19, -22, 38, 9);
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-19, -22, 38, 9);

    // Heavy dark iron & gold-trimmed cuirass
    ctx.fillStyle = b.flash > 0 ? "#ffffff" : "#2f2438";
    ctx.beginPath();
    ctx.moveTo(-19, -52);
    ctx.lineTo(19, -52);
    ctx.lineTo(16, -21);
    ctx.lineTo(-16, -21);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Chest sun-crest medallion
    ctx.fillStyle = b.phase === 2 ? "#fb923c" : "#f5b942";
    ctx.beginPath();
    ctx.arc(2, -37, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Spiked shoulder pauldrons
    ctx.fillStyle = "#3f304a";
    ctx.beginPath();
    ctx.arc(-18, -46, 9, Math.PI * 0.7, Math.PI * 1.9);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(18, -46, 9, Math.PI * 1.1, Math.PI * 0.3);
    ctx.fill();
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Head, stern beard, moustache & blazing eyes
    ctx.fillStyle = "#dda980";
    ctx.beginPath();
    ctx.arc(0, -59, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1b1218";
    ctx.beginPath();
    ctx.arc(1, -56, 9.5, 0.15, Math.PI * 0.92);
    ctx.fill();
    ctx.strokeStyle = "#181014";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-4, -56);
    ctx.quadraticCurveTo(2, -60, 10, -55);
    ctx.stroke();
    ctx.fillStyle = b.phase === 2 ? "#ff6b6b" : "#fde047";
    ctx.fillRect(2, -62, 4, 2.5);

    // Grand Royal Crimson Pagri + Sarpech Crown + Feather Plume
    ctx.fillStyle = "#b42434";
    ctx.beginPath();
    ctx.ellipse(0, -68, 15, 9.5, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    pArc(ctx, -13, -67, 0, -73, 13, -67);
    ctx.stroke();
    // Gold sarpech jewel
    ctx.fillStyle = "#f5b942";
    ctx.fillRect(1, -80, 9, 9);
    // Feather plume
    ctx.fillStyle = b.phase === 2 ? "#fde047" : "#fff3d6";
    ctx.beginPath();
    ctx.moveTo(4, -78);
    ctx.quadraticCurveTo(-12, -92, -16, -74);
    ctx.quadraticCurveTo(-4, -74, 4, -78);
    ctx.fill();

    // Great Talwar Blade with ornate gold basket hilt
    ctx.save();
    ctx.translate(10, -32);
    const bladeAng = b.state === "dash" ? -0.1 : b.state.startsWith("telegraph") ? -0.7 : -0.25;
    ctx.rotate(bladeAng);
    if (b.state === "dash" || b.phase === 2) {
      ctx.shadowColor = "#f97316";
      ctx.shadowBlur = 14;
    }
    ctx.strokeStyle = b.state === "dash" ? "#ffbe6b" : "#f3f4f6";
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(26, -12, 46, 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#f5b942";
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
    ctx.restore();
  }

  function drawShockwave(sw) {
    const g = ctx.createLinearGradient(sw.x, sw.y - sw.h, sw.x, sw.y);
    g.addColorStop(0, "rgba(255, 225, 140, 0.95)");
    g.addColorStop(0.5, "rgba(239, 68, 68, 0.9)");
    g.addColorStop(1, "rgba(127, 29, 29, 0.9)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sw.x - sw.w / 2, sw.y);
    ctx.lineTo(sw.x, sw.y - sw.h);
    ctx.lineTo(sw.x + sw.w / 2, sw.y);
    ctx.closePath();
    ctx.fill();
  }

  function drawProjectile(pr) {
    if (pr.kind === "cannonball") {
      ctx.fillStyle = "#1f1b24";
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2;
      ctx.stroke();
      return;
    }

    const ang = Math.atan2(pr.vy, pr.vx);
    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.rotate(ang);
    ctx.strokeStyle = "#fde68a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(10, 0);
    ctx.stroke();
    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(6, -5);
    ctx.lineTo(6, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPlayer() {
    if (player.invuln > 0 && Math.floor(worldTime * 16) % 2 === 0) return;

    // Flowing dual-ribbon saffron dupatta scarf with gold trim
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#f06d2f";
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let i = 0; i < player.scarf.length; i++) {
      const s = player.scarf[i];
      if (i === 0) ctx.moveTo(s.x, s.y);
      else ctx.lineTo(s.x, s.y);
    }
    ctx.stroke();

    // Gold border ribbon running along dupatta edge
    ctx.strokeStyle = "#fde08d";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < player.scarf.length; i++) {
      const s = player.scarf[i];
      if (i === 0) ctx.moveTo(s.x, s.y - 2);
      else ctx.lineTo(s.x, s.y - 2);
    }
    ctx.stroke();

    ctx.save();
    const cx = player.x + player.w / 2;
    const cy = player.y + player.h / 2;
    ctx.translate(cx, cy);

    // Subtle ground contact shadow when grounded
    if (player.grounded) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.beginPath();
      ctx.ellipse(0, 21, 13, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dash ember after-glow
    if (player.dashTimer > 0) {
      const dg = ctx.createRadialGradient(0, 0, 4, 0, 0, 30);
      dg.addColorStop(0, "rgba(255, 225, 130, 0.6)");
      dg.addColorStop(0.55, "rgba(249, 115, 22, 0.35)");
      dg.addColorStop(1, "transparent");
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dynamic lean based on speed / dash
    const tilt = player.dashTimer > 0 ? player.dir * 0.28 : clamp(player.vx / 1400, -0.14, 0.14);
    ctx.rotate(tilt);

    // Running leg swing
    const isMoving = player.grounded && Math.abs(player.vx) > 20;
    const legSwing = isMoving ? Math.sin(player.runCycle) * 7.5 : player.grounded ? 0 : player.vy < 0 ? 4 : -3;

    // Back leg + boot + gold anklet
    ctx.strokeStyle = "#2b1622";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-3.5, 6);
    ctx.lineTo(-4.5 - legSwing, 20);
    ctx.stroke();
    ctx.fillStyle = "#f5b942";
    ctx.fillRect(-6.5 - legSwing, 16, 4.5, 2);

    // Front leg + boot + gold anklet
    ctx.strokeStyle = "#3a1e2e";
    ctx.beginPath();
    ctx.moveTo(3.5, 6);
    ctx.lineTo(4.5 + legSwing, 20);
    ctx.stroke();
    ctx.fillStyle = "#f5b942";
    ctx.fillRect(2.5 + legSwing, 16, 4.5, 2);

    // Flared Rajput angrakha hem
    ctx.fillStyle = "#912330";
    ctx.beginPath();
    ctx.moveTo(-9, 3);
    ctx.lineTo(9, 3);
    ctx.lineTo(12, 11);
    ctx.lineTo(-12, 11);
    ctx.closePath();
    ctx.fill();

    // Crimson & gold acrobat tunic
    ctx.fillStyle = "#c03242";
    ctx.beginPath();
    ctx.moveTo(-8.5, -10);
    ctx.lineTo(8.5, -10);
    ctx.lineTo(9, 5);
    ctx.lineTo(-9, 5);
    ctx.closePath();
    ctx.fill();

    // Gold sash & diagonal baldric
    ctx.fillStyle = "#f5b942";
    ctx.fillRect(-9.2, 2.5, 18.4, 3.2);
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6 * player.dir, -9.5);
    ctx.lineTo(6 * player.dir, 2.5);
    ctx.stroke();

    // Head + braided hair bun + gold pin / maang tikka + bindi
    ctx.fillStyle = "#f0c8a0";
    ctx.beginPath();
    ctx.arc(0, -16.5, 7.6, 0, Math.PI * 2);
    ctx.fill();
    // Hair bun behind head
    ctx.fillStyle = "#1b1117";
    ctx.beginPath();
    ctx.arc(-player.dir * 7.5, -17.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
    // Hair crown
    ctx.beginPath();
    ctx.arc(0, -18, 7.8, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();
    // Gold hair pin
    ctx.strokeStyle = "#f5b942";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-player.dir * 10, -21);
    ctx.lineTo(-player.dir * 4, -15);
    ctx.stroke();
    // Bindi dot
    ctx.fillStyle = "#b8323e";
    ctx.beginPath();
    ctx.arc(player.dir * 3.5, -19.5, 1.1, 0, Math.PI * 2);
    ctx.fill();
    // Expressive glowing eye
    ctx.fillStyle = "#1b1117";
    ctx.fillRect(player.dir * 2.8 - 1, -17.5, 2.4, 2.2);
    ctx.fillStyle = "#fff8d6";
    ctx.fillRect(player.dir * 3.4 - 0.5, -17.5, 1.2, 1.2);

    // Held Agni Kataar dagger at ready (glows bright when dash is charged)
    ctx.save();
    ctx.translate(player.dir * 8, -2);
    ctx.rotate(player.dir === 1 ? 0.12 : Math.PI - 0.12);
    if (player.canDash && player.dashCooldown <= 0) {
      ctx.shadowColor = "#f59e0b";
      ctx.shadowBlur = 8;
    }
    ctx.fillStyle = "#f3f4f6";
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f5b942";
    ctx.fillRect(-2, -3.5, 2.5, 7);
    ctx.restore();

    ctx.restore();

    // Layered Kataar fire-crescent slash visual
    if (player.slashTimer > 0) {
      const box = getSlashBox();
      const scx = box.x + box.w / 2;
      const scy = box.y + box.h / 2;
      ctx.save();
      ctx.translate(scx, scy);
      ctx.shadowColor = "#f97316";
      ctx.shadowBlur = 18;
      // Outer fiery arc
      ctx.strokeStyle = "rgba(249, 115, 22, 0.85)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      if (player.slashDir.y > 0.5) {
        ctx.arc(0, -12, 27, 0.15, Math.PI - 0.15);
      } else if (player.slashDir.x >= 0) {
        ctx.arc(-14, 0, 29, -1.2, 1.2);
      } else {
        ctx.arc(14, 0, 29, Math.PI - 1.2, Math.PI + 1.2);
      }
      ctx.stroke();
      // White-gold inner blade arc
      ctx.strokeStyle = "#fff8c7";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      if (player.slashDir.y > 0.5) {
        ctx.arc(0, -12, 26, 0.22, Math.PI - 0.22);
      } else if (player.slashDir.x >= 0) {
        ctx.arc(-14, 0, 28, -1.1, 1.1);
      } else {
        ctx.arc(14, 0, 28, Math.PI - 1.1, Math.PI + 1.1);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawAmbient(theme) {
    if (theme.ambientType === "rain") {
      ctx.strokeStyle = "rgba(190, 230, 255, 0.35)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (const a of ambient) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x - 4, a.y + a.size);
      }
      ctx.stroke();
    } else if (theme.ambientType === "petal") {
      ctx.fillStyle = "rgba(255, 195, 110, 0.55)";
      for (const a of ambient) {
        ctx.beginPath();
        ctx.ellipse(a.x, a.y, a.size, a.size * 0.55, a.phase + worldTime, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = "rgba(255, 185, 75, 0.5)";
      for (const a of ambient) {
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // =========================================================================
  // MAIN LOOP
  // =========================================================================
  let lastTime = performance.now();
  function loop(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // =========================================================================
  // INPUT HANDLERS
  // =========================================================================
  window.addEventListener("keydown", (e) => {
    const code = e.code;

    if (mode === "story") {
      if (code === "Space" || code === "Enter" || code === "ArrowRight") {
        e.preventDefault();
        advanceStory();
        return;
      }
      if (code === "ArrowLeft" || code === "Backspace") {
        e.preventDefault();
        prevStory();
        return;
      }
      return;
    }

    if (code === "Escape" || code === "KeyP") {
      if (mode === "playing" || mode === "paused") {
        togglePause();
      }
      return;
    }

    if (code === "KeyM") {
      const m = AgniAudio.toggleMute();
      if (m) stopNarration();
      btnMute.textContent = m ? "🔇" : "🔊";
      return;
    }

    if (mode !== "playing") return;

    if (code === "ArrowLeft" || code === "KeyA") keys.left = true;
    if (code === "ArrowRight" || code === "KeyD") keys.right = true;
    if (code === "ArrowUp" || code === "KeyW") keys.up = true;
    if (code === "ArrowDown" || code === "KeyS") keys.down = true;

    if (code === "Space" || code === "ArrowUp" || code === "KeyW") {
      e.preventDefault();
      if (!keys.jumpHeld) jumpJustPressed = true;
      keys.jumpHeld = true;
    }
    if (code === "ShiftLeft" || code === "ShiftRight" || code === "KeyX" || code === "KeyK") {
      dashJustPressed = true;
    }
    if (code === "KeyJ" || code === "KeyZ" || code === "KeyF") {
      slashJustPressed = true;
    }
    if (code === "KeyR") {
      loadChapter(chapterIdx, false);
      startPlaying();
    }
  });

  window.addEventListener("keyup", (e) => {
    const code = e.code;
    if (code === "ArrowLeft" || code === "KeyA") keys.left = false;
    if (code === "ArrowRight" || code === "KeyD") keys.right = false;
    if (code === "ArrowUp" || code === "KeyW") keys.up = false;
    if (code === "ArrowDown" || code === "KeyS") keys.down = false;
    if (code === "Space" || code === "ArrowUp" || code === "KeyW") keys.jumpHeld = false;
  });

  canvas.addEventListener("mousedown", (e) => {
    if (mode === "playing" && e.button === 0) {
      slashJustPressed = true;
    }
  });

  // Touch bindings
  function bindHold(id, prop, onDown) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("touchstart", (e) => {
      e.preventDefault();
      if (prop) keys[prop] = true;
      if (onDown) onDown();
    }, { passive: false });
    el.addEventListener("touchend", (e) => {
      e.preventDefault();
      if (prop) keys[prop] = false;
    }, { passive: false });
    el.addEventListener("touchcancel", () => {
      if (prop) keys[prop] = false;
    });
  }
  bindHold("touch-l", "left");
  bindHold("touch-r", "right");
  bindHold("touch-jump", "jumpHeld", () => { jumpJustPressed = true; });
  bindHold("touch-dash", null, () => { dashJustPressed = true; });
  bindHold("touch-slash", null, () => { slashJustPressed = true; });

  // Button bindings
  btnPlay.addEventListener("click", () => {
    AgniAudio.startDrone();
    loadChapter(0, true);
    showStoryIntro(true);
  });
  btnLevels.addEventListener("click", showLevelSelect);
  btnLevelsBack.addEventListener("click", showTitle);
  if (btnStoryBack) btnStoryBack.addEventListener("click", prevStory);
  btnStoryGo.addEventListener("click", advanceStory);
  if (btnStorySkip) btnStorySkip.addEventListener("click", startPlaying);
  if (btnLangEn) btnLangEn.addEventListener("click", () => setStoryLang("en"));
  if (btnLangHi) btnLangHi.addEventListener("click", () => setStoryLang("hi"));
  if (btnNarrateToggle) {
    btnNarrateToggle.addEventListener("click", () => {
      narrateEnabled = !narrateEnabled;
      saveData.narrateEnabled = narrateEnabled;
      persistSave();
      updateStoryControlsUI();
      if (narrateEnabled && lastSpoken) {
        speakStory(lastSpoken.text, lastSpoken.lang, lastSpoken.portrait);
      } else {
        stopNarration();
      }
    });
  }
  if (btnNarrateReplay) {
    btnNarrateReplay.addEventListener("click", () => {
      if (lastSpoken) speakStory(lastSpoken.text, lastSpoken.lang, lastSpoken.portrait);
    });
  }
  btnNextLevel.addEventListener("click", () => {
    loadChapter(chapterIdx + 1, false);
    showStoryIntro(false);
  });
  btnRetryLevel.addEventListener("click", () => {
    loadChapter(chapterIdx, false);
    showStoryIntro(false);
  });
  btnMute.addEventListener("click", () => {
    const m = AgniAudio.toggleMute();
    if (m) stopNarration();
    btnMute.textContent = m ? "🔇" : "🔊";
  });
  btnRestart.addEventListener("click", () => {
    loadChapter(chapterIdx, false);
    startPlaying();
  });
  btnPause.addEventListener("click", togglePause);
  btnResume.addEventListener("click", togglePause);
  btnPauseRestart.addEventListener("click", () => {
    loadChapter(chapterIdx, false);
    startPlaying();
  });
  btnPauseLevels.addEventListener("click", showLevelSelect);
  btnPauseTitle.addEventListener("click", showTitle);
  btnVicReplay.addEventListener("click", () => {
    loadChapter(0, true);
    showStoryIntro(true);
  });
  btnVicTitle.addEventListener("click", showTitle);

  // Boot
  resize();
  loadChapter(0, true);
  requestAnimationFrame(loop);
})();
