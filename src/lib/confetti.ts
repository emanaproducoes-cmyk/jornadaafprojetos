import confetti from "canvas-confetti"
import { AF_COLORS } from "../data/journey"

const AF_PALETTE = [AF_COLORS.amber, AF_COLORS.navy, AF_COLORS.red, AF_COLORS.petrol]

// Dispara confete com intensidade crescente (0..1) nas cores da AF.
export function fireConfetti(intensity: number) {
  const particleCount = Math.round(60 + intensity * 140)
  const spread = 60 + intensity * 40

  confetti({
    particleCount,
    spread,
    origin: { y: 0.6 },
    colors: AF_PALETTE,
    scalar: 1.1,
  })

  // rajadas laterais crescentes
  const bursts = Math.round(1 + intensity * 3)
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => {
      confetti({
        particleCount: Math.round(particleCount / 2),
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: AF_PALETTE,
      })
      confetti({
        particleCount: Math.round(particleCount / 2),
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: AF_PALETTE,
      })
    }, 150 * (i + 1))
  }
}

// Chuva de confete prolongada para a tela final.
export function fireFinaleConfetti(durationMs = 3500) {
  const end = Date.now() + durationMs
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      origin: { x: 0 },
      colors: AF_PALETTE,
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      origin: { x: 1 },
      colors: AF_PALETTE,
    })
    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }
  frame()
}
