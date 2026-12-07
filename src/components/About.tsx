import { Layers, Sparkles, Workflow } from 'lucide-react'
import { ABOUT_CONTENT } from '../data/portfolio'
import { MotionReveal } from './MotionReveal'
import { SectionHeader } from './SectionHeader'

const PILLAR_ICONS = [Sparkles, Workflow, Layers]

export function About() {
  return (
    <section id="about" className="border-b border-zinc-900 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Building practical AI systems from concept to API"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <MotionReveal className="space-y-5 text-base leading-relaxed text-zinc-300 lg:col-span-5">
            <p>{ABOUT_CONTENT.intro}</p>
            <p className="text-zinc-400">{ABOUT_CONTENT.focus}</p>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
              return (
                <MotionReveal key={pillar.title} delay={idx * 0.06}>
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700/80 hover:bg-zinc-900/70">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-medium text-zinc-100">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </MotionReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

