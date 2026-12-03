let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Synthesizes a shimmering metallic sleigh-bell shake */
function triggerBellShake(ctx: AudioContext, startTime: number, volume = 0.045) {
  const bellFreqs = [2637, 3136, 3951, 4698];
  bellFreqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq + idx * 37, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume / (idx + 1), startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + 0.24);
  });
}

/** Plays a festive "Jingle Bells" sleigh-bell chime motif */
export function playSleighBells(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Classic "Jin-gle bells, jin-gle bells" cadence in C major (E5, E5, E5, E5, E5, E5, E5, G5, C5, D5, E5)
  const melody: Array<{ freq: number; offset: number; dur: number }> = [
    { freq: 659.25, offset: 0.0, dur: 0.14 },
    { freq: 659.25, offset: 0.16, dur: 0.14 },
    { freq: 659.25, offset: 0.32, dur: 0.28 },
    { freq: 659.25, offset: 0.64, dur: 0.14 },
    { freq: 659.25, offset: 0.80, dur: 0.14 },
    { freq: 659.25, offset: 0.96, dur: 0.28 },
    { freq: 659.25, offset: 1.28, dur: 0.14 },
    { freq: 783.99, offset: 1.44, dur: 0.14 },
    { freq: 523.25, offset: 1.60, dur: 0.18 },
    { freq: 587.33, offset: 1.80, dur: 0.12 },
    { freq: 659.25, offset: 1.94, dur: 0.38 }
  ];

  const base = ctx.currentTime + 0.02;

  melody.forEach((note) => {
    const t = base + note.offset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(note.freq, t);

    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + note.dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + note.dur + 0.02);

    // Subtle sleigh bell jingle layered on beats
    triggerBellShake(ctx, t, 0.035);
  });
}

/** Plays Santa's cheerful "Ho! Ho! Ho!" with sleigh-bell sparkle */
export function playSantaHoHoHo(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();

  if (ctx) {
    const base = ctx.currentTime + 0.02;
    // 3 warm jolly bass-baritone "Ho!" bursts + sleigh-bell shakes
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
      gain.gain.linearRampToValueAtTime(0.085, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.21);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.23);

      triggerBellShake(ctx, t, 0.05);
    });
  }

  // Layer natural jolly spoken "Ho ho ho! Merry Secret Santa!" if SpeechSynthesis is supported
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
  osc.start(now);
  osc.stop(now + 0.15);

  triggerBellShake(ctx, now + 0.04, 0.05);
}

export function playCardFlip(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(580, now + 0.08);

  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);

  triggerBellShake(ctx, now, 0.025);
}

export function playJaFanfare(muted: boolean) {
  if (muted) return;
  playSantaHoHoHo(false);
  window.setTimeout(() => {
    playSleighBells(false);
  }, 850);
}

export function playNeinThud(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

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
  osc.start(now);
  osc.stop(now + 0.22);
}
