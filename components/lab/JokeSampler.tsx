'use client'

import { useCallback, useEffect, useState } from 'react'
import { Dices } from 'lucide-react'

const FALLBACKS = [
  'Why did the developer go broke? Because he used up all his cache.',
  'I told my neural network a joke. It didn\'t laugh, but its loss went down.',
  'Why do programmers prefer dark mode? Because light attracts bugs.'
]

// Pulls a dad joke from icanhazdadjoke and "streams" it like a model response.
export function JokeSampler() {
  const [joke, setJoke] = useState('')
  const [shown, setShown] = useState(0)
  const [loading, setLoading] = useState(true)
  const [samples, setSamples] = useState(0)

  const sample = useCallback(async () => {
    setLoading(true)
    setShown(0)
    try {
      const r = await fetch('https://icanhazdadjoke.com/', { headers: { Accept: 'application/json' } })
      const d = await r.json()
      setJoke(d.joke)
    } catch {
      setJoke(FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)])
    } finally {
      setLoading(false)
      setSamples((n) => n + 1)
    }
  }, [])

  useEffect(() => {
    sample()
    const onJoke = () => {
      document.getElementById('joke')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      sample()
    }
    window.addEventListener('lab:joke', onJoke)
    return () => window.removeEventListener('lab:joke', onJoke)
  }, [sample])

  useEffect(() => {
    if (!joke || loading) return
    if (shown >= joke.length) return
    const t = setTimeout(() => setShown((n) => Math.min(joke.length, n + 2)), 18)
    return () => clearTimeout(t)
  }, [joke, shown, loading])

  return (
    <div id="joke" className="lab-card corner-ticks p-6 md:p-8 h-full flex flex-col">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-paper/40">
        <span>dad_joke.sample(temperature=1.0)</span>
        <span className="tabular-nums">n={samples}</span>
      </div>
      <p className="mt-6 text-2xl md:text-3xl font-serif italic leading-snug text-paper/90 min-h-[6rem]">
        {loading ? <span className="text-paper/40 not-italic font-mono text-sm">sampling…</span> : joke.slice(0, shown)}
        {!loading && shown < joke.length ? <span className="cursor-blink" /> : null}
      </p>
      <button
        onClick={sample}
        disabled={loading}
        className="mt-auto self-start inline-flex items-center gap-2 rounded-full border border-signal/50 px-4 py-2 font-mono text-xs text-signal hover:bg-signal hover:text-ink transition-colors disabled:opacity-50"
      >
        <Dices className="h-4 w-4" />
        resample
      </button>
    </div>
  )
}
