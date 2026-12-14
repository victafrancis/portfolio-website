'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { experiences } from '@/lib/data/experiences'
import { volunteerExperiences } from '@/lib/data/volunteer'
import { SectionHeader, Human } from './SectionHeader'

function shortHash(s: string) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0
  return h.toString(16).padStart(7, '0').slice(0, 7)
}

export function GitLog() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="log" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <SectionHeader
          index="03"
          kicker="git log --career"
          title={
            <>
              A decade of <Human>commits</Human>
            </>
          }
          note="from Excel macros on a factory floor to serverless AI pipelines. click a commit to see the diff."
        />

        <div className="relative font-mono">
          {/* branch line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-signal via-line to-transparent" aria-hidden="true" />

          <ol className="space-y-1">
            {experiences.map((exp, i) => {
              const isOpen = open === i
              const hash = shortHash(exp.company + exp.role)
              return (
                <motion.li
                  key={hash}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="relative pl-8"
                >
                  <span
                    className={`absolute left-0 top-[1.15rem] h-[15px] w-[15px] rounded-full border-2 ${
                      i === 0 ? 'border-signal bg-signal/30' : 'border-paper/30 bg-ink'
                    }`}
                    aria-hidden="true"
                  />
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className={`w-full text-left rounded-lg px-4 py-3.5 transition-colors ${isOpen ? 'bg-paper/[0.04]' : 'hover:bg-paper/[0.03]'}`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
                      <span className="text-heat">{hash}</span>
                      {i === 0 ? <span className="text-cool">(HEAD -&gt; main)</span> : null}
                      <span className="text-paper/40">{exp.period.replace('Current', 'now')}</span>
                      <span className="text-paper/30 hidden sm:inline">{exp.location}</span>
                    </div>
                    <p className="mt-1.5 font-sans text-base md:text-xl text-paper/90">
                      <span className="font-semibold">{exp.role}</span>
                      <span className="text-paper/40"> @ </span>
                      <span className={i === 0 ? 'text-signal' : 'text-paper/75'}>{exp.company}</span>
                    </p>
                  </button>

                  {isOpen ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mx-4 mb-4 mt-1 rounded-lg border border-line bg-black/40 p-4 text-xs leading-relaxed">
                        <p className="font-sans text-sm md:text-[15px] text-paper/75 leading-relaxed">{exp.description}</p>
                        {exp.highlights?.length ? (
                          <ul className="mt-3 space-y-2">
                            {exp.highlights.map((h) => (
                              <li key={h} className="flex gap-2 font-sans text-sm md:text-[15px] leading-relaxed text-paper/85">
                                <span className="font-mono text-signal">+</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.tech.map((t) => (
                            <span key={t} className="rounded border border-line px-1.5 py-0.5 text-[10px] text-signal/80">
                              {t}
                            </span>
                          ))}
                        </div>
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-block text-paper/50 hover:text-signal"
                          >
                            remote: {exp.companyUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗
                          </a>
                        ) : null}
                      </div>
                    </motion.div>
                  ) : null}
                </motion.li>
              )
            })}
          </ol>
        </div>

        {/* Volunteer work as a long-running side branch */}
        {volunteerExperiences.map((v) => (
          <motion.div
            key={v.role}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 lab-card p-5 md:p-7 grid gap-5 md:grid-cols-[220px_1fr]"
          >
            <div className="font-mono text-xs">
              <p className="text-cool">branch: giving-back</p>
              <p className="mt-1 text-paper/40">{v.period} · {v.location}</p>
            </div>
            <div>
              <p className="text-lg md:text-xl font-semibold">
                {v.role.replace(' (Non-Profit Organization)', '')}{' '}
                <span className="text-paper/40 font-normal">for</span>{' '}
                {v.organizations.map((o, i) => (
                  <span key={o.name}>
                    {i > 0 ? <span className="text-paper/40 font-normal"> & </span> : null}
                    <a href={o.url} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
                      {o.name}
                    </a>
                  </span>
                ))}
              </p>
              <p className="mt-3 text-sm md:text-[15px] text-paper/65 leading-relaxed">{v.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {v.focusAreas.map((f) => (
                  <span key={f} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-paper/50">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
