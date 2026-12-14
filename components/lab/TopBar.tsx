'use client'

import { useEffect, useState } from 'react'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut
} from '@/components/ui/command'
import { heroData } from '@/lib/data/hero'
import { revealEmail } from '@/lib/email'

const NAV = [
  { id: 'now', label: 'now running' },
  { id: 'experiments', label: 'experiments' },
  { id: 'log', label: 'git log' },
  { id: 'embeddings', label: 'skills' },
  { id: 'contact', label: 'contact' }
]

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function TopBar() {
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-CA', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
          timeZone: 'America/Toronto'
        })
      )
    tick()
    const t = setInterval(tick, 1000)
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearInterval(t)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const run = (fn: () => void) => {
    setOpen(false)
    setTimeout(fn, 50)
  }

  const flash = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 1600)
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-ink/80 backdrop-blur-md border-b border-line' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12 h-14 flex items-center justify-between gap-4 font-mono text-xs">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-paper/80 hover:text-paper">
            <span className="live-dot" aria-hidden="true" />
            <span>
              francis<span className="text-paper/40">@</span>lab<span className="text-paper/40">:~$</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-paper/55">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)} className="hover:text-signal transition-colors">
                ./{n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-paper/40 tabular-nums">TOR {time}</span>
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-paper/70 hover:border-signal/50 hover:text-paper transition-colors"
              aria-label="Open command palette"
            >
              <span>run</span>
              <kbd className="rounded bg-paper/10 px-1.5 py-0.5 text-[10px] text-paper/60">⌘K</kbd>
            </button>
          </div>
        </div>
      </header>

      <CommandDialog open={open} onOpenChange={setOpen} title="Command palette" description="Jump around the lab">
        <CommandInput placeholder="type a command…" />
        <CommandList>
          <CommandEmpty>command not found. try "joke".</CommandEmpty>
          <CommandGroup heading="navigate">
            {NAV.map((n) => (
              <CommandItem key={n.id} onSelect={() => run(() => scrollTo(n.id))}>
                cd ./{n.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="actions">
            <CommandItem
              onSelect={() =>
                run(async () => {
                  try {
                    await navigator.clipboard.writeText(revealEmail())
                    flash('email copied to clipboard')
                  } catch {
                    flash(revealEmail())
                  }
                })
              }
            >
              copy email
              <CommandShortcut>hire()</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => window.dispatchEvent(new Event('lab:joke')))}>
              sample a dad joke
              <CommandShortcut>temp=1.0</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => window.dispatchEvent(new Event('lab:unhinged')))}>
              set temperature to 1.8
              <CommandShortcut>risky</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="open">
            {heroData.links.map((l) => (
              <CommandItem key={l.href} onSelect={() => run(() => window.open(l.href, '_blank', 'noopener'))}>
                open {l.label.toLowerCase()}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      {toast ? (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] rounded-md border border-signal/40 bg-ink/90 px-4 py-2 font-mono text-xs text-signal">
          ✓ {toast}
        </div>
      ) : null}
    </>
  )
}
