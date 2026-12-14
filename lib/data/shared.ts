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
    name: 'Aggie',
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
