import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, RotateCcw, Share2, Star, Trophy } from "lucide-react"
import { STAGES, type ClientState } from "../data/journey"
import { fireFinaleConfetti } from "../lib/confetti"
import { CountUp } from "./CountUp"
import type { SoundName } from "../hooks/useSound"

interface FinaleScreenProps {
  client: ClientState
  totalPoints: number
  onBack: () => void
  onRestart: () => void
  playSound: (name: SoundName) => void
}

export function FinaleScreen({ client, totalPoints, onBack, onRestart, playSound }: FinaleScreenProps) {
  const [starsShown, setStarsShown] = useState(0)
  const finalStage = STAGES[STAGES.length - 1]

  useEffect(() => {
    fireFinaleConfetti(4000)
    playSound("applause")
    const tada = setTimeout(() => playSound("tada"), 300)

    // stagger das 5 estrelas com "ping" a cada uma
    const timers: number[] = []
    for (let i = 1; i <= 5; i++) {
      timers.push(
        window.setTimeout(() => {
          setStarsShown(i)
          playSound("ping")
        }, 700 + i * 450),
      )
    }
    return () => {
      clearTimeout(tada)
      timers.forEach(clearTimeout)
    }
  }, [playSound])

  const handleShare = async () => {
    playSound("click")
    const text = `Concluí minha jornada com a AF Consultoria & Projetos: "${client.projeto}" — crédito FNO conquistado!`
    if (navigator.share) {
      try {
        await navigator.share({ title: "Jornada AF concluída", text })
      } catch {
        /* usuario cancelou */
      }
    } else {
      await navigator.clipboard?.writeText(text)
      alert("Mensagem de conquista copiada para compartilhar!")
    }
  }

  return (
    <div className="min-h-dvh bg-gradient-to-b from-af-navy to-af-petrol px-5 py-8 text-af-cream">
      <div className="mx-auto max-w-lg">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-af-cream/80 hover:text-af-cream"
        >
          <ArrowLeft size={18} /> Voltar à trilha
        </button>

        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="text-center"
        >
          <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
            <img
              src="/badges/etapa-5.png"
              alt="Troféu de conclusão da jornada"
              className="h-32 w-32 animate-float rounded-3xl bg-af-cream object-cover shadow-2xl"
            />
          </div>

          {/* 5 estrelas com stagger */}
          <div className="mt-5 flex items-center justify-center gap-1.5" aria-label={`${starsShown} de 5 estrelas`}>
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -30 }}
                animate={starsShown >= i ? { scale: 1, rotate: 0 } : {}}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
              >
                <Star
                  size={30}
                  className={starsShown >= i ? "fill-af-amber text-af-amber" : "text-af-cream/25"}
                />
              </motion.div>
            ))}
          </div>

          <h1 className="mt-5 text-balance font-heading text-2xl font-extrabold">
            Parabéns! Jornada concluída com sucesso
          </h1>
          <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-af-cream/90">
            {finalStage.message}
          </p>
        </motion.div>

        {/* Certificado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass mt-7 rounded-3xl p-6 text-center"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
            <img src="/af-logo.png" alt="Logo AF Consultoria & Projetos" className="h-full w-full object-contain" />
          </div>
          <div className="mb-3 flex items-center justify-center gap-2 text-af-amber">
            <Trophy size={20} className="fill-af-amber/20" />
            <span className="font-heading text-xs font-bold uppercase tracking-widest">Certificado de Conclusão</span>
          </div>
          <p className="text-xs text-af-cream/70">Este certificado reconhece que</p>
          <p className="mt-1 font-heading text-lg font-bold text-af-cream">{client.cliente}</p>
          <p className="mt-2 text-xs text-af-cream/70">concluiu com êxito a jornada do projeto</p>
          <p className="mt-1 text-balance font-heading text-sm font-semibold text-af-amber">{client.projeto}</p>

          <div className="my-4 h-px w-full bg-af-cream/15" />

          <div className="flex items-center justify-center gap-2 font-heading text-2xl font-extrabold text-af-amber">
            <Star size={22} className="fill-af-amber" />
            <CountUp to={totalPoints} suffix=" pontos" />
          </div>
          <p className="mt-1 text-xs text-af-cream/60">Emitido pela AF Consultoria & Projetos</p>
        </motion.div>

        <button
          onClick={handleShare}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-af-red px-4 py-4 font-heading text-base font-bold text-af-cream transition-transform hover:scale-[1.02] active:scale-100"
        >
          <Share2 size={18} /> Compartilhar minha conquista
        </button>
        <p className="mt-4 text-center text-xs leading-relaxed text-af-cream/70">
          Obrigado por confiar na AF. Conte com a gente para os próximos projetos.
        </p>
      </div>
    </div>
  )
}
