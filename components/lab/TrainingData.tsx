'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { educationAndCertifications } from '@/lib/data/education'
import { SectionHeader, Human } from './SectionHeader'

// Each credential framed as a stage of training.
const STAGES = ['certification', 'fine-tuning', 'pre-training']

export function TrainingData() {
  return (
    <section id="training" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <SectionHeader
          index="05"
          kicker="training data"
          title={
            <>
              How this model was <Human>trained</Human>
            </>
          }
          note="management engineering first, then code, then the cloud."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {educationAndCertifications.map((e, i) => (
            <motion.a
              key={e.title}
              href={e.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group lab-card p-6 flex flex-col hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                <span className="text-signal">stage {educationAndCertifications.length - i}: {STAGES[i] ?? 'training'}</span>
                <span className="text-paper/35">{e.period}</span>
              </div>
              <div className="mt-6 h-14 flex items-center">
                {e.logo ? (
                  <img src={e.logo} alt="" className="max-h-14 max-w-[140px] object-contain rounded bg-white/95 p-1.5" />
                ) : null}
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug">{e.title}</h3>
              <p className="mt-1 text-sm text-paper/50">{e.institution}</p>
              <p className="mt-4 text-sm text-paper/60 leading-relaxed">{e.description}</p>
              <p className="mt-auto pt-5 font-mono text-[11px] text-paper/70 flex items-center justify-between gap-2">
                <span>{e.details}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-paper/40 group-hover:text-signal transition-colors" />
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
