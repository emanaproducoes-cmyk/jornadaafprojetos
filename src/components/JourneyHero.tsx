import type { ClientState } from "../data/journey"

interface JourneyHeroProps {
  client: ClientState
}

export function JourneyHero({ client }: JourneyHeroProps) {
  return (
    <section className="relative overflow-hidden px-5 pt-8">
      <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-af-amber/15 px-3 py-1 text-xs font-semibold text-af-navy">
            Olá, {client.cliente.split(" ")[0]}!
          </span>
          <h1 className="mt-3 text-balance font-heading text-2xl font-extrabold leading-tight text-af-navy sm:text-3xl">
            Acompanhe cada conquista da sua jornada de crédito
          </h1>
          <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-af-graphite">
            Este é o caminho do seu projeto{" "}
            <span className="font-semibold text-af-navy">"{client.projeto}"</span> rumo ao crédito aprovado. Veja o
            que você já percorreu e o que vem a seguir — estamos juntos nessa.
          </p>
        </div>
        <div className="flex justify-center">
          <img
            src="/badges/onboarding.png"
            alt="Ilustração de pessoas construindo a jornada juntas"
            className="w-full max-w-xs animate-float rounded-3xl object-contain"
          />
        </div>
      </div>
    </section>
  )
}
