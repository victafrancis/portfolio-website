'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  kicker: string
  title: React.ReactNode
  note?: React.ReactNode
}

// "01 / experiments" style header: mono kicker, big title, optional side note.
export function SectionHeader({ index, kicker, title, note }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mb-10 md:mb-14 grid gap-4 md:grid-cols-[1fr_auto] md:items-end border-b border-line pb-6"
    >
      <div>
        <p className="font-mono text-xs tracking-widest uppercase text-paper/50 mb-3">
          <span className="text-signal">{index}</span>
          <span className="mx-2 text-paper/30">/</span>
          {kicker}
        </p>
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[0.95]">{title}</h2>
      </div>
      {note ? <div className="font-mono text-xs text-paper/50 max-w-xs md:text-right">{note}</div> : null}
    </motion.div>
  )
}

// Italic serif accent, the "human" half of the machine/human type pairing.
export function Human({ children }: { children: React.ReactNode }) {
  return <span className="font-serif italic font-normal text-signal">{children}</span>
}
