import {
  Code2,
  Database,
  Server,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolio'
import { MotionReveal } from './MotionReveal'
import { SectionHeader } from './SectionHeader'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'generative-ai': Sparkles,
  'ai-automation': Workflow,
  programming: Code2,
  backend: Server,
  databases: Database,
  tools: Wrench,
}

export function Skills() {
  return (
    <section id="skills" className="border-b border-zinc-900 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Core stack for AI engineering & automation"
          description="Technologies and frameworks I use to build Generative AI applications, retrieval pipelines, automation workflows, and backend APIs."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2
            return (
              <MotionReveal key={category.id} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700/90 hover:bg-zinc-900/70">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-indigo-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm text-zinc-400">{category.description}</p>

                  <ul
                    aria-label={`${category.title} skills`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

