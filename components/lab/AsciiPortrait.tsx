'use client'

import { useEffect, useRef, useState } from 'react'

const RAMP = ' .`:-=+*cox#%@'
const NOISE = '01<>/\\|{}[]$#@%&*+=?'

interface AsciiPortraitProps {
  src: string
  alt: string
  cols?: number
}

// Renders a photo as ASCII that "decodes" in on load; hover shows the real photo.
export function AsciiPortrait({ src, alt, cols = 72 }: AsciiPortraitProps) {
  const preRef = useRef<HTMLPreElement>(null)
  const [reveal, setReveal] = useState(false)

  useEffect(() => {
    let raf = 0
    let cancelled = false
    const img = new Image()
    img.src = src
    img.onload = () => {
      if (cancelled) return
      const rows = Math.round(cols * (img.height / img.width) * 0.6)
      const canvas = document.createElement('canvas')
      canvas.width = cols
      canvas.height = rows
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.drawImage(img, 0, 0, cols, rows)
      const { data } = ctx.getImageData(0, 0, cols, rows)

      const n = cols * rows
      const lum = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        lum[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255
      }

      // Background removal: flood-fill from the top edge and the upper side edges,
      // stepping only between similar neighbouring colours, so a gradient wall is
      // swallowed but the fill stops at the hair, face and shoulders.
      const STEP = 13
      const isBg = new Uint8Array(n)
      const queue: number[] = []
      const dist = (a: number, b: number) =>
        Math.hypot(data[a * 4] - data[b * 4], data[a * 4 + 1] - data[b * 4 + 1], data[a * 4 + 2] - data[b * 4 + 2])
      const seed = (i: number) => {
        if (!isBg[i]) {
          isBg[i] = 1
          queue.push(i)
        }
      }
      for (let x = 0; x < cols; x++) seed(x)
      for (let y = 0; y < rows * 0.55; y++) {
        seed(y * cols)
        seed(y * cols + cols - 1)
      }
      while (queue.length) {
        const i = queue.pop() as number
        const x = i % cols
        const y = (i / cols) | 0
        const next = [x > 0 ? i - 1 : -1, x < cols - 1 ? i + 1 : -1, y > 0 ? i - cols : -1, y < rows - 1 ? i + cols : -1]
        for (const j of next) {
          // The wall is warm grey; a bluish pixel means we've reached the shirt.
          const bluish = data[j * 4 + 2] - data[j * 4] > 4
          if (j >= 0 && !isBg[j] && !bluish && dist(i, j) < STEP) {
            isBg[j] = 1
            queue.push(j)
          }
        }
      }

      // Contrast stretch over the person only.
      let min = 1
      let max = 0
      for (let i = 0; i < n; i++) {
        if (!isBg[i]) {
          min = Math.min(min, lum[i])
          max = Math.max(max, lum[i])
        }
      }
      const target = Array.from(lum, (l, i) => {
        if (isBg[i]) return ' '
        const v = Math.min(1, Math.max(0, (l - min) / (max - min || 1)))
        // Foreground never goes fully blank, so dark hair still shows as faint dots.
        return RAMP[1 + Math.round(Math.pow(v, 0.85) * (RAMP.length - 2))]
      })

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const render = (settled: number) => {
        let out = ''
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const i = y * cols + x
            const ch = target[i]
            // Characters settle in a diagonal sweep; unsettled ones show noise.
            const order = (x / cols) * 0.5 + (y / rows) * 0.5
            out += order <= settled || ch === ' ' ? ch : NOISE[(Math.random() * NOISE.length) | 0]
          }
          out += '\n'
        }
        if (preRef.current) preRef.current.textContent = out
      }

      if (reduce) {
        render(1)
        return
      }
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1600)
        render(t * 1.05)
        if (t < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [src, cols])

  return (
    <div
      className="group relative corner-ticks lab-card overflow-hidden scan-beam select-none"
      onMouseEnter={() => setReveal(true)}
      onMouseLeave={() => setReveal(false)}
      onClick={() => setReveal((r) => !r)}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-line font-mono text-[10px] text-paper/45">
        <span>portrait.png → ascii</span>
        <span className="text-signal/80">{reveal ? 'mode: human' : 'mode: machine'}</span>
      </div>
      <div className="relative aspect-square" style={{ containerType: 'inline-size' }}>
        <pre
          ref={preRef}
          aria-hidden="true"
          className={`absolute inset-0 flex items-center justify-center m-0 font-mono text-signal leading-[1] tracking-[0.02em] transition-opacity duration-500 ${
            reveal ? 'opacity-0' : 'opacity-90'
          }`}
          style={{ fontSize: `calc(100cqw / ${(cols * 0.6 + 2).toFixed(1)})` }}
        />
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${reveal ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute inset-0 scanlines pointer-events-none opacity-60" />
      </div>
      <div className="px-3 py-2 border-t border-line font-mono text-[10px] text-paper/40 flex justify-between">
        <span>hover or tap: human mode</span>
        <span>{cols} cols · {RAMP.length} glyphs</span>
      </div>
    </div>
  )
}
