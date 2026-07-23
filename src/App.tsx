import { useMemo, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import {
  MOCK_CLIENT,
  STAGES,
  TOTAL_POINTS,
  type ClientState,
  type Stage,
  type StageId,
} from "./data/journey"
import { useSound } from "./hooks/useSound"
import { ProgressHeader } from "./components/ProgressHeader"
import { JourneyHero } from "./components/JourneyHero"
import { JourneyTrail } from "./components/JourneyTrail"
import { CelebrationModal } from "./components/CelebrationModal"
import { FinaleScreen } from "./components/FinaleScreen"
import { Footer } from "./components/Footer"

// Le o estado do cliente via parametro da URL (?token=... / ?etapa=...),
// simulando o link unico do e-mail. Fallback para o estado mockado.
function readClientState(): ClientState {
  if (typeof window === "undefined") return MOCK_CLIENT
  const params = new URLSearchParams(window.location.search)
  const etapaParam = params.get("etapa")
  if (etapaParam) {
    const etapa = Math.min(Math.max(Number(etapaParam), 1), 5) as StageId
    const concluidas = STAGES.filter((s) => s.id < etapa).map((s) => s.id) as StageId[]
    return { ...MOCK_CLIENT, etapaAtual: etapa, etapasConcluidas: concluidas }
  }
  return MOCK_CLIENT
}

export default function App() {
  const [client, setClient] = useState<ClientState>(() => readClientState())
  const [activeStage, setActiveStage] = useState<Stage | null>(null)
  const [showFinale, setShowFinale] = useState(false)
  const [muted, setMuted] = useState(false)
  const { play } = useSound(muted)

  const earnedPoints = useMemo(
    () =>
      STAGES.filter((s) => client.etapasConcluidas.includes(s.id)).reduce((sum, s) => sum + s.points, 0),
    [client.etapasConcluidas],
  )

  const handleOpenStage = (stage: Stage) => {
    play("click")
    setActiveStage(stage)
  }

  const handleCloseModal = () => setActiveStage(null)

  // Reinicia a jornada do zero e volta para a trilha (opcao pos-conclusao).
  const restartJourney = () => {
    play("click")
    setShowFinale(false)
    setActiveStage(null)
    setClient((prev) => ({ ...prev, etapaAtual: 1, etapasConcluidas: [] }))
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const completeStage = (stage: Stage) => {
    setActiveStage(null)
    setClient((prev) => {
      const concluidas = prev.etapasConcluidas.includes(stage.id)
        ? prev.etapasConcluidas
        : ([...prev.etapasConcluidas, stage.id] as StageId[])
      const proxima = Math.min(stage.id + 1, 5) as StageId
      return { ...prev, etapasConcluidas: concluidas, etapaAtual: proxima }
    })
    if (stage.id === 5) {
      setTimeout(() => setShowFinale(true), 250)
    }
  }

  if (showFinale) {
    return (
      <>
        <MuteToggle muted={muted} onToggle={() => setMuted((m) => !m)} />
        <FinaleScreen
          client={client}
          totalPoints={TOTAL_POINTS}
          onBack={() => setShowFinale(false)}
          onRestart={restartJourney}
          playSound={play}
        />
      </>
    )
  }

  return (
    <div className="min-h-dvh bg-af-cream">
      <ProgressHeader completed={client.etapasConcluidas.length} total={STAGES.length} />
      <MuteToggle muted={muted} onToggle={() => setMuted((m) => !m)} />

      <main className="pb-4">
        <JourneyHero client={client} />

        <div className="mx-auto mt-6 max-w-5xl px-5">
          <div className="flex items-center justify-between rounded-2xl bg-af-navy px-5 py-3 text-af-cream">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-af-cream/70">Pontos conquistados</p>
              <p className="font-heading text-xl font-extrabold text-af-amber">
                {earnedPoints.toLocaleString("pt-BR")}
                <span className="text-sm font-medium text-af-cream/60"> / {TOTAL_POINTS.toLocaleString("pt-BR")}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-medium uppercase tracking-wide text-af-cream/70">Última etapa</p>
              <p className="text-sm font-semibold">{client.dataUltimaEtapa}</p>
            </div>
          </div>
        </div>

        <h2 className="mx-auto mt-8 max-w-5xl px-5 font-heading text-lg font-bold text-af-navy">
          Trilha da sua jornada
        </h2>

        <JourneyTrail
          etapaAtual={client.etapaAtual}
          etapasConcluidas={client.etapasConcluidas}
          onOpenStage={handleOpenStage}
        />

        {client.etapasConcluidas.length === STAGES.length && (
          <div className="mx-auto max-w-5xl px-5">
            <button
              onClick={() => setShowFinale(true)}
              className="w-full rounded-xl bg-af-red px-4 py-4 font-heading text-base font-bold text-af-cream transition-transform hover:scale-[1.02]"
            >
              Ver meu certificado de conclusão
            </button>
          </div>
        )}
      </main>

      <Footer />

      <CelebrationModal
        stage={activeStage}
        onClose={handleCloseModal}
        onContinue={completeStage}
        playSound={play}
      />
    </div>
  )
}

function MuteToggle({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={muted ? "Ativar sons" : "Silenciar sons"}
      aria-pressed={muted}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-af-navy text-af-cream shadow-lg transition-transform hover:scale-105"
    >
      {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </button>
  )
}
