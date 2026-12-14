'use client'

import { motion } from 'framer-motion'
import { ArrowDownRight, Github, Linkedin } from 'lucide-react'
import { heroData } from '@/lib/data/hero'
import { labStats } from '@/lib/data/lab'
import { AsciiPortrait } from './AsciiPortrait'
import { TemperatureTagline } from './TemperatureTagline'

export function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50 mb-6 flex items-center gap-3"
            >
              <span className="inline-block h-px w-8 bg-signal" />
              the personal lab of
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="text-[15vw] sm:text-7xl md:text-8xl xl:text-[8.5rem] font-semibold tracking-[-0.045em] leading-[0.88]"
            >
              Francis
              <br />
              <span className="font-serif italic font-normal tracking-[-0.02em] text-signal">Victa</span>
              <span className="text-paper/25">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 font-mono text-sm md:text-base text-paper/65"
            >
              software developer <span className="text-paper/30">·</span> AWS certified{' '}
              <span className="text-paper/30">·</span> building AI agents and automation
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8"
            >
              <TemperatureTagline />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#now"
                className="group inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 font-mono text-sm font-medium text-ink hover:bg-paper transition-colors"
              >
                see what&apos;s running
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-sm text-paper/80 hover:border-paper/40 hover:text-paper transition-colors"
              >
                say hello
              </a>
              <a
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-sm text-paper/80 hover:border-paper/40 hover:text-paper transition-colors"
              >
                résumé
              </a>
              <div className="flex items-center gap-1 ml-1">
                {heroData.links.map((l) => {
                  const Icon = l.icon === 'github' ? Github : Linkedin
                  return (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={l.ariaLabel ?? l.label}
                      className="grid h-11 w-11 place-items-center rounded-full text-paper/60 hover:text-signal hover:bg-paper/5 transition-colors"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="w-full max-w-[380px] mx-auto lg:mx-0 lg:mt-4"
          >
            <AsciiPortrait src={heroData.profileImage.src} alt={heroData.profileImage.alt} />
            <a
              href="https://www.credly.com/badges/29c94a6c-0c31-4fe7-be44-79af401bcaf8"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-3 lab-card px-3 py-2.5 hover:bg-paper/5"
            >
              <img src="/images/aws-certified-developer-associate.png" alt="" className="h-10 w-10" />
              <span className="font-mono text-[11px] leading-tight text-paper/60">
                <span className="text-paper/90">AWS Certified Developer</span>
                <br />
                Associate · DVA-C02 · verify ↗
              </span>
            </a>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 border-y border-line"
        >
          {labStats.map((s, i) => (
            <div
              key={s.label}
              className={`py-5 md:py-6 px-1 md:px-6 ${i % 2 === 1 ? 'pl-4 md:pl-6' : ''} ${
                i > 0 ? 'md:border-l border-line' : ''
              } ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t md:border-t-0 border-line' : ''}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl md:text-4xl font-semibold tracking-tight tabular-nums">{s.value}</dd>
              <dd className="mt-1 font-mono text-[11px] text-paper/45">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
