'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { liveExperiments, type LiveExperiment } from '@/lib/data/lab'
import { SectionHeader, Human } from './SectionHeader'

const STATUS_STYLE: Record<LiveExperiment['status'], string> = {
  RUNNING: 'text-signal border-signal/40',
  'IN DEV': 'text-cool border-cool/40',
  SHIPPED: 'text-paper/70 border-paper/25'
}

function stamp(now: number | null, offsetMin: number) {
  if (now === null) return '--:--'
  const d = new Date(now - offsetMin * 60000)
  return d.toTimeString().slice(0, 5)
}

// A tiny terminal that keeps appending lines from the experiment's log.
function LiveLog({ lines, speed }: { lines: string[]; speed: number }) {
  const [tick, setTick] = useState(3)
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setTick((n) => n + 1), speed)
    return () => clearInterval(t)
  }, [speed])

  const visible = Array.from({ length: 4 }, (_, i) => {
    const n = tick - 3 + i
    return { n, text: lines[((n % lines.length) + lines.length) % lines.length] }
  })

  return (
    <div className="relative rounded-lg bg-black/50 border border-line p-3 font-mono text-[11px] leading-relaxed h-[7.25rem] overflow-hidden">
      {visible.map((l, i) => (
        <div key={l.n} className={`log-line truncate ${i === 3 ? 'text-paper/85' : 'text-paper/40'}`}>
          <span className="text-paper/25">{stamp(now, (3 - i) * 2)}</span> <span className="text-signal/70">›</span> {l.text}
        </div>
      ))}
    </div>
  )
}

export function NowRunning() {
  const [featured, ...rest] = liveExperiments

  return (
    <section id="now" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <SectionHeader
          index="01"
          kicker="now running"
          title={
            <>
              Things I&apos;m <Human>building</Human> right now
            </>
          }
          note="side projects, mostly built after bedtime. some run on a PC in my basement, some in the cloud."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Featured experiment */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lab-card corner-ticks p-6 md:p-8 lg:col-span-7 lg:row-span-2 flex flex-col"
          >
            <ExperimentMeta exp={featured} />
            <h3 className="mt-6 text-5xl md:text-7xl font-semibold tracking-tight">
              {featured.name}
              <span className="font-serif italic font-normal text-signal">.</span>
            </h3>
            <p className="mt-2 font-mono text-xs text-paper/50">{featured.kind}</p>
            <p className="mt-5 text-base md:text-lg text-paper/75 leading-relaxed max-w-xl">{featured.blurb}</p>
            <Link
              href="/lab/aggie"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-signal/50 px-4 py-2 font-mono text-xs text-signal transition-colors hover:bg-signal hover:text-ink"
            >
              read the case study: how she is built →
            </Link>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ['brain', 'Claude, always on'],
                ['memory', 'recall by meaning'],
                ['home', 'sealed Docker network']
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-line px-3 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-paper/40">{k}</p>
                  <p className="mt-1 text-sm text-paper/85">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-6">
              <LiveLog lines={featured.log} speed={2200} />
              <StackChips stack={featured.stack} />
            </div>
          </motion.article>

          {rest.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08 * (i + 1) }}
              className={`lab-card p-5 md:p-6 flex flex-col ${i === 2 ? 'lg:col-span-12' : 'lg:col-span-5'}`}
            >
              <ExperimentMeta exp={exp} />
              <div className={i === 2 ? 'mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1fr] lg:items-end' : 'mt-4'}>
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">{exp.name}</h3>
                  <p className="mt-1 font-mono text-xs text-paper/50">{exp.kind}</p>
                  <p className="mt-3 text-sm md:text-[15px] text-paper/70 leading-relaxed">{exp.blurb}</p>
                  {exp.link ? (
                    <a
                      href={exp.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-signal hover:underline"
                    >
                      {exp.link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
                <div className={i === 2 ? '' : 'mt-5'}>
                  <LiveLog lines={exp.log} speed={2600 + i * 700} />
                  <StackChips stack={exp.stack} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperimentMeta({ exp }: { exp: LiveExperiment }) {
  return (
    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
      <span className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 ${STATUS_STYLE[exp.status]}`}>
        {exp.status === 'RUNNING' ? <span className="live-dot !w-1.5 !h-1.5" /> : null}
        {exp.status}
      </span>
      <span className="text-paper/35">since {exp.since}</span>
    </div>
  )
}

function StackChips({ stack }: { stack: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {stack.map((s) => (
        <span key={s} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-paper/55">
          {s}
        </span>
      ))}
    </div>
  )
}
