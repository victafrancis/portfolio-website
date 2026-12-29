import Link from 'next/link'
import { facts, longMonth } from '@/lib/data/shared'

export const metadata = {
  title: 'The AI Resident: an AI that lives on her own | Francis Victa',
  description:
    'Case study: The AI Resident, an experiment where Aggie, a 24/7 AI agent with her own pixel room and village, lives on her own. How she is built, the design decisions behind her, and what broke along the way.',
  alternates: { canonical: '/lab/aggie' }
}

const numbers = [
  { v: '24/7', l: 'running in Docker on a basement PC' },
  { v: '~30', l: 'kinds of activity she picks from in her free time' },
  { v: '50', l: 'AI residents in her village' },
  { v: '104', l: 'character looks drawn on the local GPU' }
]

const boxes: { title: string; body: string; tone: string }[] = [
  { title: 'Her mind', body: 'The main loop: free time, chat, reactions to her room and the village simulation. One self across all of them.', tone: 'border-signal/60' },
  { title: 'Brain', body: 'Claude, reached through a small container of its own, so the model can be switched in one place.', tone: 'border-cool/60' },
  { title: 'Memory', body: 'Plain notes on disk, recalled by meaning with local embeddings (Ollama). A nightly reflection rewrites her long-term memory.', tone: 'border-heat/60' },
  { title: 'Room and village', body: 'A web app that draws her pixel room and town and streams what is happening, for the family to watch or join.', tone: 'border-paper/30' },
  { title: 'Egress proxy', body: 'The only way out of the sealed network, with blocklists. Containers cannot reach the internet directly.', tone: 'border-paper/30' },
  { title: 'Watcher (host)', body: 'Health check every minute, restarts, daily backups, and twice-daily planning sessions run by Claude Code.', tone: 'border-paper/30' }
]

const decisions: { h: string; p: string }[] = [
  {
    h: 'Autonomy, with one firm line',
    p: 'She chooses what to do with her time from her needs, her to-do list and her schedule. I give her information, never instructions about her choices. But anything that acts in the real world (signing up, spending, posting) waits for my OK.'
  },
  {
    h: 'Notes are her memory',
    p: 'Her memory is a folder of plain Markdown notes, so I can read, back up and repair it. She recalls them by meaning through local embeddings, sorts new notes when she rests, and once a day reflects on yesterday and edits a page about who she is becoming, with reasons.'
  },
  {
    h: 'A sealed network',
    p: 'Every container sits on an internal network. The only route out is an egress proxy with blocklists that refresh weekly, and keys live in a single config file outside the code.'
  },
  {
    h: 'Nobody knows everything',
    p: 'In the village, each resident only knows what they saw, what happened to them and what someone told them, with the source attached. After every conversation, news is passed on and promises are recorded, so the town has rumours, follow-ups and history instead of an all-knowing narrator.'
  },
  {
    h: 'An engineer on call',
    p: 'Twice a day a Claude Code session reviews her logs and reports. It may ship small fixes on its own (at most 3 files and 40 lines, with tests and automatic rollback). Anything bigger becomes a written proposal for me.'
  }
]

const incidents: { what: string; fix: string }[] = [
  {
    what: 'Finished headless-browser processes piled up as zombies until the container hit its process limit and nothing could start a thread.',
    fix: 'Gave the container a proper init process to reap them, and made it a rule in the deployment config.'
  },
  {
    what: 'The sign-in for the planning sessions expired quietly, and a full day of check-ins was lost before anyone noticed.',
    fix: 'The watcher now spots any sign-in failure, notes it in the log and messages me, again every six hours until it is fixed.'
  },
  {
    what: 'Small models "rewrote" files from memory and silently dropped content.',
    fix: 'Her note writer refuses to overwrite drafts and data files; some files can only be rewritten whole, never appended blindly.'
  },
  {
    what: 'The villagers started inventing problems in a world where nothing breaks: drains to fix, slippery steps, and once a whole town searching the lake for a boat she never had.',
    fix: 'A "what is real here" rule now goes into every village prompt, the daily paper leaves hazards out, and a cleanup script repaired hundreds of memory files, with backups first.'
  },
  {
    what: 'The watcher was started from a session that later closed, and it died with it. Nobody noticed for two days.',
    fix: 'It now starts as an independent process, and the health check reports when it is missing.'
  }
]

export default function AggieCaseStudy() {
  return (
    <main className="relative min-h-screen text-paper">
      <div className="lab-backdrop" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-20">
        <Link href="/lab#now" className="font-mono text-xs text-paper/50 hover:text-signal">
          ← back to the lab
        </Link>

        <p className="mt-10 font-mono text-xs uppercase tracking-widest text-signal">case study · running since {longMonth(facts.aggie.since)}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
          The AI Resident: an AI that <span className="font-serif italic font-normal text-signal">lives</span> on her own
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/75 md:text-lg">
          An experiment: what happens when an AI gets a life of its own? Aggie is an AI agent that runs around the clock on a PC in my basement. In her own world she is a pixel
          bunny with a room she decorates, free time she spends however she likes, a memory of everything she has done,
          and a village of AI neighbours who elected her mayor. She chats with my family, watches deals, paints, reads,
          and keeps a diary of who she is becoming.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/60">
          This page is about how she is built: the parts, the decisions that shaped her, and the things that broke.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {numbers.map((n) => (
            <div key={n.l} className="lab-card p-4">
              <p className="text-3xl font-semibold text-signal">{n.v}</p>
              <p className="mt-1 text-xs leading-snug text-paper/55">{n.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-signal/30 bg-signal/[0.04] p-5 md:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">why I built her</p>
          <p className="mt-3 leading-relaxed text-paper/80">
            I wanted to see what an AI can do when it has time, memory and a world of its own. She started as a research
            helper looking for side-income ideas for our family. That didn&apos;t pan out, so I stopped asking her to be
            useful and let her just live: free time, a room, neighbours, a town to run. That turned out to be the more
            interesting experiment, and the best teacher I&apos;ve had for building agents that run for months, not minutes.
          </p>
        </div>

        <h2 className="mt-20 font-mono text-xs uppercase tracking-widest text-paper/50">01 · how she is built</h2>
        <p className="mt-3 max-w-2xl text-paper/70">
          A handful of containers on one machine, plus a watcher on the host. Each part does one job.
        </p>
        <div className="mt-6 rounded-xl border border-line bg-black/30 p-4 md:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-paper/60">
            <span className="rounded border border-line px-2 py-1">family: Telegram · room page</span>
            <span>→</span>
            <span className="rounded border border-signal/50 px-2 py-1 text-signal">sealed Docker network</span>
            <span>→</span>
            <span className="rounded border border-line px-2 py-1">egress proxy → internet</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {boxes.map((b) => (
              <div key={b.title} className={`rounded-lg border bg-ink/60 p-4 ${b.tone}`}>
                <p className="font-mono text-sm text-paper">{b.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-paper/60">{b.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-paper/40">stack: {facts.aggie.stack.join(' · ')}</p>
        </div>

        <h2 className="mt-20 font-mono text-xs uppercase tracking-widest text-paper/50">02 · decisions that shaped her</h2>
        <div className="mt-6 space-y-4">
          {decisions.map((d, i) => (
            <div key={d.h} className="lab-card p-5 md:p-6">
              <p className="font-mono text-xs text-signal">0{i + 1}</p>
              <h3 className="mt-1 text-xl font-semibold">{d.h}</h3>
              <p className="mt-2 leading-relaxed text-paper/70">{d.p}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-20 font-mono text-xs uppercase tracking-widest text-paper/50">03 · what broke, and what changed</h2>
        <p className="mt-3 max-w-2xl text-paper/70">
          Running an agent all day, every day, finds the failures a demo never does. A few of them:
        </p>
        <div className="mt-6 space-y-3">
          {incidents.map((x) => (
            <div key={x.what} className="grid gap-3 rounded-lg border border-line p-4 md:grid-cols-2 md:p-5">
              <p className="text-sm leading-relaxed text-paper/70">
                <span className="font-mono text-xs text-heat">broke · </span>
                {x.what}
              </p>
              <p className="text-sm leading-relaxed text-paper/85">
                <span className="font-mono text-xs text-signal">fix · </span>
                {x.fix}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-20 font-mono text-xs uppercase tracking-widest text-paper/50">04 · see her</h2>
        <p className="mt-3 max-w-2xl text-paper/70">
          Short real recordings of her day play on the monitor in my studio.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-ink hover:opacity-90">
            Visit the studio ↗
          </Link>
          <Link href="/lab" className="rounded-full border border-line px-5 py-2.5 text-sm text-paper/80 hover:border-paper/40">
            Back to the lab
          </Link>
        </div>
      </div>
    </main>
  )
}
