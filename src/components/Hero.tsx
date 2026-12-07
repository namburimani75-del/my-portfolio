import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Bot, Cpu, MapPin, Workflow } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { ResumeButton } from './ResumeButton'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-900 bg-subtle-grid py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle top radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
                Open to Generative AI &amp; AI Automation Internships
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-3 text-xl font-medium text-indigo-400 sm:text-2xl"
            >
              {PERSONAL_INFO.role}
            </motion.p>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {PERSONAL_INFO.headlineSummary}
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-start gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/60 bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <ResumeButton variant="secondary" />

              <div className="flex items-center gap-2.5 sm:ml-1">
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Architectural Developer Profile Card */}
          <motion.div {...fadeUp(0.2)} className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/80" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-zinc-500">developer.profile</span>
              </div>

              <div className="mt-5 flex justify-center">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full bg-indigo-500/20 blur-xl"
                  />
                  <div className="relative h-28 w-28 overflow-hidden rounded-full border border-indigo-400/35 bg-zinc-950 ring-4 ring-indigo-500/10 shadow-lg shadow-indigo-950/50 sm:h-32 sm:w-32">
                    <img
                      src={PERSONAL_INFO.profilePhotoPath}
                      alt={PERSONAL_INFO.name}
                      className="h-full w-full scale-[1.03] object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-zinc-800/70 bg-zinc-950/60 p-3.5">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      Core Focus
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-200">
                      LLMs, RAG Pipelines &amp; AI Agents
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-zinc-800/70 bg-zinc-950/60 p-3.5">
                  <Workflow className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      Automation &amp; APIs
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-200">
                      LangChain, LangGraph, n8n, FastAPI
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-zinc-800/70 bg-zinc-950/60 p-3.5">
                  <Bot className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      Target Internships
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-200">
                      {PERSONAL_INFO.targetRoles.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span className="font-mono text-zinc-500">B.Tech CSE (2025–2028)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
