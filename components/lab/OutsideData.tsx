'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { moreLifeCards } from '@/lib/data/more-life'
import { SectionHeader, Human } from './SectionHeader'
import { JokeSampler } from './JokeSampler'

export function OutsideData() {
  return (
    <section id="life" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <SectionHeader
          index="06"
          kicker="out of distribution"
          title={
            <>
              Things outside the <Human>training data</Human>
            </>
          }
          note="music, basketball, a research award and a dad joke generator."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {moreLifeCards.map((c, i) => {
            const img = c.expandedContent.images[0]
            return (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group lab-card overflow-hidden flex flex-col"
              >
                {img ? (
                  <div className="relative overflow-hidden border-b border-line aspect-[4/3]">
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    <span className="absolute bottom-3 left-4 text-3xl">{c.emoji}</span>
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] border-b border-line overflow-hidden bg-black/40">
                    <Waveform />
                    <span className="absolute bottom-3 left-4 text-3xl">{c.emoji}</span>
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-signal">{c.description}</p>
                  <h3 className="mt-2 text-xl font-semibold">{c.title}</h3>
                  <p className="mt-3 text-sm text-paper/60 leading-relaxed">{c.expandedContent.description}</p>
                  <div className="mt-auto pt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs">
                    {c.expandedContent.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-paper/65 hover:text-signal transition-colors"
                      >
                        {l.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="md:col-span-2 lg:col-span-4"
          >
            <JokeSampler />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// A little animated waveform for the music card that has no photo.
function Waveform() {
  const bars = Array.from({ length: 48 }, (_, i) => {
    const h = 0.15 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 0.75
    return Math.round(h * 100) / 100
  })
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[3px] px-5" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-signal/70 origin-center"
          style={{
            height: `${h * 70}%`,
            animation: `wave 1.6s ease-in-out ${(i % 12) * 0.09}s infinite alternate`
          }}
        />
      ))}
    </div>
  )
}
