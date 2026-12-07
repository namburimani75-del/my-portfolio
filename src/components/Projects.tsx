import { PROJECTS } from '../data/portfolio'
import { MotionReveal } from './MotionReveal'
import { ProjectCard } from './ProjectCard'
import { SectionHeader } from './SectionHeader'

export function Projects() {
  return (
    <section id="projects" className="border-b border-zinc-900 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Featured Projects"
          title="Applied Generative AI & automation work"
          description="Selected projects spanning Generative AI applications, Retrieval-Augmented Generation, study assistants, and automated workflows."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <MotionReveal key={project.id} delay={index * 0.05} className="h-full">
              <ProjectCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
