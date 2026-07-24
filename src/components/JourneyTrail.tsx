import { Check, Lock, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { STAGES, type Stage, type StageId } from "../data/journey"
import { cn } from "../lib/utils"

type StageStatus = "done" | "current" | "future"

interface JourneyTrailProps {
  etapaAtual: StageId
  etapasConcluidas: StageId[]
  onOpenStage: (stage: Stage) => void
}

function statusOf(stage: Stage, etapaAtual: StageId, concluidas: StageId[]): StageStatus {
  if (concluidas.includes(stage.id)) return "done"
  if (stage.id === etapaAtual) return "current"
  return "future"
}

export function JourneyTrail({ etapaAtual, etapasConcluidas, onOpenStage }: JourneyTrailProps) {
  return (
    <ol className="relative mx-auto max-w-5xl px-5 pb-4 pt-6 lg:flex lg:gap-4 lg:px-8">
      {STAGES.map((stage, i) => {
        const status = statusOf(stage, etapaAtual, etapasConcluidas)
        const isLast = i === STAGES.length - 1
        return (
          <motion.li
            key={stage.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="relative flex gap-4 pb-6 lg:flex-1 lg:flex-col lg:pb-0"
          >
            {/* Linha conectora */}
            {!isLast && (
              <span
                aria-hidden
                className={cn(
                  "absolute left-[22px] top-12 h-[calc(100%-2rem)] w-1 rounded-full lg:left-auto lg:right-[-0.5rem] lg:top-[22px] lg:h-1 lg:w-[calc(100%-3rem)]",
                  status === "done" ? "bg-af-amber" : "bg-af-navy/15",
                )}
              />
            )}

            {/* Marcador */}
            <div className="relative z-10 flex-shrink-0">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border-2 font-heading text-sm font-bold transition-all",
                  status === "done" && "border-af-amber bg-af-amber text-af-navy",
                  status === "current" && "animate-pulse-glow border-af-navy bg-af-navy text-af-cream",
                  status === "future" && "border-af-navy/20 bg-af-navy/5 text-af-navy/40",
                )}
              >
                {status === "done" ? (
                  <Check size={20} strokeWidth={3} />
                ) : status === "future" ? (
                  <Lock size={16} strokeWidth={2.5} />
                ) : (
                  stage.id
                )}
              </div>
            </div>

            {/* Conteudo do card */}
            <div
              className={cn(
                "flex-1 rounded-2xl border p-4 transition-all",
                status === "current" && "border-af-amber/50 bg-white shadow-lg shadow-af-navy/5",
                status === "done" && "border-af-navy/10 bg-white/70",
                status === "future" && "border-af-navy/10 bg-white/40 opacity-60 grayscale",
              )}
            >
              <div className="flex items-center gap-2">
                <img
                  src={`/badges/etapa-${stage.id}.png`}
                  alt={`Selo da etapa ${stage.title}`}
                  className={cn("h-11 w-11 rounded-xl object-cover", status === "future" && "opacity-70")}
                  loading="lazy"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-af-graphite">
                    Etapa {stage.id} · {stage.short}
                  </p>
                  <h3 className="font-heading text-base font-bold leading-tight text-af-navy">{stage.title}</h3>
                </div>
              </div>

              {status === "current" && (
                <button
                  onClick={() => onOpenStage(stage)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-af-red px-4 py-3 font-heading text-sm font-bold text-af-cream transition-transform hover:scale-[1.03] hover:shadow-lg hover:shadow-af-red/30 active:scale-100"
                >
                  <Sparkles size={16} />
                  {stage.cta}
                </button>
              )}
              {status === "done" && (
                <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-af-success">
                  <Check size={14} strokeWidth={3} /> Conquista desbloqueada
                </p>
              )}
              {status === "future" && stage.id === etapaAtual + 1 && (
                <div className="mt-2 flex items-start gap-1.5">
                  <Lock size={13} strokeWidth={2.5} className="mt-0.5 flex-shrink-0 text-af-navy/50" />
                  <div>
                    <p className="text-xs font-semibold text-af-navy/70">
                      Aguardando o próximo marco do seu projeto
                    </p>
                    <p className="mt-0.5 text-[11px] text-af-graphite/80">
                      Assim que avançarmos, você recebe um novo e-mail da AF.
                    </p>
                  </div>
                </div>
              )}
              {status === "future" && stage.id > etapaAtual + 1 && (
                <p className="mt-2 text-xs font-medium text-af-graphite/60">Etapa futura da sua jornada</p>
              )}
            </div>
          </motion.li>
        )
      })}
    </ol>
  )
}
