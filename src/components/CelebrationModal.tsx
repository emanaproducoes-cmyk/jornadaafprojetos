import { useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Instagram, Star, X } from "lucide-react"
import type { Stage } from "../data/journey"
import { fireConfetti } from "../lib/confetti"
import { CountUp } from "./CountUp"
import type { SoundName } from "../hooks/useSound"

interface CelebrationModalProps {
  stage: Stage | null
  onClose: () => void
  onContinue: (stage: Stage) => void
  playSound: (name: SoundName) => void
}

export function CelebrationModal({ stage, onClose, onContinue, playSound }: CelebrationModalProps) {
  useEffect(() => {
    if (!stage) return
    fireConfetti(stage.confettiIntensity)
    playSound("applause")
    const t = setTimeout(() => playSound("tada"), 250)
    return () => clearTimeout(t)
  }, [stage, playSound])

  return (
    <AnimatePresence>
      {stage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-af-navy/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="celebration-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="glass-dark relative w-full max-w-sm overflow-hidden rounded-3xl p-6 text-center shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Fechar celebração"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-af-cream/20 text-af-cream transition-colors hover:bg-af-cream/30"
            >
              <X size={18} />
            </button>

            <div className="mx-auto mb-1 flex items-center justify-center gap-1 text-af-amber">
              {[0, 1, 2].map((i) => (
                <Star key={i} size={16} className="fill-af-amber" />
              ))}
            </div>

            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-af-amber">
              Etapa {stage.id} concluída
            </p>

            <motion.img
              src={`/badges/etapa-${stage.id}.png`}
              alt={`Badge conquistado: ${stage.title}`}
              className="mx-auto my-4 h-40 w-40 rounded-2xl bg-af-cream object-cover shadow-lg"
              initial={{ scale: 0.6, rotate: -8 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 }}
            />

            <h2 id="celebration-title" className="font-heading text-xl font-extrabold text-af-cream">
              {stage.title}
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-af-cream/90">{stage.message}</p>

            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-af-amber px-4 py-2 font-heading font-bold text-af-navy">
              <Star size={16} className="fill-af-navy" />
              <CountUp to={stage.points} suffix=" pontos" />
            </div>

            {stage.socialCta && (
              <a
                href="#"
                className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-af-cream/80 underline-offset-4 hover:underline"
              >
                <Instagram size={16} /> Siga a AF nas redes sociais
              </a>
            )}

            <button
              onClick={() => onContinue(stage)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-af-red px-4 py-3 font-heading text-sm font-bold text-af-cream transition-transform hover:scale-[1.03] active:scale-100"
            >
              Continuar <ArrowRight size={16} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
