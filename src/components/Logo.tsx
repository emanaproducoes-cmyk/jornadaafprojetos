interface LogoProps {
  variant?: "light" | "dark"
  className?: string
}

// Marca AF Consultoria & Projetos usando o logo oficial (grafico 3D + anel).
export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const text = variant === "dark" ? "text-af-navy" : "text-af-cream"
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-af-navy/10">
        <img src="/af-logo.png" alt="Logo AF Consultoria & Projetos" className="h-full w-full object-contain" />
      </div>
      <div className="leading-tight">
        <p className={`font-heading text-sm font-bold ${text}`}>AF Consultoria</p>
        <p className={`text-[11px] font-medium ${variant === "dark" ? "text-af-graphite" : "text-af-cream/70"}`}>
          & Projetos
        </p>
      </div>
    </div>
  )
}
