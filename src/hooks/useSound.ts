import { useCallback, useRef } from "react"

// Efeitos sonoros sintetizados via Web Audio API — sem arquivos externos,
// respeitando a politica de autoplay (o AudioContext so e criado apos clique).
export type SoundName = "applause" | "tada" | "ping" | "click"

export function useSound(muted: boolean) {
  const ctxRef = useRef<AudioContext | null>(null)

  const getCtx = useCallback(() => {
    if (typeof window === "undefined") return null
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext
      if (!Ctx) return null
      ctxRef.current = new Ctx()
    }
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume()
    }
    return ctxRef.current
  }, [])

  const tone = useCallback(
    (
      ctx: AudioContext,
      freq: number,
      start: number,
      duration: number,
      type: OscillatorType = "sine",
      gainPeak = 0.18,
    ) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start)
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + start)
      gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + duration)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(ctx.currentTime + start)
      osc.stop(ctx.currentTime + start + duration + 0.02)
    },
    [],
  )

  const noiseBurst = useCallback((ctx: AudioContext, start: number, duration: number, gainPeak = 0.12) => {
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      // envelope para simular aplausos
      const env = Math.pow(1 - i / bufferSize, 1.4)
      data[i] = (Math.random() * 2 - 1) * env
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(gainPeak, ctx.currentTime + start)
    const filter = ctx.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.value = 1800
    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(ctx.currentTime + start)
  }, [])

  const play = useCallback(
    (name: SoundName) => {
      if (muted) return
      const ctx = getCtx()
      if (!ctx) return

      switch (name) {
        case "click":
          tone(ctx, 620, 0, 0.08, "triangle", 0.08)
          break
        case "ping":
          tone(ctx, 880, 0, 0.18, "sine", 0.16)
          tone(ctx, 1320, 0.04, 0.2, "sine", 0.1)
          break
        case "tada":
          // "tcham" ascendente
          tone(ctx, 523.25, 0, 0.18, "triangle", 0.2)
          tone(ctx, 659.25, 0.12, 0.18, "triangle", 0.2)
          tone(ctx, 783.99, 0.24, 0.35, "triangle", 0.22)
          tone(ctx, 1046.5, 0.24, 0.4, "sine", 0.14)
          break
        case "applause":
          for (let i = 0; i < 6; i++) {
            noiseBurst(ctx, i * 0.12, 0.5, 0.06 + Math.random() * 0.04)
          }
          break
      }
    },
    [muted, getCtx, tone, noiseBurst],
  )

  return { play }
}
