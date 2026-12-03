let audioCtx: AudioContext | null = null;
let loopTimerId: number | null = null;
let activeOscillators: Set<OscillatorNode> = new Set();
let isLoopActive = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

function trackOscillator(osc: OscillatorNode) {
  activeOscillators.add(osc);
  osc.onended = () => {
    activeOscillators.delete(osc);
  };
}

/** Synthesizes a shimmering metallic sleigh-bell shake */
function triggerBellShake(ctx: AudioContext, startTime: number, volume = 0.03) {
  const bellFreqs = [2637, 3136, 3951, 4698];
  bellFreqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq + idx * 37, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume / (idx + 1), startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);
    trackOscillator(osc);
    osc.start(startTime);
    osc.stop(startTime + 0.22);
  });
}

function scheduleJingleBar(ctx: AudioContext) {
  const melody: Array<{ freq: number; offset: number; dur: number }> = [
    { freq: 659.25, offset: 0.0, dur: 0.14 },
    { freq: 659.25, offset: 0.17, dur: 0.14 },
    { freq: 659.25, offset: 0.34, dur: 0.28 },
    { freq: 659.25, offset: 0.68, dur: 0.14 },
    { freq: 659.25, offset: 0.85, dur: 0.14 },
    { freq: 659.25, offset: 1.02, dur: 0.28 },
    { freq: 659.25, offset: 1.36, dur: 0.14 },
    { freq: 783.99, offset: 1.53, dur: 0.14 },
    { freq: 523.25, offset: 1.70, dur: 0.18 },
    { freq: 587.33, offset: 1.91, dur: 0.14 },
    { freq: 659.25, offset: 2.08, dur: 0.42 }
  ];

  const base = ctx.currentTime + 0.03;

  melody.forEach((note) => {
    const t = base + note.offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(note.freq, t);

    gain.gain.setValueAtTime(0.048, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + note.dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    trackOscillator(osc);
    osc.start(t);
    osc.stop(t + note.dur + 0.02);

    triggerBellShake(ctx, t, 0.022);
  });
}

/**
 * Starts the looping Jingle Bells soundtrack.
 * Returns true if AudioContext is actively running, or false if browser autoplay requires a tap first.
 */
export async function startJingleBellLoop(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Browser blocked unprompted autoplay; caller can retry on first interaction
    }
  }

  if (ctx.state !== 'running') {
    return false;
  }

  if (isLoopActive) {
    return true;
  }

  isLoopActive = true;
  scheduleJingleBar(ctx);

  loopTimerId = window.setInterval(() => {
    if (!isLoopActive) return;
    const currentCtx = getAudioContext();
    if (currentCtx && currentCtx.state === 'running') {
      scheduleJingleBar(currentCtx);
    }
  }, 3100);

  return true;
}

/** Immediately stops the Jingle Bells loop and silences all playing Santa sounds */
export function stopAllSantaAudio() {
  isLoopActive = false;

  if (loopTimerId !== null) {
    window.clearInterval(loopTimerId);
    loopTimerId = null;
  }

  activeOscillators.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Ignore already stopped oscillators
    }
  });
  activeOscillators.clear();

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech errors
    }
  }
}

/** Plays a single festive "Jingle Bells" sleigh-bell chime motif */
export function playSleighBells(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  scheduleJingleBar(ctx);
}

/** Plays Santa's cheerful "Ho! Ho! Ho!" with sleigh-bell sparkle */
export function playSantaHoHoHo(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();

  if (ctx) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const base = ctx.currentTime + 0.02;
    const bursts = [
      { offset: 0.0, startFreq: 145, endFreq: 118 },
      { offset: 0.26, startFreq: 158, endFreq: 126 },
      { offset: 0.52, startFreq: 175, endFreq: 132 }
    ];

    bursts.forEach((b) => {
      const t = base + b.offset;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(b.startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(b.endFreq, t + 0.19);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(480, t);
      filter.Q.setValueAtTime(2.5, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.21);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      trackOscillator(osc);
      osc.start(t);
      osc.stop(t + 0.23);

      triggerBellShake(ctx, t, 0.045);
    });
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance('Ho, ho, ho! Merry Secret Santa!');
      utterance.pitch = 0.65;
      utterance.rate = 0.92;
      utterance.volume = 0.85;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback already handled by Web Audio synthesizer above
    }
  }
}

export function playEnvelopeSnap(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);

  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);
  trackOscillator(osc);
  osc.start(now);
  osc.stop(now + 0.15);

  triggerBellShake(ctx, now + 0.04, 0.04);
}

export function playCardFlip(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(580, now + 0.08);

  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);
  trackOscillator(osc);
  osc.start(now);
  osc.stop(now + 0.11);

  triggerBellShake(ctx, now, 0.02);
}

export function playJaFanfare(muted: boolean) {
  if (muted) return;
  playSantaHoHoHo(false);
}

export function playNeinThud(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(170, now);
  osc.frequency.exponentialRampToValueAtTime(85, now + 0.18);

  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);
  trackOscillator(osc);
  osc.start(now);
  osc.stop(now + 0.22);
}
