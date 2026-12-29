import { Studio } from '@/components/studio/Studio'
import { facts, person } from '@/lib/data/shared'

export default function Home() {
  return (
    <>
      <Studio />
      {/* The studio is drawn on a canvas, so here is the same room in words, for screen readers and search tools. */}
      <section className="sr-only" aria-label="About Francis Victa">
        <h2>{person.name}: {person.headline}</h2>
        <p>{person.summary}</p>
        <p>
          {person.jobTitle} at {person.employer.name}. {person.location}.
        </p>
        <h3>Recent wins</h3>
        <ul>
          {person.wins.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <h3>What is in the studio</h3>
        <ul>
          <li>The monitor: {facts.aggie.name}, an AI experiment where an agent named Aggie has lived 24/7 since {facts.aggie.since}.</li>
          <li>The jars: experiments such as {facts.gpu.name}, {facts.sermons.name}, {facts.longStory.name} and Sprout.</li>
          <li>The arcade: Brain Byte, Golden Saucer and Word Duel, games playable in the browser.</li>
          <li>The guitar: his music, with songs by Never the Strangers and Banana Nation.</li>
          <li>The photo: the Little Bloom Photography website he designed and built.</li>
          <li>The banner: his volunteer tech work for the charities GIFT Canada and Camp Moses.</li>
        </ul>
        <p>
          <a href="/lab">Full portfolio, experience and skills</a> · <a href="/lab/aggie">AI Resident case study</a> ·{' '}
          <a href="/resume">Résumé</a> · <a href={person.sameAs[0]} rel="me">LinkedIn</a> ·{' '}
          <a href={person.sameAs[1]} rel="me">GitHub</a>
        </p>
      </section>
    </>
  )
}
