'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Images, Maximize2 } from 'lucide-react'
import { projects, type Project } from '@/lib/data/projects'
import { Lightbox } from '@/components/ui/lightbox'
import { SectionHeader, Human } from './SectionHeader'

type Filter = 'all' | 'ai' | 'Developer' | 'Data' | 'Game'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'ai', label: 'ai / ml' },
  { id: 'Developer', label: 'software' },
  { id: 'Data', label: 'data' },
  { id: 'Game', label: 'games' }
]

const expId = (i: number) => `EXP-${String(projects.length - i).padStart(3, '0')}`

export function ExperimentLog() {
  const [filter, setFilter] = useState<Filter>('all')
  const [showArchive, setShowArchive] = useState(false)

  const list = useMemo(
    () =>
      projects
        .map((p, i) => ({ p, id: expId(i) }))
        .filter(({ p }) => (filter === 'all' ? true : filter === 'ai' ? p.ai : p.category === filter)),
    [filter]
  )

  const count = (f: Filter) =>
    f === 'all' ? projects.length : f === 'ai' ? projects.filter((p) => p.ai).length : projects.filter((p) => p.category === f).length

  return (
    <section id="experiments" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <SectionHeader
          index="02"
          kicker="experiment log"
          title={
            <>
              Shipped, <Human>tested</Human> & archived
            </>
          }
          note="everything I've built that's worth showing, newest first."
        />

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8 font-mono text-xs" role="tablist" aria-label="Filter experiments">
          {FILTERS.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`shrink-0 rounded-full border px-3.5 py-2 transition-colors ${
                  active ? 'bg-signal text-ink border-signal' : 'border-line text-paper/60 hover:border-paper/40 hover:text-paper'
                }`}
              >
                {f.label} <span className={active ? 'text-ink/60' : 'text-paper/30'}>{count(f.id)}</span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list
              .filter(({ p }) => !p.archived)
              .map(({ p, id }) => (
                <ExperimentCard key={p.title} project={p} id={id} />
              ))}
          </AnimatePresence>
        </motion.div>

        {list.some(({ p }) => p.archived) ? (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setShowArchive((v) => !v)}
              aria-expanded={showArchive}
              className="w-full rounded-lg border border-dashed border-line px-4 py-3 text-left font-mono text-xs text-paper/60 transition-colors hover:border-paper/40 hover:text-paper"
            >
              {showArchive ? '▾' : '▸'} archive{' '}
              <span className="text-paper/30">
                ({list.filter(({ p }) => p.archived).length}) older and smaller work
              </span>
            </button>
            {showArchive ? (
              <motion.div layout className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {list
                    .filter(({ p }) => p.archived)
                    .map(({ p, id }) => (
                      <ExperimentCard key={p.title} project={p} id={id} />
                    ))}
                </AnimatePresence>
              </motion.div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}

function ExperimentCard({ project, id }: { project: Project; id: string }) {
  const links = (project.links ?? []).filter((l) => l.href)
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="group lab-card overflow-hidden flex flex-col hover:-translate-y-0.5"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-black">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-80 grayscale-[35%] transition duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 scanlines opacity-40 group-hover:opacity-0 transition-opacity" />
        <div className="absolute top-3 left-3 flex gap-1.5 font-mono text-[10px]">
          <span className="rounded bg-ink/85 px-1.5 py-0.5 text-paper/70 backdrop-blur">{id}</span>
          {project.ai ? <span className="rounded bg-signal px-1.5 py-0.5 text-ink font-medium">AI</span> : null}
        </div>
        <Lightbox
          imageSrc={project.image}
          alt={`${project.title} screenshot`}
          trigger={
            <button
              type="button"
              className="absolute top-3 right-3 grid h-7 w-7 place-items-center rounded bg-ink/85 text-paper/70 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:text-signal"
              aria-label={`Enlarge ${project.title} screenshot`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          }
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="font-mono text-[10px] uppercase tracking-widest text-paper/40">{project.category === 'Developer' ? 'software' : project.category}</p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm text-paper/60 leading-relaxed line-clamp-4">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-paper/50">
              {t}
            </span>
          ))}
        </div>

        {links.length ? (
          <div className="mt-auto pt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
            {links.map((l) => {
              const label = l.label.toLowerCase()
              const Icon = label.includes('github') ? Github : label.includes('snapshot') ? Images : ArrowUpRight
              return (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-paper/70 hover:text-signal transition-colors"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {l.label}
                </a>
              )
            })}
          </div>
        ) : null}
      </div>
    </motion.article>
  )
}
