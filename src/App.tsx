import { useEffect, useMemo, useState } from "react"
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

type LoadStatus = "loading" | "ready" | "not_found" | "error"

// Busca os dados reais do cliente no Airtable via /api/client?token=...
// Sem token na URL (uso local/demo), cai no cliente mockado.
async function fetchClientState(): Promise<{ client: ClientState; status: LoadStatus }> {
  if (typeof window === "undefined") return { client: MOCK_CLIENT, status: "ready" }

  const params = new URLSearchParams(window.location.search)
  const token = params.get("token")

  // Modo demo local sem Airtable: ?etapa=3 simula a etapa atual.
  const etapaParam = params.get("etapa")
  if (!token && etapaParam) {
    const etapa = Math.min(Math.max(Number(etapaParam), 1), 5) as StageId
    const concluidas = STAGES.filter((s) => s.id < etapa).map((s) => s.id) as StageId[]
    return { client: { ...MOCK_CLIENT, etapaAtual: etapa, etapasConcluidas: concluidas }, status: "ready" }
  }

  if (!token) return { client: MOCK_CLIENT, status: "ready" }

  try {
    const res = await fetch(`/api/client?token=${encodeURIComponent(token)}`)
    if (res.status === 404) return { client: MOCK_CLIENT, status: "not_found" }
    if (!res.ok) return { client: MOCK_CLIENT, status: "error" }

    const data = await res.json()
    const etapaAtual = Math.min(Math.max(Number(data.etapaAtual) || 1, 1), 5) as StageId
    const etapasConcluidas = (Array.isArray(data.etapasConcluidas) ? data.etapasConcluidas : []) as StageId[]

    return {
      client: {
        cliente: data.cliente || "",
        projeto: data.projeto || data.empresa || "",
        etapaAtual,
        etapasConcluidas,
        dataUltimaEtapa: data.dataUltimaEtapa || "",
      },
      status: "ready",
    }
  } catch {
    return { client: MOCK_CLIENT, status: "error" }
  }
}

export default function App() {
  const [client, setClient] = useState<ClientState>(MOCK_CLIENT)
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading")
  // Etapas resgatadas nesta visita (feedback visual imediato).
  // A etapa so avanca de verdade quando a AF atualiza o Airtable e envia novo e-mail.
  const [viewedStages, setViewedStages] = useState<StageId[]>([])
  const [activeStage, setActiveStage] = useState<Stage | null>(null)
  const [showFinale, setShowFinale] = useState(false)
  const [muted, setMuted] = useState(false)
  const { play } = useSound(muted)

  useEffect(() => {
    fetchClientState().then(({ client, status }) => {
      setClient(client)
      setViewedStages(client.etapasConcluidas)
      setLoadStatus(status)
    })
  }, [])

  const etapasConcluidasView = useMemo(
    () => Array.from(new Set([...client.etapasConcluidas, ...viewedStages])) as StageId[],
    [client.etapasConcluidas, viewedStages],
  )

  const earnedPoints = useMemo(
    () =>
      STAGES.filter((s) => etapasConcluidasView.includes(s.id)).reduce((sum, s) => sum + s.points, 0),
    [etapasConcluidasView],
  )

  const handleOpenStage = (stage: Stage) => {
    play("click")
    setActiveStage(stage)
  }

  const handleCloseModal = () => setActiveStage(null)

  const restartJourney = () => {
    play("click")
    setShowFinale(false)
    setActiveStage(null)
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Marca a etapa como resgatada nesta visita (feedback visual).
  // NAO avanca etapaAtual: o proximo estagio so libera quando a AF atualizar o
  // Airtable e enviar um novo e-mail com o link atualizado.
  const completeStage = (stage: Stage) => {
    setActiveStage(null)
    setViewedStages((prev) => (prev.includes(stage.id) ? prev : [...prev, stage.id]))
    if (stage.id === 5) {
      setTimeout(() => setShowFinale(true), 250)
    }
  }

  if (loadStatus === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-af-cream">
        <p className="font-heading text-sm font-semibold text-af-navy/60">Carregando sua jornada…</p>
      </div>
    )
  }

  if (loadStatus === "not_found") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-af-cream px-6 text-center">
        <div>
          <p className="font-heading text-lg font-bold text-af-navy">Link não encontrado</p>
          <p className="mt-2 text-sm text-af-graphite">
            Não localizamos sua jornada com esse link. Entre em contato com a equipe AF para verificar.
          </p>
        </div>
      </div>
    )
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
      <ProgressHeader completed={etapasConcluidasView.length} total={STAGES.length} />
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
          etapasConcluidas={etapasConcluidasView}
          onOpenStage={handleOpenStage}
        />

        {etapasConcluidasView.length === STAGES.length && (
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
