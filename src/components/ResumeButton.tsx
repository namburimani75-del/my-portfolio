import { Download, FileCheck2 } from 'lucide-react'
import { useState } from 'react'
import { PERSONAL_INFO } from '../data/portfolio'

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'compact'
  className?: string
  showHelperText?: boolean
}

export function ResumeButton({
  variant = 'secondary',
  className = '',
}: ResumeButtonProps) {
  const [downloaded, setDownloaded] = useState(false)

  const handleDownloadClick = () => {
    setDownloaded(true)
    window.setTimeout(() => setDownloaded(false), 3000)
  }

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-400'

  const variantStyles = {
    primary:
      'bg-indigo-600 px-5 py-2.5 text-sm text-white hover:bg-indigo-500 border border-indigo-500/60',
    secondary:
      'bg-zinc-900 px-5 py-2.5 text-sm text-zinc-100 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700',
    compact:
      'bg-zinc-900/80 px-3.5 py-2 text-xs text-zinc-200 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700',
  }

  return (
    <a
      href={PERSONAL_INFO.resumePath}
      download={PERSONAL_INFO.resumeFileName}
      onClick={handleDownloadClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {downloaded ? (
        <FileCheck2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
      ) : (
        <Download className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{downloaded ? 'Resume Downloaded' : 'Download Resume'}</span>
    </a>
  )
}
