'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { heroData } from '@/lib/data/hero'
import { revealEmail } from '@/lib/email'
import { usingNow } from '@/lib/data/tech-stack'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [email, setEmail] = useState<string | null>(null)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(revealEmail())
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  const marquee = Array.from(usingNow)

  return (
    <footer id="contact" className="relative pt-20 md:pt-28 overflow-hidden">
      <div className="border-y border-line py-4 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-8 font-mono text-sm text-paper/30 whitespace-nowrap">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i}>
              {t} <span className="text-signal/50 ml-8">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12 py-20 md:py-28">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50"
        >
          <span className="text-signal">07</span> <span className="mx-2 text-paper/30">/</span> await francis.reply()
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-6 text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-semibold tracking-[-0.045em] leading-[0.9]"
        >
          Let&apos;s build
          <br />
          something <span className="font-serif italic font-normal text-signal">interesting.</span>
        </motion.h2>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          {heroData.links
            .filter((l) => l.icon === 'linkedin')
            .map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 font-mono text-sm md:text-base font-medium text-ink hover:bg-paper transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                message me on LinkedIn
              </a>
            ))}
          {email ? (
            <a
              href={`mailto:${email}`}
              className="rounded-full border border-signal/60 px-5 py-3.5 font-mono text-sm text-signal hover:bg-signal hover:text-ink transition-colors break-all"
            >
              {email}
            </a>
          ) : (
            <button
              onClick={() => setEmail(revealEmail())}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 font-mono text-sm text-paper/70 hover:border-paper/40 hover:text-paper transition-colors"
            >
              <Mail className="h-4 w-4" />
              show email
            </button>
          )}
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 font-mono text-sm text-paper/70 hover:border-paper/40 hover:text-paper transition-colors"
            aria-label="Copy email address"
          >
            {copied ? <Check className="h-4 w-4 text-signal" /> : <Copy className="h-4 w-4" />}
            {copied ? 'copied' : 'copy email'}
          </button>
          {heroData.links.filter((l) => l.icon !== 'linkedin').map((l) => {
            const Icon = l.icon === 'github' ? Github : Linkedin
            return (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3.5 font-mono text-sm text-paper/70 hover:border-paper/40 hover:text-paper transition-colors"
              >
                <Icon className="h-4 w-4" />
                {l.label.toLowerCase()}
              </a>
            )
          })}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12 py-6 flex flex-col md:flex-row gap-2 justify-between font-mono text-[11px] text-paper/35">
          <span>© {new Date().getFullYear()} Francis Victa </span>
          <span>
            built with Next.js · deployed on Vercel · press <kbd className="text-paper/60">⌘K</kbd>
          </span>
        </div>
      </div>
    </footer>
  )
}
