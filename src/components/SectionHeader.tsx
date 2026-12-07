import { MotionReveal } from './MotionReveal'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <MotionReveal className="mb-12 max-w-2xl">
      <div className="mb-3 flex items-center gap-2.5 text-xs font-medium tracking-widest text-indigo-400 uppercase font-mono">
        <span>{index}</span>
        <span className="h-px w-6 bg-indigo-500/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-zinc-400">
          {description}
        </p>
      ) : null}
    </MotionReveal>
  )
}

