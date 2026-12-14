import { TopBar } from '@/components/lab/TopBar'
import { Hero } from '@/components/lab/Hero'
import { NowRunning } from '@/components/lab/NowRunning'
import { ExperimentLog } from '@/components/lab/ExperimentLog'
import { GitLog } from '@/components/lab/GitLog'
import { EmbeddingSpace } from '@/components/lab/EmbeddingSpace'
import { TrainingData } from '@/components/lab/TrainingData'
import { OutsideData } from '@/components/lab/OutsideData'
import { Contact } from '@/components/lab/Contact'
import { ReducedMotion } from '@/components/lab/ReducedMotion'

export const metadata = {
  title: 'Francis Victa: experience, projects and skills | Lab',
  description:
    'Francis Victa, software developer at Entegra Solutions and AWS Certified Developer: work history, recent wins, AI agent projects, skills and how to get in touch.',
  alternates: { canonical: '/lab' }
}

export default function LabSpecsPage() {
  return (
    <main className="relative min-h-screen text-paper">
      <div className="lab-backdrop" aria-hidden="true" />
      <div className="lab-grain" aria-hidden="true" />
      <ReducedMotion>
      <div className="relative z-10">
        <TopBar />
        <Hero />
        <NowRunning />
        <ExperimentLog />
        <GitLog />
        <EmbeddingSpace />
        <TrainingData />
        <OutsideData />
        <Contact />
      </div>
      </ReducedMotion>
    </main>
  )
}
