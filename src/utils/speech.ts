// Web Speech Synthesis & Web Audio API sound effects (zero external assets needed)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playMicStartChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, now); // C5
  osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12); // G5
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

export function playGentleRetryTone(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(260, now + 0.22);
  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

export function playDanceCelebrationMelody(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Cheerful ragtime-inspired major arpeggio melody
  const notes = [
    { freq: 523.25, delay: 0.0, dur: 0.14 }, // C5
    { freq: 659.25, delay: 0.14, dur: 0.14 }, // E5
    { freq: 783.99, delay: 0.28, dur: 0.14 }, // G5
    { freq: 1046.5, delay: 0.42, dur: 0.26 }, // C6
    { freq: 783.99, delay: 0.7, dur: 0.14 }, // G5
    { freq: 880.0, delay: 0.84, dur: 0.14 }, // A5
    { freq: 1046.5, delay: 0.98, dur: 0.36 }, // C6
  ];

  const base = ctx.currentTime;
  for (const n of notes) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n.freq, base + n.delay);
    gain.gain.setValueAtTime(0.11, base + n.delay);
    gain.gain.exponentialRampToValueAtTime(0.001, base + n.delay + n.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(base + n.delay);
    osc.stop(base + n.delay + n.dur + 0.02);
  }
}

export function speakAsMickey(
  text: string,
  enabled: boolean,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !enabled) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.pitch = 1.25; // Cheerful bright character voice
    utterance.rate = 0.94; // Clear speed for elementary learners
    utterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(
        (v) =>
          v.lang.startsWith('en-US') &&
          /google|samantha|victoria|alex|daniel|natural/i.test(v.name)
      ) || voices.find((v) => v.lang.startsWith('en'));

    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}

export function stopMickeySpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
