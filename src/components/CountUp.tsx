import { useEffect, useState } from "react"

interface CountUpProps {
  to: number
  durationMs?: number
  className?: string
  prefix?: string
  suffix?: string
}

export function CountUp({ to, durationMs = 1200, className = "", prefix = "", suffix = "" }: CountUpProps) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * to))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, durationMs])

  return (
    <span className={className}>
      {prefix}
      {value.toLocaleString("pt-BR")}
      {suffix}
    </span>
  )
}
