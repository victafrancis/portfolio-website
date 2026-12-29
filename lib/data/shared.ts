// Facts that both the studio (/) and the lab (/lab) show. Change them here and both pages follow,
// so the two can't drift apart (they once disagreed on when Aggie started).

export interface ProjectFacts {
  name: string
  since: string
  stack: string[]
  links?: { label: string; href: string }[]
}

export const facts = {
  aggie: {
    name: 'The AI Resident',
    since: 'Oct 2026',
    stack: ['Claude', 'Python', 'Docker', 'Ollama embeddings', 'SQLite', 'Telegram']
  },
  longStory: {
    name: 'Long Story',
    since: 'Sep 2026',
    stack: ['React', 'TypeScript', 'Supabase', 'OpenRouter']
  },
  gpu: {
    name: 'Basement GPU Studio',
    since: 'Nov 2026',
    stack: ['ComfyUI', 'Z-Image', 'FLUX', 'Python']
  },
  sermons: {
    name: 'Sermon Radio',
    since: 'Feb 2026',
    stack: ['AWS Lambda', 'Gemini', 'Whisper', 'Claude', 'Kokoro TTS'],
    links: [{ label: 'GitHub', href: 'https://github.com/victafrancis/AWS-automated-sermon-summarizer' }]
  }
} satisfies Record<string, ProjectFacts>

// "Oct 2026" -> "October 2026", for sentences
export const longMonth = (since: string) =>
  since
    .replace('Jan', 'January').replace('Feb', 'February').replace('Mar', 'March').replace('Apr', 'April')
    .replace('Jun', 'June').replace('Jul', 'July').replace('Aug', 'August').replace('Sep', 'September')
    .replace('Oct', 'October').replace('Nov', 'November').replace('Dec', 'December')

// Who I am, in one place: the page titles, the structured data for search engines and AI tools
// (JSON-LD), and /llms.txt all read from here. No email or phone: those stay off the page.
export const SITE = 'https://www.francisvicta.com'

export const person = {
  id: `${SITE}/#me`,
  name: 'Francis Victa',
  jobTitle: 'Software Developer',
  headline: 'Software developer · AWS certified · building AI agents and automation',
  location: 'Toronto area, Ontario, Canada',
  employer: { name: 'Entegra Solutions (NDT Global)', since: '2026' },
  summary:
    'Software developer with 5+ years building backend systems, APIs and SQL databases, and 7+ years working with data. AWS Certified Developer Associate. Builds AI agents and automation pipelines on AWS and on his own hardware.',
  wins: [
    'Made a key business process at Entegra 196x faster: about 3 weeks down to about 3 hours.',
    'Led the move of Entegra\'s main app from a local, single-user SQLite database to a central SQL Server, online through RD Web and multi-user, with concurrency management.',
    `Built and runs The AI Resident, an experiment where an AI agent named Aggie has lived 24/7 on his own hardware since ${longMonth(facts.aggie.since)}.`
  ],
  knowsAbout: ['C#', '.NET', 'SQL Server', 'AWS', 'AWS Lambda', 'TypeScript', 'Next.js', 'React', 'Python', 'AI agents', 'LLM automation', 'Docker'],
  education: ['George Brown College', 'Ateneo de Manila University'],
  credential: {
    name: 'AWS Certified Developer - Associate',
    url: 'https://www.credly.com/badges/29c94a6c-0c31-4fe7-be44-79af401bcaf8'
  },
  sameAs: ['https://www.linkedin.com/in/francisvicta/', 'https://github.com/victafrancis'],
  image: `${SITE}/images/profile.png`
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': person.id,
        name: person.name,
        url: SITE,
        image: person.image,
        jobTitle: person.jobTitle,
        description: person.summary,
        address: { '@type': 'PostalAddress', addressRegion: 'ON', addressCountry: 'CA' },
        worksFor: { '@type': 'Organization', name: person.employer.name },
        alumniOf: person.education.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
        knowsAbout: person.knowsAbout,
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: person.credential.name,
          credentialCategory: 'certification',
          url: person.credential.url
        },
        sameAs: person.sameAs
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#site`,
        url: SITE,
        name: 'Francis Victa',
        author: { '@id': person.id }
      }
    ]
  }
}
