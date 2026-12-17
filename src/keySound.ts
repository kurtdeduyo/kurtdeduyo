// Synthesized mechanical key sounds (Web Audio, no audio assets).
export type KeyWeight = "small" | "medium" | "large"

let context: AudioContext | null = null
let master: GainNode | null = null
let noiseBuffer: AudioBuffer | null = null
let enabled = true
let lastHoverAt = -Infinity

export const setSoundEnabled = (value: boolean) => {
  enabled = value
}

export const isSoundEnabled = () => enabled

const getContext = () => {
  if (typeof window === "undefined") return null
  if (!context) {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtor) return null
    context = new AudioCtor()
    const compressor = context.createDynamicsCompressor()
    compressor.threshold.value = -18
    compressor.ratio.value = 4
    master = context.createGain()
    master.gain.value = 0.55
    master.connect(compressor).connect(context.destination)

    noiseBuffer = context.createBuffer(
      1,
      Math.floor(context.sampleRate * 0.25),
      context.sampleRate,
    )
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  if (context.state === "suspended") void context.resume()
  return context
}

const envelope = (
  ctx: AudioContext,
  peak: number,
  attack: number,
  decay: number,
  start: number,
) => {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(peak, start + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + attack + decay)
  return gain
}

const click = (
  ctx: AudioContext,
  start: number,
  frequency: number,
  peak: number,
  decay: number,
) => {
  if (!noiseBuffer || !master) return
  const source = ctx.createBufferSource()
  source.buffer = noiseBuffer
  source.playbackRate.value = 0.85 + Math.random() * 0.3
  const filter = ctx.createBiquadFilter()
  filter.type = "bandpass"
  filter.frequency.value = frequency
  filter.Q.value = 1.1
  const gain = envelope(ctx, peak, 0.0015, decay, start)
  source.connect(filter).connect(gain).connect(master)
  source.start(start)
  source.stop(start + decay + 0.03)
}

const thock = (
  ctx: AudioContext,
  start: number,
  frequency: number,
  peak: number,
  decay: number,
) => {
  if (!master) return
  const osc = ctx.createOscillator()
  osc.type = "sine"
  osc.frequency.setValueAtTime(frequency * 1.9, start)
  osc.frequency.exponentialRampToValueAtTime(frequency, start + 0.035)
  const gain = envelope(ctx, peak, 0.003, decay, start)
  osc.connect(gain).connect(master)
  osc.start(start)
  osc.stop(start + decay + 0.05)
}

export const playKeyTap = (weight: KeyWeight = "medium") => {
  if (!enabled) return
  const ctx = getContext()
  if (!ctx) return
  const now = ctx.currentTime
  const vary = 0.92 + Math.random() * 0.16
  const preset = {
    small: { click: 4200, thock: 250, decay: 0.05, body: 0.22 },
    medium: { click: 3200, thock: 185, decay: 0.065, body: 0.32 },
    large: { click: 2100, thock: 115, decay: 0.11, body: 0.46 },
  }[weight]

  // Downstroke: bright plastic click + low body "thock".
  click(ctx, now, preset.click * vary, 0.42, preset.decay * 0.6)
  thock(ctx, now, preset.thock * vary, preset.body, preset.decay)
  // Upstroke: quieter, slightly higher click as the key returns.
  click(ctx, now + 0.07 + Math.random() * 0.02, preset.click * 1.25, 0.12, 0.03)
}

export const playKeyHover = (large: boolean) => {
  // Hover is not a user activation; wait for a press to start the audio context.
  if (!enabled || context?.state !== "running") return
  const now = context.currentTime
  if (now - lastHoverAt < 0.05) return
  lastHoverAt = now
  click(context, now, large ? 3200 : 4200, 0.14, 0.025)
}

export const playShiftChime = () => {
  if (!enabled) return
  const ctx = getContext()
  if (!ctx || !master) return
  playKeyTap("large")
  const start = ctx.currentTime + 0.12
  const notes = [523.25, 783.99, 1046.5]
  notes.forEach((frequency, index) => {
    const at = start + index * 0.075
    const osc = ctx.createOscillator()
    osc.type = "triangle"
    osc.frequency.setValueAtTime(frequency, at)
    const gain = envelope(ctx, 0.16, 0.008, 0.55, at)
    osc.connect(gain).connect(master!)
    osc.start(at)
    osc.stop(at + 0.7)
  })
  // A soft airy sweep under the chime.
  if (!noiseBuffer) return
  const sweep = ctx.createBufferSource()
  sweep.buffer = noiseBuffer
  const filter = ctx.createBiquadFilter()
  filter.type = "bandpass"
  filter.Q.value = 6
  filter.frequency.setValueAtTime(600, start)
  filter.frequency.exponentialRampToValueAtTime(6000, start + 0.35)
  const gain = envelope(ctx, 0.08, 0.05, 0.3, start)
  sweep.connect(filter).connect(gain).connect(master)
  sweep.start(start)
  sweep.stop(start + 0.4)
}
