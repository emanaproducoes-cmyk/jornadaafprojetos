import { Logo } from "./Logo"

interface ProgressHeaderProps {
  completed: number
  total: number
}

export function ProgressHeader({ completed, total }: ProgressHeaderProps) {
  const pct = Math.round((completed / total) * 100)
  return (
    <header className="sticky top-0 z-30 glass-light px-5 py-3 shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <Logo variant="dark" />
        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="hidden flex-1 sm:block">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-af-navy/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 transition-all duration-1000"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="whitespace-nowrap rounded-full bg-af-navy px-3 py-1.5 text-xs font-semibold text-af-cream">
            {completed} de {total} etapas
          </div>
        </div>
      </div>
      <div className="mx-auto mt-2 max-w-5xl sm:hidden">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-af-navy/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 transition-all duration-1000"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </header>
  )
}
