'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { heroCompletions } from '@/lib/data/lab'

// Cheap deterministic hash so each token gets a stable fake probability.
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967295
}

const STOPS = heroCompletions.map((c) => c.temperature)
const MAX_T = 2

export function TemperatureTagline() {
  const [temp, setTemp] = useState(0.7)
  const [shown, setShown] = useState(0)
  const [hover, setHover] = useState<{ tok: string; p: number } | null>(null)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const completion = useMemo(() => {
    let best = heroCompletions[0]
    for (const c of heroCompletions) if (Math.abs(c.temperature - temp) < Math.abs(best.temperature - temp)) best = c
    return best
  }, [temp])

  const tokens = useMemo(() => completion.text.match(/\S+\s*/g) ?? [], [completion])

  // Stream tokens in whenever the completion changes.
  useEffect(() => {
    if (timer.current) clearInterval(timer.current)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(tokens.length)
      return
    }
    setShown(0)
    timer.current = setInterval(() => {
      setShown((n) => {
        if (n >= tokens.length) {
          if (timer.current) clearInterval(timer.current)
          return n
        }
        return n + 1
      })
    }, 45)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [tokens])

  // The command palette can crank it up.
  useEffect(() => {
    const onUnhinged = () => setTemp(1.8)
    window.addEventListener('lab:unhinged', onUnhinged)
    return () => window.removeEventListener('lab:unhinged', onUnhinged)
  }, [])

  const probFor = (tok: string, i: number) => {
    // Higher temperature: lower and more scattered token probabilities.
    const base = 0.97 - completion.temperature * 0.32
    const jitter = (hash(tok + i) - 0.5) * (0.2 + completion.temperature * 0.35)
    return Math.max(0.02, Math.min(0.99, base + jitter))
  }

  return (
    <div className="lab-card corner-ticks p-4 md:p-5 max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-paper/45 mb-3">
        <span>
          <span className="text-signal">&gt;</span> describe(&quot;francis&quot;)
        </span>
        <span className="tabular-nums">
          {hover ? (
            <>
              token <span className="text-paper/80">&quot;{hover.tok.trim()}&quot;</span> p=
              <span className={hover.p < 0.5 ? 'text-heat' : 'text-signal'}>{hover.p.toFixed(2)}</span>
            </>
          ) : (
            <>
              {shown}/{tokens.length} tokens
            </>
          )}
        </span>
      </div>

      <p className="text-lg md:text-xl leading-relaxed text-paper/90 min-h-[6.5rem] md:min-h-[5.5rem]">
        {tokens.slice(0, shown).map((tok, i) => {
          const p = probFor(tok, i)
          return (
            <span
              key={`${completion.temperature}-${i}`}
              onMouseEnter={() => setHover({ tok, p })}
              onMouseLeave={() => setHover(null)}
              className="rounded-sm transition-colors hover:bg-paper/10 cursor-crosshair"
              style={{
                textDecorationLine: 'underline',
                textDecorationThickness: '2px',
                textUnderlineOffset: '5px',
                textDecorationColor: `rgba(255, 107, 74, ${Math.max(0, 0.75 - p) * 1.1})`
              }}
            >
              {tok}
            </span>
          )
        })}
        <span className="cursor-blink" aria-hidden="true" />
      </p>

      <div className="mt-4 pt-4 border-t border-line">
        <div className="flex items-center justify-between font-mono text-[11px] mb-2">
          <label htmlFor="temp" className="text-paper/55">
            temperature <span className="text-signal tabular-nums">{temp.toFixed(1)}</span>
          </label>
          <span className={completion.temperature >= 1.2 ? 'text-heat' : 'text-paper/45'}>{completion.label}</span>
        </div>
        <input
          id="temp"
          type="range"
          min={0}
          max={MAX_T}
          step={0.1}
          value={temp}
          onChange={(e) => setTemp(parseFloat(e.target.value))}
          className="w-full accent-[#c6ff3d] cursor-pointer"
          aria-describedby="temp-help"
        />
        <div className="relative h-3 font-mono text-[9px] text-paper/30" id="temp-help">
          {STOPS.map((s) => (
            <span key={s} className="absolute -translate-x-1/2" style={{ left: `${(s / MAX_T) * 100}%` }}>
              {s.toFixed(1)}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
