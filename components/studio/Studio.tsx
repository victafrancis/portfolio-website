'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { computeLayout, drawFrame, makePhotoImage, makePosterImage, stepNotes, type Env, type Layout, type Note } from './scene'
import { tracks, jars, aggie, about, band, door, arcade, photoWall, giving } from '@/lib/data/studio'
import { heroData } from '@/lib/data/hero'
import { quoteForDay } from '@/lib/data/quotes'
import { revealEmail } from '@/lib/email'

const RES = 2

type PanelId = 'window' | 'poster' | 'monitor' | 'guitar' | 'door' | 'arcade' | 'calendar' | 'photo' | 'piggy' | 'banner' | `jar:${number}`

const LABELS: Record<string, string> = {
  window: 'window · the real Toronto sky',
  curtains: 'curtains · open them',
  curtainL: 'curtains · close them',
  curtainR: 'curtains · close them',
  poster: 'poster · who lives here',
  monitor: 'monitor · Aggie is awake',
  lamp: 'lamp · click it',
  radio: 'dad jokes radio',
  guitar: 'guitar · my music',
  door: 'door · the boring version',
  arcade: 'arcade · games I made',
  plant: 'monstera · water it',
  calendar: 'calendar · quote of the day',
  photo: 'photo · Little Bloom Photography',
  piggy: 'piggy bank · Bitcoin price',
  banner: 'banner · giving back',
  bunny: 'bunny · shh, sleeping'
}

const JOKES = [
  'Why did the developer go broke? Because he used up all his cache.',
  'I told my neural network a joke. It didn\'t laugh, but its loss went down.',
  'Why do programmers prefer dark mode? Because light attracts bugs.'
]

function torontoNow() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto',
    hour: 'numeric',
    minute: '2-digit',
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hourCycle: 'h23'
  }).formatToParts(new Date())
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0)
  return { hour: get('hour') + get('minute') / 60, month: get('month') - 1, day: get('day'), year: get('year'), h: get('hour'), m: get('minute') }
}

function weatherKind(code: number): Env['weather'] {
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return 'rain'
  return 'clear'
}

// 1 to 366; Feb 29 has its own slot, so Dec 31 is always the last quote
function dayOfYear(year: number, month: number, day: number) {
  const n = Math.round((Date.UTC(year, month, day) - Date.UTC(year, 0, 1)) / 86400000) + 1
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
  return !leap && month >= 2 ? n + 1 : n
}

const WEATHER_WORDS: Record<Env['weather'], string> = { clear: 'clear', snow: 'snowing', rain: 'raining' }

export function Studio() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const layoutRef = useRef<Layout | null>(null)
  const posterRef = useRef<{ key: string; cv: HTMLCanvasElement } | null>(null)
  const photoRef = useRef<HTMLImageElement | null>(null)
  const bloomRef = useRef<HTMLImageElement | null>(null)
  const bloomArtRef = useRef<{ key: string; cv: HTMLCanvasElement } | null>(null)
  const [curtainOpen, setCurtainOpen] = useState(true)
  const curtainRef = useRef(true)
  const waterAtRef = useRef<number | null>(null)
  const bunnyAtRef = useRef<number | null>(null)
  const notesRef = useRef<Note[]>([])
  const [layout, setLayout] = useState<Layout | null>(null)

  const [hover, setHover] = useState<string | null>(null)
  const hoverRef = useRef<string | null>(null)
  const [panel, setPanel] = useState<PanelId | null>(null)
  const [lampOn, setLampOn] = useState(true)
  const lampRef = useRef(true)
  const [showLabels, setShowLabels] = useState(true)
  const [intro, setIntro] = useState(true)

  const [clock, setClock] = useState<{ h: number; m: number } | null>(null)
  const weatherRef = useRef<Env['weather']>('clear')
  const [weather, setWeather] = useState<{ temp: number; kind: Env['weather'] } | null>(null)

  const [joke, setJoke] = useState<string | null>(null)
  const [jokeShown, setJokeShown] = useState(0)
  const radioRef = useRef(false)

  // ---- audio ----
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const freqRef = useRef<Uint8Array | null>(null)
  const [trackIdx, setTrackIdx] = useState(0)
  const trackRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const playingRef = useRef(false)
  const [progress, setProgress] = useState(0)

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current
    const a = new Audio()
    a.preload = 'none'
    audioRef.current = a
    return a
  }, [])

  const connectAnalyser = useCallback(() => {
    if (ctxRef.current || !audioRef.current) return
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AC()
      const src = ctx.createMediaElementSource(audioRef.current)
      const an = ctx.createAnalyser()
      an.fftSize = 256
      an.smoothingTimeConstant = 0.78
      src.connect(an)
      an.connect(ctx.destination)
      ctxRef.current = ctx
      analyserRef.current = an
      freqRef.current = new Uint8Array(an.frequencyBinCount)
    } catch {
      // no analyser: the music still plays, the room just doesn't dance
    }
  }, [])

  const playTrack = useCallback(
    async (i: number) => {
      const a = ensureAudio()
      const idx = (i + tracks.length) % tracks.length
      if (a.dataset.src !== tracks[idx].src) {
        a.src = tracks[idx].src
        a.dataset.src = tracks[idx].src
      }
      setTrackIdx(idx)
      trackRef.current = idx
      connectAnalyser()
      await ctxRef.current?.resume()
      try {
        await a.play()
      } catch {
        /* blocked or interrupted */
      }
    },
    [ensureAudio, connectAnalyser]
  )

  // after the first song (Alive) the rest play shuffled: every song once, then a fresh shuffle
  const queueRef = useRef<number[]>([])
  const nextShuffled = useCallback(() => {
    const cur = trackRef.current
    let q = queueRef.current.filter((i) => i !== cur)
    if (!q.length) {
      q = tracks.map((_, i) => i).filter((i) => i !== cur)
      for (let i = q.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[q[i], q[j]] = [q[j], q[i]]
      }
    }
    const next = q.shift() as number
    queueRef.current = q
    return next
  }, [])

  const togglePlay = useCallback(() => {
    const a = ensureAudio()
    if (!a.src || a.paused) void playTrack(trackIdx)
    else a.pause()
    setIntro(false)
  }, [ensureAudio, playTrack, trackIdx])

  useEffect(() => {
    const a = ensureAudio()
    const onPlay = () => { setPlaying(true); playingRef.current = true }
    const onPause = () => { setPlaying(false); playingRef.current = false }
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0)
    const onEnd = () => void playTrack(nextShuffled())
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('ended', onEnd)
    return () => {
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('ended', onEnd)
    }
  }, [ensureAudio, playTrack, nextShuffled])

  // ---- sizing ----
  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const fit = () => {
      const L = computeLayout(el.clientWidth, el.clientHeight)
      const cv = canvasRef.current
      if (cv) {
        // twice the room's pixel grid: the room draws in whole 2x2 blocks and looks the same,
        // the poster's photo uses the finer pixels so the face stays recognisable
        cv.width = L.W * RES
        cv.height = L.H * RES
        cv.style.width = `${L.W * L.scale}px`
        cv.style.height = `${L.H * L.scale}px`
      }
      layoutRef.current = L
      setLayout(L)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // ---- photo for the poster ----
  useEffect(() => {
    const img = new Image()
    img.src = heroData.profileImage.src
    img.onload = () => { photoRef.current = img }
    const bloom = new Image()
    bloom.src = '/images/little-bloom.jpg'
    bloom.onload = () => { bloomRef.current = bloom }
  }, [])

  // ---- clock + weather ----
  useEffect(() => {
    const tick = () => { const n = torontoNow(); setClock({ h: n.h, m: n.m }) }
    tick()
    const id = setInterval(tick, 20000)
    fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m,weather_code&timezone=America%2FToronto')
      .then((r) => r.json())
      .then((d) => {
        const kind = weatherKind(d.current.weather_code)
        weatherRef.current = kind
        setWeather({ temp: Math.round(d.current.temperature_2m), kind })
      })
      .catch(() => {})
    return () => clearInterval(id)
  }, [])

  // labels fade after a few seconds
  useEffect(() => {
    const id = setTimeout(() => setShowLabels(false), 6500)
    return () => clearTimeout(id)
  }, [])

  // ---- the animation loop ----
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = performance.now()
    let lastBass = 0
    let noteTimer = 0
    const start = last
    const bands = new Array(8).fill(0)
    const jarColors = jars.map((j) => j.color)
    let tz = torontoNow()
    let tzAt = 0
    let curtain = 1 // open from the start

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const L = layoutRef.current
      const cv = canvasRef.current
      if (!L || !cv) return
      const c = cv.getContext('2d')
      if (!c) return
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const t = (now - start) / 1000
      if (t - tzAt > 30) { tz = torontoNow(); tzAt = t }

      // music levels
      let bass = 0
      const an = analyserRef.current, fr = freqRef.current
      if (an && fr && playingRef.current) {
        an.getByteFrequencyData(fr as Uint8Array<ArrayBuffer>)
        let b = 0
        for (let i = 1; i < 6; i++) b += fr[i]
        bass = Math.min(1, b / 5 / 235)
        const edges = [2, 4, 7, 11, 17, 26, 40, 60, 96]
        for (let k = 0; k < 8; k++) {
          let s = 0
          for (let i = edges[k]; i < edges[k + 1]; i++) s += fr[i]
          const v = s / (edges[k + 1] - edges[k]) / 255
          bands[k] = Math.min(1, v * (1 + k * 0.12))
        }
      } else {
        for (let k = 0; k < 8; k++) bands[k] *= 0.9
      }

      // poster and photo pictures, made once per size
      const pr = L.hot.poster
      const key = `${pr.w}x${pr.h}`
      if (photoRef.current && posterRef.current?.key !== key) {
        posterRef.current = { key, cv: makePosterImage(photoRef.current, (pr.w - 4) * RES, (pr.h - 9) * RES) }
      }
      const ph = L.hot.photo
      const pkey = `${ph.w}x${ph.h}`
      if (bloomRef.current && bloomArtRef.current?.key !== pkey) {
        bloomArtRef.current = { key: pkey, cv: makePhotoImage(bloomRef.current, (ph.w - 6) * RES, (ph.h - 6) * RES) }
      }
      const target = curtainRef.current ? 1 : 0
      curtain = reduced ? target : curtain + Math.sign(target - curtain) * Math.min(Math.abs(target - curtain), dt / 0.7)
      const waterAt = waterAtRef.current
      let waterAge = waterAt === null ? -1 : (now - waterAt) / 1000
      if (waterAge > 6) { waterAtRef.current = null; waterAge = -1 }
      const bunnyAt = bunnyAtRef.current
      let bunnyAge = bunnyAt === null ? -1 : (now - bunnyAt) / 1000
      if (bunnyAge > 5.4) { bunnyAtRef.current = null; bunnyAge = -1 }

      const env: Env = {
        t,
        hour: tz.hour,
        month: tz.month,
        day: tz.day,
        weather: weatherRef.current,
        lampOn: lampRef.current,
        playing: playingRef.current,
        bass,
        bands,
        hover: hoverRef.current,
        radioOn: radioRef.current,
        jarColors,
        curtain,
        waterAge,
        bunnyAge,
        reduced
      }
      noteTimer -= dt
      const spawn = playingRef.current && !reduced && (bass - lastBass > 0.12 || noteTimer < 0)
      if (spawn) noteTimer = 0.9 + Math.random() * 0.8
      lastBass = bass
      stepNotes(notesRef.current, L, env, dt, spawn)
      c.setTransform(RES, 0, 0, RES, 0, 0)
      c.imageSmoothingEnabled = false
      drawFrame(c, L, env, { poster: posterRef.current?.cv ?? null, photo: bloomArtRef.current?.cv ?? null }, notesRef.current)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  // ---- interactions ----
  const setHov = (id: string | null) => {
    hoverRef.current = id
    setHover(id)
  }

  const radioRun = useRef(0)
  const runRadio = useCallback(async () => {
    const run = ++radioRun.current
    radioRef.current = true
    setJokeShown(0)
    setJoke('…')
    let text = JOKES[Math.floor(Math.random() * JOKES.length)]
    try {
      const r = await fetch('https://icanhazdadjoke.com/', { headers: { Accept: 'application/json' } })
      text = (await r.json()).joke
    } catch {}
    if (run === radioRun.current) setJoke(text) // not if it was switched off meanwhile
  }, [])

  const closeRadio = useCallback(() => {
    radioRun.current++
    radioRef.current = false
    setJoke(null)
  }, [])

  useEffect(() => {
    if (!joke || joke === '…') return
    if (jokeShown < joke.length) {
      const id = setTimeout(() => setJokeShown((n) => n + 1), 28)
      return () => clearTimeout(id)
    }
    const id = setTimeout(() => { setJoke(null); radioRef.current = false }, 7000)
    return () => clearTimeout(id)
  }, [joke, jokeShown])

  const activate = (id: string) => {
    setIntro(false)
    setShowLabels(false)
    if (id === 'lamp') {
      lampRef.current = !lampRef.current
      setLampOn(lampRef.current)
      return
    }
    if (id === 'radio') {
      void runRadio()
      return
    }
    if (id === 'curtains' || id === 'curtainL' || id === 'curtainR') {
      curtainRef.current = id === 'curtains'
      setCurtainOpen(curtainRef.current)
      setHov(null) // the button under the pointer is swapped for others, so its hover would stick
      return
    }
    if (id === 'bunny') {
      setHov(null)
      ;(document.activeElement as HTMLElement | null)?.blur()
      if (bunnyAtRef.current === null) bunnyAtRef.current = performance.now()
      return
    }
    if (id === 'plant') {
      setHov(null) // the label and outline would hide the watering can and the hearts
      ;(document.activeElement as HTMLElement | null)?.blur()
      const w = waterAtRef.current
      if (w === null || performance.now() - w > 3200) waterAtRef.current = performance.now()
      return
    }
    setPanel(id as PanelId)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const hotspots: { id: string; label: string; r: { x: number; y: number; w: number; h: number } }[] = []
  if (layout) {
    const skip = curtainOpen ? ['curtains'] : ['window', 'curtainL', 'curtainR']
    for (const [id, r] of Object.entries(layout.hot)) if (!skip.includes(id)) hotspots.push({ id, label: LABELS[id], r })
    layout.jars.forEach((r, i) => hotspots.push({ id: `jar:${i}`, label: `jar · ${jars[i].name}`, r }))
  }
  const s = layout?.scale ?? 1
  const track = tracks[trackIdx]
  const hovered = hotspots.find((h) => h.id === hover)

  return (
    <main className="fixed inset-0 overflow-hidden bg-[#2a1d1f] text-paper select-none">
      <div ref={wrapRef} className="absolute inset-0">
        <canvas ref={canvasRef} className="absolute left-0 top-0 [image-rendering:pixelated]" aria-hidden="true" />

        {/* clickable things */}
        {layout && (
          <nav aria-label="Things in the studio" className="absolute inset-0">
            {hotspots.map((h) => (
              <button
                key={h.id}
                type="button"
                aria-label={h.label}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHov(h.id)}
                onPointerLeave={() => setHov(null)}
                onFocus={() => setHov(h.id)}
                onBlur={() => setHov(null)}
                onClick={() => activate(h.id)}
                className="absolute cursor-pointer rounded-sm outline-none"
                style={{ left: (h.r.x - 2) * s, top: (h.r.y - 2) * s, width: (h.r.w + 4) * s, height: (h.r.h + 4) * s }}
              />
            ))}
          </nav>
        )}

        {/* labels: on hover, or all of them at the start / with the ? button */}
        {layout &&
          hotspots
            .filter((h) =>
              showLabels
                ? (!h.id.startsWith('jar:') || h.id === 'jar:0') &&
                  h.id !== 'curtainR' && h.id !== 'curtainL' &&
                  !(layout.portrait && ['poster', 'photo', 'lamp', 'radio', 'window', 'piggy', 'banner'].includes(h.id))
                : h.id === hover
            )
            .map((h) => (
              <div
                key={`l-${h.id}`}
                className="pointer-events-none absolute z-10 -translate-x-1/2 whitespace-nowrap px-label"
                style={{ left: Math.min(layout.W * s - 95, Math.max(95, (h.r.x + h.r.w / 2) * s)), top: Math.max(4, (h.r.y - 4) * s - 22) }}
              >
                {h.id === 'jar:0' && showLabels ? 'jars · my experiments' : h.label}
              </div>
            ))}

        {/* radio speech bubble */}
        <AnimatePresence>
          {joke && layout && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="px-box absolute z-20 max-w-[260px] p-3 text-xs leading-relaxed"
              style={{
                left: Math.min(layout.W * s - 276, Math.max(8, (layout.hot.radio.x + 8) * s - 200)),
                bottom: (layout.H - layout.hot.radio.y) * s + 16
              }}
            >
              <button
                type="button"
                onClick={closeRadio}
                aria-label="Turn the radio off"
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center font-pixel text-xl leading-none text-paper/80 hover:bg-white/10 hover:text-paper"
              >
                ×
              </button>
              <span className="font-pixel text-[10px] text-[#ffc46b]">dad jokes radio</span>
              <p className="mt-1 pr-6">{joke === '…' ? 'tuning…' : joke.slice(0, jokeShown)}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* corner title */}
      <header className="pointer-events-none absolute left-3 top-4 z-30 bg-[#2a1d1f]/75 px-2.5 py-1.5 sm:left-5 sm:top-5">
        <h1 className="font-pixel text-base leading-none text-paper drop-shadow-[2px_2px_0_#000] sm:text-xl">
          francis&apos;s studio
        </h1>
        <p className="mt-1.5 font-mono text-[10px] text-paper/60 sm:text-[11px]">
          {clock ? `toronto ${String(clock.h).padStart(2, '0')}:${String(clock.m).padStart(2, '0')}` : 'toronto'}
          {weather ? ` · ${weather.temp}°C ${WEATHER_WORDS[weather.kind]}` : ''}
        </p>
      </header>

      <div className="absolute right-3 top-4 z-30 flex gap-2 sm:right-5 sm:top-5">
        <button
          type="button"
          onClick={() => setShowLabels((v) => !v)}
          className="px-btn"
          aria-label="Show what everything is"
          aria-pressed={showLabels}
        >
          ?
        </button>
        <button type="button" onClick={() => activate('door')} className="px-btn">
          contact
        </button>
      </div>

      {/* first-visit hint */}
      <AnimatePresence>
        {intro && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ delay: 0.4 }}
            className="absolute inset-x-0 top-[22%] z-30 flex justify-center px-4 sm:top-[30%]"
          >
            <div className="px-box max-w-sm p-4 text-center">
              <p className="font-pixel text-lg text-paper">hi, come in.</p>
              <p className="mt-1 text-xs text-paper/70">software developer by day, AI tinkerer by night.</p>
              <p className="mt-1 text-xs text-paper/70">tap anything that looks interesting.</p>
              <div className="mt-3 flex justify-center gap-2">
                <button type="button" onClick={togglePlay} className="px-btn px-btn-lime">
                  ▶ play my music
                </button>
                <button type="button" onClick={() => setIntro(false)} className="px-btn">
                  look around
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* now playing */}
      <div className="absolute bottom-3 left-3 z-30 sm:bottom-5 sm:left-5">
        <div className="px-box flex items-center gap-3 py-2 pl-2 pr-3">
          <button type="button" onClick={togglePlay} className="px-btn px-btn-lime h-8 w-8 p-0" aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? '❚❚' : '▶'}
          </button>
          <button type="button" onClick={() => activate('guitar')} className="min-w-0 text-left" aria-label="Open the song list">
            <p className="max-w-[44vw] truncate font-pixel text-xs text-paper sm:max-w-[220px]">{track.title}</p>
            <p className="max-w-[44vw] truncate font-mono text-[10px] text-paper/55 sm:max-w-[220px]">{track.artist}</p>
          </button>
          <button type="button" onClick={() => void playTrack(nextShuffled())} className="px-btn h-8 px-2" aria-label="Next song">
            ▶▶
          </button>
        </div>
        <div className="mx-1 mt-1 h-[3px] bg-paper/10">
          <div className="h-full bg-[#ffc46b]" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>

      {/* panels */}
      <AnimatePresence>
        {panel && (
          <>
            <motion.div
              key="scrim"
              className="absolute inset-0 z-40 bg-black/30 sm:bg-black/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPanel(null)}
            />
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className={`px-box absolute inset-x-2 bottom-2 z-50 max-h-[80dvh] overflow-y-auto p-5 sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-1/2 sm:max-h-[86dvh] ${panel === 'monitor' ? 'sm:w-[460px]' : 'sm:w-[400px]'} sm:-translate-y-1/2`}
            >
              <button
                type="button"
                onClick={() => setPanel(null)}
                className="px-btn absolute right-3 top-3 h-7 w-7 p-0"
                aria-label="Close"
              >
                ✕
              </button>
              <PanelBody
                id={panel}
                trackIdx={trackIdx}
                playing={playing}
                onPlay={(i) => void playTrack(i)}
                onPause={() => audioRef.current?.pause()}
                clock={clock}
                weather={weather}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {hovered && <span className="sr-only" aria-live="polite">{hovered.label}</span>}
      {!lampOn && <span className="sr-only" aria-live="polite">lamp off</span>}
    </main>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className="border border-paper/15 px-1.5 py-0.5 font-mono text-[10px] text-paper/70">
          {t}
        </span>
      ))}
    </div>
  )
}

function Links({ items }: { items: { label: string; href: string }[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target={l.href.startsWith('/') ? undefined : '_blank'}
          rel="noreferrer"
          className="px-btn"
        >
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}

const CLIP_MS = 10000

function AggieWatch() {
  const [view, setView] = useState<'watch' | 'log' | 'paintings'>('watch')
  const [i, setI] = useState(0)
  const [tick, setTick] = useState(0)
  const [ready, setReady] = useState('') // which clip (and tap) has finished loading
  const clips = aggie.clips
  const clip = clips[i]
  const playing = ready === `${i}:${tick}`

  // each clip is a 10-second loop: once it has loaded and played through, go on to the next
  useEffect(() => {
    if (view !== 'watch' || !playing) return
    const id = setTimeout(() => setI((v) => (v + 1) % clips.length), CLIP_MS)
    return () => clearTimeout(id)
  }, [playing, view, clips.length])

  // warm the next clip so it starts at once
  useEffect(() => {
    const img = new Image()
    img.src = clips[(i + 1) % clips.length].src
  }, [i, clips])

  const go = (d: number) => {
    setI((v) => (v + d + clips.length) % clips.length)
    setTick((t) => t + 1)
  }

  return (
    <div className="mt-3">
      <div className="flex gap-1.5" role="tablist" aria-label="How to watch Aggie">
        {(['watch', 'log'] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={view === v || (v === 'watch' && view === 'paintings')}
            onClick={() => setView(v)}
            className={`px-btn h-7 px-2.5 text-xs ${view === v || (v === 'watch' && view === 'paintings') ? 'px-btn-lime' : ''}`}
          >
            {v === 'watch' ? '▶ watch her' : '>_ her log'}
          </button>
        ))}
      </div>
      {view === 'watch' ? (
        <div className="mt-2.5">
          <div className="relative border-2 border-black/60 bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={clip.src}
              src={clip.src}
              alt={`Aggie: ${clip.title}`}
              width={480}
              height={360}
              className="block aspect-[4/3] w-full"
              style={{ imageRendering: 'pixelated' }}
              onLoad={() => setReady(`${i}:${tick}`)}
              onError={() => setReady(`${i}:${tick}`)}
            />
            <span className="absolute left-2 top-2 bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-signal">● real recording</span>
            {/* how long until the next clip */}
            {playing && (
              <span
                key={`${i}:${tick}`}
                aria-hidden
                className="clip-progress absolute bottom-0 left-0 h-[3px] bg-signal/80"
                style={{ animationDuration: `${CLIP_MS}ms` }}
              />
            )}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" onClick={() => go(-1)} className="px-btn h-7 w-8 p-0" aria-label="Previous clip">
              ◀
            </button>
            <div className="flex flex-1 justify-center gap-1.5">
              {clips.map((c, k) => (
                <button
                  key={c.src}
                  type="button"
                  onClick={() => {
                    setI(k)
                    setTick((t) => t + 1)
                  }}
                  aria-label={`Clip ${k + 1}: ${c.title}`}
                  className={`h-2 w-2 ${k === i ? 'bg-signal' : 'bg-paper/25 hover:bg-paper/50'}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => go(1)} className="px-btn h-7 w-8 p-0" aria-label="Next clip">
              ▶
            </button>
          </div>
          <h3 className="mt-2 font-pixel text-lg leading-tight">{clip.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-paper/80">{clip.text}</p>
          {clip.quote && (
            <p className="mt-1.5 text-sm text-paper/65">
              {clip.by}: <span className="italic">&ldquo;{clip.quote}&rdquo;</span>
            </p>
          )}
          {clip.gallery && (
            <button type="button" onClick={() => setView('paintings')} className="px-btn px-btn-lime mt-2.5 h-8 px-3 text-xs">
              🖼 See her paintings
            </button>
          )}
        </div>
      ) : view === 'paintings' ? (
        <AggiePaintings onBack={() => setView('watch')} />
      ) : (
        <AggieLog />
      )}
    </div>
  )
}

function AggiePaintings({ onBack }: { onBack: () => void }) {
  const themes = aggie.paintingThemes
  const [t, setT] = useState(0)
  const [k, setK] = useState(0)
  const theme = themes[t]
  const list = theme.paintings
  const p = list[k]
  const go = (d: number) => setK((v) => (v + d + list.length) % list.length)
  return (
    <div className="mt-2.5">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="px-btn h-7 px-2.5 text-xs">
          ◀ back to the clips
        </button>
        <span className="font-mono text-[10px] text-paper/50">themes she keeps painting</span>
      </div>
      <div className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Painting themes">
        {themes.map((th, j) => (
          <button
            key={th.name}
            type="button"
            role="tab"
            aria-selected={j === t}
            onClick={() => {
              setT(j)
              setK(0)
            }}
            className={`px-btn h-7 shrink-0 px-2 text-[11px] ${j === t ? 'px-btn-lime' : ''}`}
          >
            {th.name}
          </button>
        ))}
      </div>
      <div className="mt-2 border-l-2 border-signal/60 pl-2.5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-signal">{theme.count}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-paper/75">{theme.note}</p>
      </div>
      <div className="mt-2.5 border-2 border-black/60 bg-[#1a1530] p-3">
        <div className="mx-auto w-full max-w-[300px] border-4 border-[#8a5a2b] bg-[#5c3a1a] p-1.5 shadow-[0_4px_0_#000]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={p.src}
            src={p.src}
            alt={`Aggie's painting: ${p.title}`}
            width={384}
            height={384}
            className="block aspect-square w-full"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" onClick={() => go(-1)} className="px-btn h-7 w-8 p-0" aria-label="Previous painting">
          ◀
        </button>
        <div className="flex flex-1 items-center justify-center gap-1.5">
          {list.map((x, j) => (
            <button
              key={x.src}
              type="button"
              onClick={() => setK(j)}
              aria-label={`Painting ${j + 1}: ${x.title}`}
              className={`h-2 w-2 ${j === k ? 'bg-signal' : 'bg-paper/25 hover:bg-paper/50'}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} className="px-btn h-7 w-8 p-0" aria-label="Next painting">
          ▶
        </button>
      </div>
      <h3 className="mt-2 font-pixel text-lg leading-tight">{p.title}</h3>
      <p className="mt-0.5 font-mono text-[10px] text-paper/50">
        painting #{p.number} · {p.date} · {p.grid} pixels
      </p>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-signal">what she painted, in her words</p>
      <p className="mt-0.5 text-sm leading-relaxed text-paper/85">&ldquo;{p.about}&rdquo;</p>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-signal">what inspired it</p>
      <p className="mt-0.5 text-sm leading-relaxed text-paper/85">&ldquo;{p.why}&rdquo;</p>
      <p className="mt-3 text-xs leading-relaxed text-paper/50">
        She paints in her free time, whenever she feels like it: pixel by pixel, from a palette she picks herself. About 260
        paintings so far; these are a few from each theme.
      </p>
    </div>
  )
}

function AggieLog() {
  const [n, setN] = useState(3)
  useEffect(() => {
    const id = setInterval(() => setN((v) => v + 1), 1800)
    return () => clearInterval(id)
  }, [])
  const lines = Array.from({ length: 4 }, (_, k) => aggie.log[(n - 3 + k) % aggie.log.length])
  return (
    <div className="mt-4 bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-signal">
      {lines.map((l, k) => (
        <p key={`${n}-${k}`} className={k === 3 ? 'log-line' : 'opacity-60'}>
          <span className="text-paper/40">aggie&gt;</span> {l}
        </p>
      ))}
    </div>
  )
}

// the piggy bank: today's Bitcoin price, fetched fresh each time it opens
function BitcoinPanel() {
  const [btc, setBtc] = useState<{ usd: number; change?: number; at: Date } | null | 'error'>(null)
  useEffect(() => {
    let live = true
    const load = async () => {
      try {
        const r = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true')
        const d = await r.json()
        if (!d.bitcoin?.usd) throw new Error('no price')
        if (live) setBtc({ usd: d.bitcoin.usd, change: d.bitcoin.usd_24h_change, at: new Date() })
      } catch {
        try {
          const r = await fetch('https://api.coinbase.com/v2/prices/BTC-USD/spot')
          const d = await r.json()
          if (live) setBtc({ usd: Number(d.data.amount), at: new Date() })
        } catch {
          if (live) setBtc('error')
        }
      }
    }
    void load()
    return () => { live = false }
  }, [])
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-[#f0b52c]">piggy bank</p>
      <h2 className="mt-1 pr-8 font-pixel text-2xl">Bitcoin right now</h2>
      <div className="mt-4 border-2 border-black/60 bg-black/40 p-4 text-center">
        {btc === null ? (
          <p className="font-pixel text-lg text-paper/60">counting coins…</p>
        ) : btc === 'error' ? (
          <p className="text-sm text-paper/70">The price feed didn&apos;t answer. Try again in a minute.</p>
        ) : (
          <>
            <p className="font-pixel text-4xl text-[#f0b52c]">
              ${btc.usd.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              <span className="ml-1 font-mono text-xs text-paper/50">USD</span>
            </p>
            {typeof btc.change === 'number' && (
              <p className={`mt-1 font-mono text-xs ${btc.change >= 0 ? 'text-signal' : 'text-[#ff7a6a]'}`}>
                {btc.change >= 0 ? '▲' : '▼'} {Math.abs(btc.change).toFixed(2)}% in the last 24 hours
              </p>
            )}
            <p className="mt-2 font-mono text-[10px] text-paper/40">
              1 BTC · checked at {btc.at.toLocaleTimeString('en-CA', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-paper/75">
        A little piggy bank for the coin I find most interesting. I just like checking in on it. Not financial advice.
      </p>
    </div>
  )
}

function PanelBody({
  id,
  trackIdx,
  playing,
  onPlay,
  onPause,
  clock,
  weather
}: {
  id: PanelId
  trackIdx: number
  playing: boolean
  onPlay: (i: number) => void
  onPause: () => void
  clock: { h: number; m: number } | null
  weather: { temp: number; kind: Env['weather'] } | null
}) {
  const [copied, setCopied] = useState(false)
  const [email, setEmail] = useState<string | null>(null)

  if (id.startsWith('jar:')) {
    const j = jars[Number(id.slice(4))]
    return (
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: j.color }}>
          jar · {j.status}
        </p>
        <h2 className="mt-1 pr-8 font-pixel text-2xl leading-tight">{j.name}</h2>
        <p className="font-mono text-[11px] text-paper/50">{j.kind}</p>
        <p className="mt-3 text-sm leading-relaxed text-paper/85">{j.story}</p>
        <Tags items={j.stack} />
        {j.links && <Links items={j.links} />}
      </div>
    )
  }

  switch (id) {
    case 'monitor':
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-signal">● running</p>
          <h2 className="mt-1 font-pixel text-2xl">{aggie.name}</h2>
          <p className="font-mono text-[11px] text-paper/50">{aggie.kind}</p>
          <div className="mt-3 flex gap-3 border-2 border-paper/10 bg-[#f1d9c4]/[0.06] p-3">
            <div className="flex h-[92px] w-[60px] flex-none items-end justify-center border-2 border-black/50 bg-[#e8d3b0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/aggie/bunny.png" alt="Aggie as a pixel bunny" width={52} height={109} className="h-[84px] w-auto" style={{ imageRendering: 'pixelated' }} />
            </div>
            <p className="text-[13px] leading-relaxed text-paper/85">{aggie.story}</p>
          </div>
          <p className="mt-3 font-mono text-[11px] text-paper/50">{aggie.watchNote}</p>
          <AggieWatch />
          <details className="group mt-4 border-t-2 border-paper/10 pt-3">
            <summary className="flex cursor-pointer list-none items-center justify-between font-pixel text-sm text-paper/70 hover:text-paper">
              How she works
              <span className="font-mono text-xs transition-transform group-open:rotate-90">▶</span>
            </summary>
            <p className="mt-2 text-[13px] leading-relaxed text-paper/75">{aggie.how}</p>
            <Tags items={aggie.stack} />
          </details>
        </div>
      )
    case 'arcade':
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#b38cff]">insert coin</p>
          <h2 className="mt-1 pr-8 font-pixel text-2xl">The arcade</h2>
          <p className="mt-2 text-sm leading-relaxed text-paper/80">{arcade.intro}</p>
          <ul className="mt-4 space-y-3">
            {arcade.games.map((g) => (
              <li key={g.id}>
                <a
                  href={g.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex gap-3 border-2 border-paper/10 bg-black/25 p-2 transition-colors hover:border-[#b38cff]/60 hover:bg-black/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.img} alt="" width={84} height={150} className="h-[118px] w-[66px] flex-none object-cover object-top" />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-pixel text-lg leading-tight">{g.name}</span>
                      <span className="font-mono text-[10px] text-paper/40">{g.year}</span>
                    </span>
                    <span className="mt-1 text-[13px] leading-snug text-paper/75">{g.text}</span>
                    <span className="mt-auto pt-2 font-pixel text-sm text-[#ffc46b] group-hover:underline">Play ↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'poster':
      return (
        <div>
          <div className="flex items-center gap-3 pr-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroData.profileImage.src} alt="Francis Victa" className="h-14 w-14 border-2 border-paper/20 object-cover" />
            <h2 className="font-pixel text-2xl leading-tight">{about.hello}</h2>
          </div>
          {about.lines.map((l) => (
            <p key={l} className="mt-3 text-sm leading-relaxed text-paper/85">{l}</p>
          ))}
          <Links items={[{ label: 'LinkedIn', href: door.links[0].href }, { label: 'GitHub', href: door.links[1].href }]} />
        </div>
      )
    case 'guitar': {
      const groups = (['Never the Strangers', 'Banana Nation', 'Francis Victa'] as const).filter((g) => tracks.some((t) => t.artist === g))
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-heat">the guitar · shuffle on</p>
          <h2 className="mt-1 pr-8 font-pixel text-2xl">{band.name}</h2>
          <p className="mt-3 text-sm leading-relaxed text-paper/85">{band.story}</p>
          {groups.map((g) => (
            <div key={g} className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper/45">{g === 'Francis Victa' ? 'solo demos' : g}</p>
              <ul className="mt-1.5 space-y-1">
                {tracks.map((t, i) =>
                  t.artist !== g ? null : (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => (i === trackIdx && playing ? onPause() : onPlay(i))}
                        className={`flex w-full items-center gap-3 px-2 py-1.5 text-left text-sm transition-colors hover:bg-paper/10 ${
                          i === trackIdx ? 'bg-paper/10 text-signal' : 'text-paper/85'
                        }`}
                      >
                        <span className="w-4 font-mono text-[11px]">{i === trackIdx && playing ? '❚❚' : '▶'}</span>
                        <span className="flex-1 truncate">{t.title}</span>
                        {t.note && <span className="font-mono text-[10px] text-paper/40">{t.note}</span>}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
          <Links items={band.links} />
        </div>
      )
    }
    case 'window':
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-cool">outside</p>
          <h2 className="mt-1 font-pixel text-2xl">Toronto, right now</h2>
          <p className="mt-3 text-sm leading-relaxed text-paper/85">
            {clock ? `It's ${String(clock.h).padStart(2, '0')}:${String(clock.m).padStart(2, '0')} here` : 'Checking the time'}
            {weather ? ` and ${weather.temp}°C, ${WEATHER_WORDS[weather.kind]}.` : '.'} The window shows the real sky: it gets
            dark when Toronto does, and it snows when it snows.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-paper/60">Weather from Open-Meteo. The CN Tower is to scale, emotionally.</p>
        </div>
      )
    case 'calendar': {
      const n = torontoNow()
      const q = quoteForDay(dayOfYear(n.year, n.month, n.day))
      const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#ff8a7a]">quote of the day</p>
          <h2 className="mt-1 pr-8 font-pixel text-2xl">{date}</h2>
          <blockquote className="mt-4 border-l-4 border-[#d9453a] pl-3">
            <p className="font-serif text-xl italic leading-snug text-paper">&ldquo;{q.text}&rdquo;</p>
            <footer className="mt-2 font-mono text-xs text-paper/60">{q.by}</footer>
          </blockquote>
          <p className="mt-4 text-xs leading-relaxed text-paper/50">
            A new one every day of the year: Stoics, old philosophers, scientists and writers.
          </p>
        </div>
      )
    }
    case 'piggy':
      return <BitcoinPanel />
    case 'banner':
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#ff8fa8]">giving back</p>
          <h2 className="mt-1 pr-8 font-pixel text-2xl">{giving.name}</h2>
          {giving.lines.map((l) => (
            <p key={l} className="mt-3 text-sm leading-relaxed text-paper/85">{l}</p>
          ))}
          <ul className="mt-3 space-y-1.5 text-sm text-paper/80">
            {giving.did.map((d) => (
              <li key={d} className="flex gap-2"><span className="text-[#ff8fa8]">♥</span><span>{d}</span></li>
            ))}
          </ul>
          <Tags items={giving.stack} />
          <Links items={giving.links} />
        </div>
      )
    case 'photo':
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#f4b6c2]">a website I built</p>
          <h2 className="mt-1 pr-8 font-pixel text-2xl">{photoWall.name}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoWall.img} alt={photoWall.alt} width={1904} height={1080} className="mt-3 w-full border-2 border-black/60" />
          <p className="mt-3 text-sm leading-relaxed text-paper/85">{photoWall.story}</p>
          <Tags items={photoWall.stack} />
          <Links items={photoWall.links} />
        </div>
      )
    case 'door':
      return (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50">the boring version</p>
          <h2 className="mt-1 pr-8 font-pixel text-2xl">Let&apos;s build something <span className="text-heat">interesting.</span></h2>
          <p className="mt-3 text-sm leading-relaxed text-paper/85">
            The job history and certifications are on my <a href="/resume" className="text-heat underline">résumé</a> and LinkedIn. Here&apos;s how to reach me.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a href={door.links[0].href} target="_blank" rel="noreferrer me" className="px-btn px-btn-lime">
              message me on LinkedIn ↗
            </a>
            {email ? (
              <a href={`mailto:${email}`} className="px-btn truncate">
                {email}
              </a>
            ) : (
              <button type="button" className="px-btn" onClick={() => setEmail(revealEmail())}>
                show email
              </button>
            )}
            <button
              type="button"
              className="px-btn"
              onClick={() => {
                void navigator.clipboard.writeText(revealEmail())
                setCopied(true)
                setTimeout(() => setCopied(false), 1600)
              }}
            >
              {copied ? 'copied' : 'copy email'}
            </button>
          </div>
          <Links items={door.links.slice(1)} />
        </div>
      )
    default:
      return null
  }
}
