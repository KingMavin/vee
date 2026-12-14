const VibeAudio = (() => {
  let ctx = null;
  let musicTimer = null;
  let musicOn = false;

  function ensureContext() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function note(freq, start, duration, type = 'sine', volume = 0.2) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  const MELODY = [
    [523.25, 0], [659.25, 0.5], [783.99, 1], [880, 1.5],
    [783.99, 2], [659.25, 2.5], [587.33, 3], [523.25, 3.5],
    [659.25, 4.25], [783.99, 4.75], [1046.5, 5.25], [880, 5.75],
    [783.99, 6.25], [659.25, 6.75], [523.25, 7.25], [587.33, 7.75],
  ];
  const MELODY_LENGTH = 9.5;

  function scheduleMelody() {
    if (!musicOn) return;
    const base = ctx.currentTime + 0.1;
    MELODY.forEach(([freq, beat]) => {
      note(freq, base + beat, 1.1, 'sine', 0.13);
      note(freq * 2, base + beat, 0.7, 'sine', 0.04);
    });
    musicTimer = setTimeout(scheduleMelody, MELODY_LENGTH * 1000);
  }

  function toggleMusic() {
    ensureContext();
    musicOn = !musicOn;
    if (musicOn) scheduleMelody();
    else clearTimeout(musicTimer);
    return musicOn;
  }

  function boing() {
    ensureContext();
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, start);
    osc.frequency.exponentialRampToValueAtTime(140, start + 0.22);
    gain.gain.setValueAtTime(0.18, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.3);
  }

  function womp() {
    ensureContext();
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, start);
    osc.frequency.exponentialRampToValueAtTime(70, start + 0.35);
    gain.gain.setValueAtTime(0.12, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.45);
  }

  function horn() {
    ensureContext();
    const start = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      note(freq, start + i * 0.09, 0.5, 'square', 0.07);
      note(freq, start + i * 0.09 + 0.45, 0.7, 'square', 0.09);
    });
  }

  function sparkle() {
    ensureContext();
    const start = ctx.currentTime;
    [1046.5, 1318.5, 1568].forEach((freq, i) => {
      note(freq, start + i * 0.06, 0.35, 'sine', 0.08);
    });
  }

  return { toggleMusic, boing, womp, horn, sparkle, ensureContext };
})();
