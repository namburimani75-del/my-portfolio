import { ExternalLink, FolderGit2 } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'
import type { ProjectItem } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  const githubHref = project.githubUrl ?? PERSONAL_INFO.links.github
  const hasSpecificRepo = Boolean(project.githubUrl)
  const hasLiveDemo = Boolean(project.liveDemoUrl)

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-200 hover:border-indigo-500/40 hover:bg-zinc-900/75">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-400">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.category}</span>
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
      </div>

      <div className="mt-6">
        <ul aria-label={`${project.title} technologies`} className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-zinc-800/70 pt-4">
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              hasSpecificRepo
                ? `View ${project.title} repository on GitHub`
                : `View Naga Manikanta Namburi GitHub profile for ${project.title}`
            }
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{hasSpecificRepo ? 'GitHub Repo' : 'GitHub'}</span>
          </a>

          {hasLiveDemo && project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${project.title}`}
              className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/50 bg-indigo-600/90 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
