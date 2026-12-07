import { Award, CalendarCheck, ExternalLink, Link2Off, Trophy } from 'lucide-react'
import { CREDENTIALS } from '../data/portfolio'
import { MotionReveal } from './MotionReveal'
import { SectionHeader } from './SectionHeader'

export function Certifications() {
  return (
    <section id="certifications" className="border-b border-zinc-900 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications & Achievements"
          title="Credentials & hackathons"
          description="Verified project completions, academy participation credentials, and hackathon achievements."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CREDENTIALS.map((item, index) => {
            const lowerType = item.type.toLowerCase()
            const Icon = lowerType.includes('hackathon')
              ? Trophy
              : lowerType.includes('event') || lowerType.includes('participation')
                ? CalendarCheck
                : Award
            return (
              <MotionReveal key={item.id} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700/80 hover:bg-zinc-900/70">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-indigo-300">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-indigo-400" aria-hidden="true" />
                        <span>{item.type}</span>
                      </span>
                      <span className="shrink-0 font-mono text-xs text-zinc-500">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold leading-snug text-zinc-100">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-zinc-400">
                      {item.issuer}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-800/70 pt-4">
                    {item.certificateUrl ? (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-indigo-500/50 hover:bg-zinc-900 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                        <span>{item.ctaLabel ?? 'View Certificate'}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-zinc-500">
                        <Link2Off className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Certificate link placeholder</span>
                      </span>
                    )}
                  </div>
                </article>
              </MotionReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

