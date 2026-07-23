import { Instagram, Linkedin, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="mt-10 border-t border-af-navy/10 px-5 py-8 text-center">
      <p className="font-heading text-sm font-bold text-af-navy">AF Consultoria & Projetos</p>
      <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-af-graphite">
        Viabilidade econômico-financeira para acesso ao FNO — Banco da Amazônia (BASA).
      </p>
      <div className="mt-4 flex items-center justify-center gap-3">
        {[
          { icon: Instagram, label: "Instagram da AF" },
          { icon: Linkedin, label: "LinkedIn da AF" },
          { icon: Mail, label: "E-mail da AF" },
          { icon: Phone, label: "Telefone da AF" },
        ].map(({ icon: Icon, label }) => (
          <a
            key={label}
            href="#"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-af-navy text-af-cream transition-transform hover:scale-105 hover:bg-af-petrol"
          >
            <Icon size={18} strokeWidth={2} />
          </a>
        ))}
      </div>
      <p className="mt-5 text-[11px] text-af-graphite/70">© {new Date().getFullYear()} AF Consultoria & Projetos.</p>
    </footer>
  )
}
