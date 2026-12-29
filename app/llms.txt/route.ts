import { facts, person, SITE } from '@/lib/data/shared'

// A short plain-text profile for AI tools, at /llms.txt. Built from the same facts as the pages.
export const dynamic = 'force-static'

export function GET() {
  const body = `# ${person.name}

> ${person.headline}. ${person.location}.

${person.summary}

## Current role
- ${person.jobTitle} at ${person.employer.name}, since ${person.employer.since}.

## Recent wins
${person.wins.map((w) => `- ${w}`).join('\n')}

## Projects
- ${facts.aggie.name}: an AI experiment where an agent named Aggie has lived 24/7 since ${facts.aggie.since}, with her own memory, free time and a village of AI neighbours. Case study: ${SITE}/lab/aggie
- ${facts.sermons.name}: AWS Lambda summarizes each week's church sermon with Gemini and emails it; a home GPU pipeline turns it into a private podcast (Whisper, Claude, Kokoro).
- ${facts.gpu.name}: an in-house asset generator on a local GPU (ComfyUI, open-source image models) that draws game sprites and illustrations for his projects.
- Games: Brain Byte (https://victafrancis.github.io/brain-byte/), Golden Saucer (https://victafrancis.github.io/high-low-strategy-game/), Word Duel (https://word-duel-ten.vercel.app).

## Certification
- ${person.credential.name}: ${person.credential.url}

## Education
${person.education.map((e) => `- ${e}`).join('\n')}

## Pages
- Home (interactive pixel-art studio): ${SITE}/
- Full portfolio, experience and skills: ${SITE}/lab
- Résumé: ${SITE}/resume
- LinkedIn (best way to get in touch): ${person.sameAs[0]}
- GitHub: ${person.sameAs[1]}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
