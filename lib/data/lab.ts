import { facts } from './shared'

// Content for the "lab" redesign: the hero's temperature tagline and the experiments
// that are running right now. Edit freely; nothing here is fetched.

export interface Completion {
  temperature: number
  label: string
  text: string
}

// The hero samples one of these depending on the temperature slider.
export const heroCompletions: Completion[] = [
  {
    temperature: 0,
    label: 'deterministic',
    text: 'Software developer, AWS certified. I build reliable, well documented systems in .NET and on AWS, and AI agents and automation on the side.'
  },
  {
    temperature: 0.7,
    label: 'balanced',
    text: 'I build software for a living and AI projects for fun: an agent that runs around the clock, a pipeline that turns sermons into a podcast, and small tools that take manual work off my plate.'
  },
  {
    temperature: 1.2,
    label: 'creative',
    text: 'Former band guitarist turned developer. I gave an AI her own pixel-art room, a village of AI neighbours and a job as mayor, and now I mostly take notes.'
  },
  {
    temperature: 1.8,
    label: 'unhinged',
    text: 'serverless? yes. sleep? asynchronous. right now a basement GPU is drawing tiny houses while a pixel cat supervises 🐈'
  }
]

export interface LiveExperiment {
  id: string
  name: string
  kind: string
  status: 'RUNNING' | 'IN DEV' | 'SHIPPED'
  since: string
  blurb: string
  stack: string[]
  log: string[]
  link?: { label: string; href: string }
}

export const liveExperiments: LiveExperiment[] = [
  {
    id: 'aggie',
    name: facts.aggie.name,
    kind: 'AI experiment',
    status: 'RUNNING',
    since: facts.aggie.since,
    blurb:
      'An experiment in giving an AI a life of its own. Aggie runs 24/7 in Docker on my basement PC. In her world she is a pixel bunny with a room she decorates, free time she spends however she likes, a memory she recalls by meaning, and a village of AI neighbours who elected her mayor.',
    stack: facts.aggie.stack,
    log: [
      'free_time: painting a snowy lakeshore lantern',
      'research: when do Uji tea growers shade their plants?',
      'village: met Zib at the market, shared tea and honey',
      'mayor: new building started on the East Meadow',
      'night: rewrote her long-term memory',
      'gazette: printed today\'s town paper',
      'health: ok'
    ]
  },
  {
    id: 'long-story',
    name: facts.longStory.name,
    kind: 'Infinite story creator',
    status: 'IN DEV',
    since: facts.longStory.since,
    blurb:
      'An infinite story creator: AI writes an adventure that never has to end. The AI narrates; the app tracks gold, belongings and relationships so the story stays honest. Players bring any OpenRouter model, and scenes can be illustrated with various image models, like Nano Banana.',
    stack: facts.longStory.stack,
    log: [
      'player> look around',
      'narrator: streaming the next scene',
      'world: belongings += "brass key"',
      'image: scene sent to the image model',
      'save: adventure checkpoint'
    ]
  },
  {
    id: 'gpu-studio',
    name: facts.gpu.name,
    kind: 'In-house asset generator',
    status: 'RUNNING',
    since: facts.gpu.since,
    blurb:
      'A self-hosted, in-house asset generator on an 8 GB GTX 1070 Ti. My AI tools call it whenever a project needs art (sprites, characters, icons, animation frames, illustrations): they write the prompt, the GPU draws several versions with open-source models, and the best one is kept. Local, private and $0 a picture.',
    stack: facts.gpu.stack,
    log: [
      'request: pixel sprite for a game',
      'gpu: drew 9 versions locally',
      'review: picked version 4 of 9',
      'sprite: cut and saved to the project',
      'cost: $0.00'
    ]
  },
  {
    id: 'sermon-pod',
    name: facts.sermons.name,
    kind: 'AI audio pipeline',
    status: 'RUNNING',
    since: facts.sermons.since,
    blurb:
      "AWS Lambda summarizes each week's sermon with Gemini and emails it. The home PC then transcribes it with Whisper, writes a fuller summary with Claude and reads it in Kokoro voices: a private podcast for the car.",
    stack: facts.sermons.stack,
    log: [
      'eventbridge: weekly trigger fired',
      'gemini: recap emailed',
      'whisper: transcribed the sermon on the GPU',
      'claude: wrote the long summary',
      'kokoro: new episode in the feed'
    ],
    link: facts.sermons.links[0]
  }
]

export const labStats = [
  { value: '2018', label: 'writing code since' },
  { value: '16', label: 'projects in the log' },
  { value: '1', label: 'agent awake right now' },
  { value: '$0', label: 'per GPU picture' }
]
