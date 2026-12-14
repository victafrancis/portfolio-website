export type TechStackGroup = {
  label: string
  color: string
  borderColor: string
  items: string[]
}

export const techStackGroups: TechStackGroup[] = [
  {
    label: 'Web / Software',
    color: 'text-sky-500',
    borderColor: 'border-sky-500/40',
    items: ['C#', '.NET', 'WPF', 'TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'HTML & CSS', 'Java', 'PHP', 'ASP.NET', 'VBA for Excel']
  },
  {
    label: 'Database',
    color: 'text-emerald-500',
    borderColor: 'border-emerald-500/40',
    items: ['SQL Server', 'PostgreSQL', 'SQLite', 'DynamoDB', 'MySQL', 'MongoDB', 'Redis', 'Data Modeling', 'ETL Pipelines', 'Database Migrations']
  },
  {
    label: 'Cloud / AWS',
    color: 'text-orange-500',
    borderColor: 'border-orange-500/40',
    items: ['AWS Lambda', 'EventBridge', 'API Gateway', 'S3', 'IAM', 'SES', 'CloudWatch', 'Amplify', 'EC2', 'RDS', 'Vercel', 'Docker', 'GCP']
  },
  {
    label: 'Architecture & Workflow',
    color: 'text-violet-500',
    borderColor: 'border-violet-500/40',
    items: ['Serverless', 'REST APIs', 'Concurrency & Locking', 'Performance Tuning', 'Multi-user Systems', 'Git', 'Agile', 'Microservices']
  },
  {
    label: 'Data / ML / Analytics',
    color: 'text-amber-500',
    borderColor: 'border-amber-500/40',
    items: ['Pandas', 'NumPy', 'Scikit-Learn', 'Keras', 'Power BI', 'Tableau', 'Excel']
  },
  {
    label: 'AI / Agents',
    color: 'text-rose-500',
    borderColor: 'border-rose-500/40',
    items: ['Claude', 'Claude Code', 'Agents', 'OpenRouter', 'OpenAI', 'Gemini', 'Embeddings', 'Ollama', 'ComfyUI', 'FLUX', 'Whisper', 'Kokoro TTS', 'Cursor', 'GitHub Copilot']
  }
]

// What I reach for today; everything else in the groups is "used before".
export const usingNow = new Set<string>([
  'C#', '.NET', 'WPF', 'TypeScript', 'Python', 'React', 'Next.js', 'Node.js', 'Tailwind CSS',
  'SQL Server', 'SQLite', 'PostgreSQL', 'DynamoDB', 'Data Modeling', 'Database Migrations',
  'AWS Lambda', 'EventBridge', 'API Gateway', 'S3', 'SES', 'Vercel', 'Docker',
  'Serverless', 'REST APIs', 'Concurrency & Locking', 'Performance Tuning', 'Multi-user Systems', 'Git',
  'Claude', 'Claude Code', 'Agents', 'OpenRouter', 'Gemini', 'Embeddings', 'Ollama', 'ComfyUI', 'FLUX', 'Whisper', 'Kokoro TTS'
])

export const techStack = techStackGroups.flatMap((group) => group.items)

export type TechStackItem = typeof techStack[number]
