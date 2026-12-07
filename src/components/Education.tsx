import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'
import { MotionReveal } from './MotionReveal'
import { SectionHeader } from './SectionHeader'

export function Education() {
  return (
    <section id="education" className="border-b border-zinc-900 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Education"
          title="Academic background"
          description="Academic progression from secondary schooling and diploma engineering to B.Tech in Computer Science and Engineering."
        />

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-4 before:top-6 before:hidden before:w-px before:bg-zinc-800 sm:before:block">
          {EDUCATION.map((item, index) => (
            <MotionReveal key={item.id} delay={index * 0.08}>
              <div className="relative sm:pl-12">
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className="absolute left-[11px] top-7 hidden h-2.5 w-2.5 rounded-full border-2 border-indigo-400 bg-zinc-950 ring-4 ring-zinc-950 sm:block"
                />

                <article className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700/80 hover:bg-zinc-900/70">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-indigo-400">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-zinc-100">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-zinc-300">
                          {item.institution}
                        </p>
                        {item.location ? (
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-500">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {item.location}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:justify-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.period}
                      </span>

                      <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300">
                        {item.statusOrScore}
                      </span>
                    </div>
                  </div>

                  {item.highlights.length > 0 ? (
                    <ul className="mt-5 space-y-2 border-t border-zinc-800/70 pt-4 text-sm text-zinc-400">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
