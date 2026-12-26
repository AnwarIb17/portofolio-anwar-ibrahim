// Efek suara game memakai Web Audio API (tanpa file audio, tetap ringan).

let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** Panggil saat ada interaksi pengguna, supaya browser mengizinkan suara. */
export function unlockSfx() {
  getCtx()
}

function tone(
  audio: AudioContext,
  type: OscillatorType,
  from: number,
  to: number,
  duration: number,
  volume: number,
  delay = 0,
) {
  const start = audio.currentTime + delay
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, start)
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), start + duration)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(audio.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

/** Langkah kaki: bunyi pendek dan pelan. */
export function playStep() {
  const audio = getCtx()
  if (!audio) return
  tone(audio, 'square', 190, 110, 0.06, 0.03)
}

/** Lompat: bunyi naik singkat. */
export function playJump() {
  const audio = getCtx()
  if (!audio) return
  tone(audio, 'square', 320, 760, 0.16, 0.06)
}
