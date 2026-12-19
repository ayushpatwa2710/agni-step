// Procedural Indian-inspired Web Audio Synthesizer
// Zero external files — uses oscillators, filtered noise, and harmonic drones.

const AgniAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let droneGain = null;
  let droneStarted = false;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.45;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function startDrone() {
    const c = ensureContext();
    if (!c || droneStarted) return;
    droneStarted = true;

    droneGain = c.createGain();
    droneGain.gain.value = 0.055;
    droneGain.connect(masterGain);

    // Subtle tanpura fifth drone (D3, A3, D4) with gentle lowpass warmth
    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 1.4;
    filter.connect(droneGain);

    const freqs = [146.83, 220.0, 293.66];
    freqs.forEach((f, i) => {
      const osc = c.createOscillator();
      osc.type = i === 0 ? "sawtooth" : "triangle";
      osc.frequency.value = f;
      const g = c.createGain();
      g.gain.value = i === 0 ? 0.35 : i === 1 ? 0.28 : 0.16;

      // Gentle breathing LFO
      const lfo = c.createOscillator();
      const lfoG = c.createGain();
      lfo.frequency.value = 0.11 + i * 0.07;
      lfoG.gain.value = 0.08;
      lfo.connect(lfoG);
      lfoG.connect(g.gain);

      osc.connect(g);
      g.connect(filter);
      osc.start();
      lfo.start();
    });
  }

  function setMuted(m) {
    muted = m;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : 0.45, ctx.currentTime, 0.04);
    }
  }

  function isMuted() {
    return muted;
  }

  function toggleMute() {
    setMuted(!muted);
    return muted;
  }

  function setDroneDuck(ducked) {
    if (droneGain && ctx) {
      droneGain.gain.setTargetAtTime(ducked ? 0.018 : 0.055, ctx.currentTime, 0.14);
    }
  }

  function noiseBuffer(duration = 0.25) {
    const c = ensureContext();
    const sampleRate = c.sampleRate;
    const len = Math.max(1, Math.floor(sampleRate * duration));
    const buf = c.createBuffer(1, len, sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function tone(freq, endFreq, dur, type = "sine", vol = 0.22, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function noiseBurst(dur, filterFreq, q = 1.2, vol = 0.18, filterType = "bandpass") {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = noiseBuffer(dur);
    const f = c.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(filterFreq, t);
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(masterGain);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  function playJump() {
    // Soft tabla "dha" upward pitch tap
    tone(155, 290, 0.11, "triangle", 0.22);
    noiseBurst(0.05, 900, 1.5, 0.07);
  }

  function playDoubleJump() {
    tone(260, 480, 0.13, "triangle", 0.19);
    tone(520, 660, 0.09, "sine", 0.1, 0.02);
  }

  function playWallJump() {
    tone(190, 360, 0.1, "triangle", 0.2);
    noiseBurst(0.06, 1300, 2.0, 0.08);
  }

  function playBounce() {
    // Deep resonant dhol / tabla pad
    tone(110, 240, 0.26, "sine", 0.36);
    tone(220, 160, 0.18, "triangle", 0.2);
    noiseBurst(0.08, 520, 1.2, 0.12);
  }

  function playDash() {
    tone(420, 140, 0.18, "sawtooth", 0.12);
    noiseBurst(0.18, 1200, 0.8, 0.24, "bandpass");
  }

  function playSlash() {
    tone(780, 220, 0.09, "sawtooth", 0.13);
    noiseBurst(0.11, 2400, 1.6, 0.18, "highpass");
  }

  function playParry() {
    // Crisp steel ring
    tone(1180, 980, 0.18, "triangle", 0.22);
    tone(2240, 1980, 0.22, "sine", 0.14);
  }

  function playEnemyDown() {
    tone(210, 90, 0.18, "sawtooth", 0.18);
    tone(587.33, 880, 0.2, "sine", 0.16, 0.04);
  }

  function playHit() {
    tone(140, 52, 0.24, "sawtooth", 0.3);
    noiseBurst(0.14, 480, 0.9, 0.24, "lowpass");
  }

  function playDeath() {
    tone(220, 62, 0.42, "sawtooth", 0.26);
    tone(165, 48, 0.45, "triangle", 0.22, 0.05);
    noiseBurst(0.28, 360, 0.8, 0.22, "lowpass");
  }

  function playLantern() {
    tone(880, 1174, 0.16, "sine", 0.18);
    tone(1320, 1760, 0.14, "sine", 0.1, 0.04);
  }

  function playBell() {
    // Sacred brass temple bell overtones
    tone(587.33, 585, 0.55, "sine", 0.22);
    tone(1174.66, 1168, 0.42, "sine", 0.12);
    tone(1760, 1752, 0.28, "sine", 0.07);
  }

  function playShard() {
    // Rising pentatonic raga chime (D-F#-A-D)
    tone(587.33, 587.33, 0.28, "sine", 0.18, 0.0);
    tone(739.99, 739.99, 0.28, "sine", 0.16, 0.07);
    tone(880.0, 880.0, 0.35, "sine", 0.16, 0.14);
    tone(1174.66, 1174.66, 0.5, "sine", 0.18, 0.21);
  }

  function playArrow() {
    tone(660, 280, 0.1, "triangle", 0.09);
    noiseBurst(0.08, 1900, 2.0, 0.08);
  }

  function playCannon() {
    tone(115, 38, 0.32, "sine", 0.3);
    noiseBurst(0.26, 280, 0.7, 0.26, "lowpass");
  }

  function playBossSlam() {
    tone(95, 32, 0.42, "sawtooth", 0.32);
    tone(190, 64, 0.32, "triangle", 0.24);
    noiseBurst(0.32, 320, 0.9, 0.28, "lowpass");
  }

  function playGong() {
    tone(146.83, 142, 1.4, "sine", 0.32);
    tone(293.66, 286, 1.1, "triangle", 0.2);
    tone(440.0, 430, 0.9, "sine", 0.15);
    tone(739.99, 728, 0.7, "sine", 0.1);
    noiseBurst(0.55, 650, 0.6, 0.16, "bandpass");
  }

  return {
    ensureContext,
    startDrone,
    setMuted,
    isMuted,
    toggleMute,
    setDroneDuck,
    playJump,
    playDoubleJump,
    playWallJump,
    playBounce,
    playDash,
    playSlash,
    playParry,
    playEnemyDown,
    playHit,
    playDeath,
    playLantern,
    playBell,
    playShard,
    playArrow,
    playCannon,
    playBossSlam,
    playGong,
  };
})();
