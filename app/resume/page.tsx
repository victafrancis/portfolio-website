import Link from 'next/link'
import { PrintButton } from './PrintButton'

// The public résumé. Deliberately left out: street address, postal code, phone number and email
// (scrapers harvest them). Recruiters reach out through LinkedIn or the lab's contact section.

export const metadata = {
  title: 'Résumé | Francis Victa',
  description: 'Francis Victa: software developer, AWS certified, building AI agents and automation. Toronto area.',
  alternates: { canonical: '/resume' }
}

// a short changelog of recent wins: plain lines, one number in bold where it matters
const wins: { when: string; where: string; before?: string; bold?: string; after: string }[] = [
  { when: '2026', where: 'Entegra', before: 'Made a key business process ', bold: '196x faster', after: ': about 3 weeks down to about 3 hours.' },
  { when: '2026', where: 'Entegra', after: 'Led the move of our main app from a local, single-user database to a central SQL Server, online and multi-user.' },
  { when: '2026', where: 'personal', after: 'Built and run Aggie, an AI agent that has worked nonstop on my own hardware since October.' }
]

type Job = { role: string; org: string; where: string; when: string; points: string[]; tags?: string[] }

const jobs: Job[] = [
  {
    role: 'Software Developer III',
    org: 'Entegra Solutions (NDT Global)',
    where: 'Vaughan, ON',
    when: '2026 - now',
    points: [
      'Led the database centralization project: migrated the main application from a local single-user SQLite database to a central SQL Server, and moved it online through RD Web with true multi-user support.',
      'Implemented optimistic concurrency (first writer wins) using last-modified timestamps as version checks, with locks around large operations.',
      'Made a key business function 196x faster, cutting its run time from about 3 weeks to about 3 hours.'
    ],
    tags: ['C#', '.NET', 'WPF', 'SQL Server', 'SQLite', 'RD Web']
  },
  {
    role: 'Full Stack Developer, Backend Focus',
    org: 'LabX Media Group',
    where: 'Midland, ON',
    when: '2021 - 2025',
    points: [
      'Built RESTful APIs in C#, ASP.NET and Node.js, designing data models and endpoints for multiple high-traffic brands.',
      'Led a visitor tracking system for Marketing: database schema, a microservice feeding Redis for low-latency IP checks, and Looker Studio reporting.',
      'Engineered a unified multi-brand sitemap generator with automated AWS S3 deployment, replacing fragmented legacy tools.',
      'Integrated GPT-powered APIs to automate content and SEO work, reducing manual editorial effort.',
      'Ran large ETL migrations from MySQL to MSSQL with zero data loss.'
    ],
    tags: ['C#', 'ASP.NET', 'Node.js', 'React', 'Next.js', 'Redis', 'MSSQL', 'AWS']
  },
  {
    role: 'Project Lead, Full Stack Developer',
    org: 'Backr.ai',
    where: 'Toronto',
    when: '2020 - 2021',
    points: [
      'Led the build and launch of a Shopify app that ingests store data to power customer analytics.',
      'Built APIs in Node/Express (Sequelize, Mocha/Chai tests) and Python (Django), plus serverless microservices and React components.'
    ],
    tags: ['Node.js', 'Django', 'Shopify', 'React']
  },
  {
    role: 'Full Stack Engineer, Tech Lead (part-time)',
    org: 'Tender Plant and Care',
    where: 'Toronto',
    when: '2020 - 2021',
    points: ['Led backend development of an inventory app with Node/Express and MySQL, from requirements and data models to deployment.']
  },
  {
    role: 'Project Manager and Database Support (part-time)',
    org: 'George Brown College',
    where: 'Toronto',
    when: '2018 - 2020',
    points: ['Built a department database and automated dashboards in MS Access and Tableau that reduced manual work by 75%.']
  },
  {
    role: 'Project Analyst, Tier-1 Technical Support',
    org: '[24]7.ai',
    where: 'Toronto',
    when: '2015 - 2017',
    points: ['Managed virtual agent (chatbot) products and knowledge bases for banking, healthcare, hospitality and education clients.']
  },
  {
    role: 'Production Operator / Production Specialist',
    org: 'Woodbridge Foam Corporation',
    where: 'Vaughan, ON',
    when: '2013 - 2015',
    points: ['Built an Excel and macro system that improved internal processes and production numbers.']
  }
]

const projects = [
  {
    name: 'Aggie, autonomous AI agent',
    when: 'Oct 2026 - now',
    text: 'A 24/7 agent in Python and Docker with memory recalled by meaning (local embeddings), a sealed network with an egress proxy, self-healing health checks, and scheduled Claude Code sessions that ship tested fixes with automatic rollback.',
    href: '/lab/aggie'
  },
  {
    name: 'Sermon Radio, AI audio pipeline',
    when: 'Feb 2026 - now',
    text: 'AWS Lambda and EventBridge workflow that summarizes weekly sermons with Gemini and emails recaps; a home GPU pipeline adds Whisper transcription, Claude summaries and Kokoro voices for a private podcast.',
    href: 'https://github.com/victafrancis/AWS-automated-sermon-summarizer'
  }
]

const skills: [string, string][] = [
  ['Backend', 'C# / .NET 8, Node.js (Express), Python (Django, Flask), REST APIs, microservices, ETL'],
  ['Frontend', 'React, Next.js, TypeScript, WPF, Tailwind CSS'],
  ['Data', 'SQL Server, PostgreSQL, MySQL, SQLite, DynamoDB, MongoDB, Redis'],
  ['Cloud', 'AWS (Lambda, S3, EC2, EventBridge, DynamoDB, SES), GCP, Docker, CI/CD'],
  ['AI', 'Claude, OpenAI, Gemini, OpenRouter, Claude Code, Ollama, ComfyUI, Whisper'],
  ['Analytics', 'Power BI, Tableau, Looker Studio']
]

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/francisvicta/' },
  { label: 'GitHub', href: 'https://github.com/victafrancis' },
  { label: 'francisvicta.com', href: 'https://www.francisvicta.com' }
]

export default function ResumePage() {
  return (
    <main className="resume min-h-screen bg-[#f4f1ea] text-[#1b1d22] print:bg-white">
      <style>{'@media print { html, body { background: #fff !important; } }'}</style>
      <div className="print:hidden sticky top-0 z-20 border-b border-black/10 bg-[#f4f1ea]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/lab" className="font-mono text-xs text-black/55 hover:text-black">← back to the lab</Link>
          <div className="flex items-center gap-2">
            <a
              href="/files/francis-victa-resume.pdf"
              download
              className="rounded-full bg-[#1b1d22] px-4 py-2 font-mono text-xs text-[#f4f1ea] hover:bg-black"
            >
              download PDF
            </a>
            <PrintButton />
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-16 print:p-0">
        <header className="grid gap-6 border-b-2 border-[#1b1d22] pb-8 md:grid-cols-[1fr_auto] md:items-end print:pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3f7d3a]">Résumé · Toronto area, Canada</p>
            <h1 className="mt-2 text-5xl font-semibold tracking-tight md:text-7xl print:text-5xl">Francis Victa</h1>
            <p className="mt-3 max-w-2xl text-lg leading-snug text-black/70 md:text-xl print:text-base">
              Software developer · AWS certified · building AI agents and automation
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 md:flex-col md:items-end md:gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} rel="me" className="font-mono text-sm text-black/70 underline decoration-black/20 underline-offset-4 hover:text-[#3f7d3a]">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </header>

        <p className="mt-8 max-w-3xl text-base leading-relaxed text-black/75 md:text-lg print:mt-4 print:text-sm">
          Developer with 5+ years building backend systems, APIs and SQL databases, and 7+ years working with data. I like
          turning slow, manual or fragile processes into reliable software, and lately I build AI agents and automation
          pipelines on AWS and on my own hardware.
        </p>

        <section className="mt-8 max-w-3xl print:mt-4">
          <h2 className="section-h">Recent wins</h2>
          <ul className="mt-4 space-y-2 print:mt-2 print:space-y-1">
            {wins.map((w) => (
              <li key={w.after} className="flex gap-3 text-base leading-relaxed text-black/80 print:text-sm">
                <span className="w-32 flex-none whitespace-nowrap pt-0.5 font-mono text-xs text-black/45 print:w-28 print:text-[10px]">
                  {w.when} · {w.where}
                </span>
                <span>
                  {w.before}
                  {w.bold && <strong className="font-semibold text-[#1b1d22]">{w.bold}</strong>}
                  {w.after}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px] print:mt-6 print:grid-cols-[1fr_200px] print:gap-6">
          <div>
            <h2 className="section-h">Experience</h2>
            <ol className="mt-5 space-y-8 print:mt-3 print:space-y-3">
              {jobs.map((j, i) => (
                <li key={j.org + j.role} className="relative border-l-2 border-black/10 pl-5 print:break-inside-avoid">
                  <span
                    className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ${i === 0 ? 'bg-[#3f7d3a]' : 'bg-black/25'}`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-lg font-semibold leading-snug print:text-sm">{j.role}</h3>
                    <span className="font-mono text-xs text-black/50">{j.when}</span>
                  </div>
                  <p className="text-sm text-black/60">
                    <span className="font-medium text-black/80">{j.org}</span> · {j.where}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {j.points.map((p) => (
                      <li key={p} className="flex gap-2 text-[15px] leading-relaxed text-black/75 print:text-xs print:leading-snug">
                        <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-black/40" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {j.tags ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 print:hidden">
                      {j.tags.map((t) => (
                        <span key={t} className="rounded-full border border-black/15 px-2 py-0.5 font-mono text-[11px] text-black/60">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>

            <h2 className="section-h mt-12 print:mt-5">Selected projects</h2>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 print:mt-3 print:grid-cols-2">
              {projects.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  className="group block rounded-2xl border border-black/10 bg-white/60 p-5 transition-colors hover:border-[#3f7d3a]/50 print:rounded-lg print:p-3"
                >
                  <p className="font-mono text-[11px] text-black/45">{p.when}</p>
                  <p className="mt-1 font-semibold group-hover:text-[#3f7d3a] print:text-sm">{p.name} ↗</p>
                  <p className="mt-2 text-sm leading-relaxed text-black/70 print:text-xs print:leading-snug">{p.text}</p>
                </a>
              ))}
            </div>
          </div>

          <aside className="space-y-10 print:space-y-5">
            <section>
              <h2 className="section-h">Skills</h2>
              <dl className="mt-4 space-y-3 print:mt-2 print:space-y-1.5">
                {skills.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#3f7d3a]">{k}</dt>
                    <dd className="text-sm leading-snug text-black/75 print:text-xs">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h2 className="section-h">Certification</h2>
              <a
                href="https://www.credly.com/badges/29c94a6c-0c31-4fe7-be44-79af401bcaf8"
                className="mt-4 block rounded-xl border border-black/10 bg-white/60 p-4 hover:border-[#3f7d3a]/50 print:mt-2 print:p-2"
              >
                <p className="font-semibold leading-snug print:text-sm">AWS Certified Developer, Associate</p>
                <p className="mt-1 font-mono text-[11px] text-black/50">Feb 2026 · verify on Credly ↗</p>
              </a>
            </section>

            <section>
              <h2 className="section-h">Education</h2>
              <div className="mt-4 space-y-4 print:mt-2 print:space-y-2">
                <div>
                  <p className="font-semibold leading-snug print:text-sm">Computer Programmer Analyst, Advanced Diploma</p>
                  <p className="text-sm text-black/60 print:text-xs">George Brown College · 2018 - 2020</p>
                  <p className="text-sm text-black/60 print:text-xs">Dean&apos;s List, GPA 3.98 / 4</p>
                </div>
                <div>
                  <p className="font-semibold leading-snug print:text-sm">BSc Management Engineering (Honours)</p>
                  <p className="text-sm text-black/60 print:text-xs">Ateneo de Manila University · 2008 - 2012</p>
                  <p className="text-sm text-black/60 print:text-xs">Financial Aid Scholar, Dean&apos;s List</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="section-h">Volunteering</h2>
              <div className="mt-4 print:mt-2">
                <p className="font-semibold leading-snug print:text-sm">Tech Lead, Web Developer</p>
                <p className="text-sm text-black/60 print:text-xs">GIFT Canada and Camp Moses · 2020 - now</p>
                <p className="mt-1 text-sm leading-snug text-black/70 print:text-xs">
                  Built and maintain both charities&apos; websites, domains and DNS; moved their mailing list from MailerLite to
                  Sender with SPF, DKIM and DMARC set up.
                </p>
              </div>
            </section>

            <section className="print:hidden rounded-2xl bg-[#1b1d22] p-5 text-[#f4f1ea]">
              <p className="font-semibold">Want to talk?</p>
              <p className="mt-1 text-sm text-white/70">Message me on LinkedIn, or see what I&apos;m building in the lab.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="https://www.linkedin.com/in/francisvicta/" className="rounded-full bg-[#b8f35a] px-3 py-1.5 font-mono text-xs text-black">
                  LinkedIn ↗
                </a>
                <Link href="/lab" className="rounded-full border border-white/25 px-3 py-1.5 font-mono text-xs">
                  the lab
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </article>
    </main>
  )
}
