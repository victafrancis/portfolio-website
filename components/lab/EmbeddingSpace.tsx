'use client'

import { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { techStackGroups, usingNow } from '@/lib/data/tech-stack'
import { SectionHeader, Human } from './SectionHeader'

const W = 1000
const H = 560

// Hand-placed cluster centres: related groups sit near each other, like a real embedding.
const LAYOUT: Record<string, { x: number; y: number; color: string }> = {
  'Web / Software': { x: 210, y: 215, color: '#5cc8ff' },
  Database: { x: 460, y: 125, color: '#3ddc97' },
  'Cloud / AWS': { x: 745, y: 160, color: '#ffa14a' },
  'Architecture & Workflow': { x: 540, y: 345, color: '#b18cff' },
  'Data / ML / Analytics': { x: 285, y: 440, color: '#ffd34d' },
  'AI / Agents': { x: 810, y: 405, color: '#c6ff3d' }
}

function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

interface Point {
  key: string
  label: string
  group: string
  x: number
  y: number
  color: string
}

export function EmbeddingSpace() {
  const [active, setActive] = useState<string>('AI / Agents')
  const [probe, setProbe] = useState<{ x: number; y: number; p: Point; sim: number } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const points = useMemo<Point[]>(() => {
    const out: Point[] = []
    techStackGroups.forEach((g, gi) => {
      const c = LAYOUT[g.label] ?? { x: W / 2, y: H / 2, color: '#ecebe4' }
      // The selected cluster "zooms" open so its labels have room.
      const spread = g.label === active ? 1.6 : 1
      g.items.forEach((item, i) => {
        // Phyllotaxis spiral + jitter: evenly spread but organic.
        const a = i * 2.39996 + gi
        const r = (17 * Math.sqrt(i + 1.2) + rand(gi * 100 + i) * 10) * spread
        out.push({
          key: `${g.label}-${item}`,
          label: item,
          group: g.label,
          x: Math.round(Math.min(W - 12, Math.max(12, c.x + Math.cos(a) * r * 1.35)) * 10) / 10,
          y: Math.round(Math.min(H - 14, Math.max(14, c.y + Math.sin(a) * r * 0.95)) * 10) / 10,
          color: c.color
        })
      })
    })
    return out
  }, [active])

  // Greedy label placement for the selected cluster: try right, left, above, below;
  // labels that would collide are left for the hover probe to reveal.
  const labels = useMemo(() => {
    const placed: { x: number; y: number; w: number; h: number }[] = []
    const result = new Map<string, { x: number; y: number; anchor: 'start' | 'end' | 'middle' }>()
    const mine = points.filter((p) => p.group === active)
    for (const p of mine) placed.push({ x: p.x - 5, y: p.y - 5, w: 10, h: 10 })
    for (const p of mine) {
      const w = p.label.length * 7.6 + 4
      const h = 15
      const options: { x: number; y: number; anchor: 'start' | 'end' | 'middle'; box: { x: number; y: number; w: number; h: number } }[] = [
        { x: p.x + 8, y: p.y + 4, anchor: 'start', box: { x: p.x + 7, y: p.y - 8, w, h } },
        { x: p.x - 8, y: p.y + 4, anchor: 'end', box: { x: p.x - 7 - w, y: p.y - 8, w, h } },
        { x: p.x, y: p.y - 10, anchor: 'middle', box: { x: p.x - w / 2, y: p.y - 22, w, h } },
        { x: p.x, y: p.y + 19, anchor: 'middle', box: { x: p.x - w / 2, y: p.y + 7, w, h } }
      ]
      const fit = options.find(
        (o) =>
          o.box.x > 0 &&
          o.box.x + o.box.w < W &&
          o.box.y > 0 &&
          o.box.y + o.box.h < H &&
          !placed.some((b) => o.box.x < b.x + b.w && o.box.x + o.box.w > b.x && o.box.y < b.y + b.h && o.box.y + o.box.h > b.y)
      )
      if (fit) {
        placed.push(fit.box)
        result.set(p.key, { x: fit.x, y: fit.y, anchor: fit.anchor })
      }
    }
    return result
  }, [points, active])

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * W
    const y = ((e.clientY - rect.top) / rect.height) * H
    let best = points[0]
    let bd = Infinity
    for (const p of points) {
      const d = Math.hypot(p.x - x, p.y - y)
      if (d < bd) {
        bd = d
        best = p
      }
    }
    setProbe({ x, y, p: best, sim: Math.max(0, 1 - bd / 450) })
  }

  const activeGroup = techStackGroups.find((g) => g.label === active)

  return (
    <section id="embeddings" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <SectionHeader
          index="04"
          kicker="skills.embed()"
          title={
            <>
              My skills in <Human>latent space</Human>
            </>
          }
          note="solid dots are what I use now, hollow ones I've used before. move your cursor to run a nearest-neighbour search."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lab-card corner-ticks overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5 font-mono text-[11px] text-paper/45">
            <span>t-SNE-ish projection · {points.length} vectors · dim 2</span>
            <span className="tabular-nums min-h-[1em]">
              {probe ? (
                <>
                  nearest: <span style={{ color: probe.p.color }}>{probe.p.label}</span> · cos_sim=
                  <span className="text-paper/80">{probe.sim.toFixed(3)}</span>
                </>
              ) : (
                'hover the plot'
              )}
            </span>
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto block touch-none"
            onPointerMove={onMove}
            onPointerLeave={() => setProbe(null)}
            onPointerDown={(e) => {
              onMove(e)
            }}
            role="img"
            aria-label="Scatter plot of skills grouped into clusters"
          >
            <defs>
              <radialGradient id="glow">
                <stop offset="0%" stopColor="#c6ff3d" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#c6ff3d" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* axes ticks */}
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i} opacity={0.25}>
                <line x1={(W / 10) * i} y1={H - 6} x2={(W / 10) * i} y2={H} stroke="#ecebe4" />
                <line x1={0} y1={(H / 10) * i} x2={6} y2={(H / 10) * i} stroke="#ecebe4" />
              </g>
            ))}

            {/* cluster halos + edges */}
            {Object.entries(LAYOUT).map(([label, c]) => {
              const on = label === active
              return (
                <g key={label}>
                  <ellipse cx={c.x} cy={c.y} rx={on ? 190 : 120} ry={on ? 130 : 88} fill={c.color} opacity={on ? 0.06 : 0.025} />
                </g>
              )
            })}
            {points.map((p) => {
              const c = LAYOUT[p.group]
              const on = p.group === active
              return (
                <line
                  key={`e-${p.key}`}
                  x1={c.x}
                  y1={c.y}
                  x2={p.x}
                  y2={p.y}
                  stroke={p.color}
                  strokeWidth={0.6}
                  opacity={on ? 0.35 : 0.08}
                  style={{ transition: 'opacity .4s' }}
                />
              )
            })}

            {/* probe line */}
            {probe ? (
              <g pointerEvents="none">
                <line x1={probe.x} y1={probe.y} x2={probe.p.x} y2={probe.p.y} stroke="#ecebe4" strokeDasharray="3 4" opacity={0.6} />
                <circle cx={probe.x} cy={probe.y} r={4} fill="none" stroke="#ecebe4" opacity={0.7} />
                <circle cx={probe.p.x} cy={probe.p.y} r={11} fill="none" stroke={probe.p.color} />
              </g>
            ) : null}

            {/* points */}
            {points.map((p) => {
              const on = p.group === active
              const lab = on ? labels.get(p.key) : undefined
              return (
                <g key={p.key} style={{ transition: 'opacity .4s' }} opacity={(on ? 1 : 0.5) * (usingNow.has(p.label) ? 1 : 0.55)}>
                  {usingNow.has(p.label) ? (
                    <circle cx={p.x} cy={p.y} r={on ? 4.5 : 3.2} fill={p.color} />
                  ) : (
                    <circle cx={p.x} cy={p.y} r={on ? 3.8 : 2.8} fill="none" stroke={p.color} strokeWidth={1.4} />
                  )}
                  {lab ? (
                    <text
                      x={lab.x}
                      y={lab.y}
                      textAnchor={lab.anchor}
                      fontSize={12.5}
                      fontFamily="var(--font-geist-mono), monospace"
                      fill="#ecebe4"
                      opacity={0.85}
                      paintOrder="stroke"
                      stroke="#07080a"
                      strokeWidth={4}
                    >
                      {p.label}
                    </text>
                  ) : null}
                </g>
              )
            })}

            {/* the probe's nearest neighbour, always on top */}
            {probe ? (
              <text
                x={probe.p.x + (probe.p.x > W - 160 ? -16 : 16)}
                y={probe.p.y - 12}
                textAnchor={probe.p.x > W - 160 ? 'end' : 'start'}
                fontSize={16}
                fontFamily="var(--font-geist-mono), monospace"
                fill="#ffffff"
                paintOrder="stroke"
                stroke="#07080a"
                strokeWidth={5}
                pointerEvents="none"
              >
                {probe.p.label}
              </text>
            ) : null}

            {/* cluster labels */}
            {Object.entries(LAYOUT).map(([label, c]) => (
              <text
                key={`l-${label}`}
                x={c.x}
                y={Math.max(20, c.y - (label === active ? 138 : 104))}
                textAnchor="middle"
                fontSize={13}
                fontFamily="var(--font-geist-mono), monospace"
                letterSpacing="0.12em"
                fill={c.color}
                opacity={label === active ? 1 : 0.6}
                style={{ textTransform: 'uppercase', cursor: 'pointer', transition: 'all .4s' }}
                onClick={() => setActive(label)}
              >
                {label}
              </text>
            ))}
          </svg>

          <div className="border-t border-line p-4 md:p-5">
            <div className="flex gap-2 overflow-x-auto no-scrollbar font-mono text-[11px]">
              {techStackGroups.map((g) => {
                const c = LAYOUT[g.label]
                const on = g.label === active
                return (
                  <button
                    key={g.label}
                    onClick={() => setActive(g.label)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 transition-colors ${
                      on ? 'border-paper/40 text-paper' : 'border-line text-paper/50 hover:text-paper'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: c?.color }} />
                    {g.label.toLowerCase()}
                  </button>
                )
              })}
            </div>
            {activeGroup ? (
              <div className="mt-4 space-y-1.5 text-sm leading-relaxed">
                <p className="text-paper/80">
                  <span className="font-mono text-xs text-signal">using now: </span>
                  {activeGroup.items.filter((t) => usingNow.has(t)).join(' · ')}
                </p>
                {activeGroup.items.some((t) => !usingNow.has(t)) ? (
                  <p className="text-paper/45">
                    <span className="font-mono text-xs text-paper/35">used before: </span>
                    {activeGroup.items.filter((t) => !usingNow.has(t)).join(' · ')}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
