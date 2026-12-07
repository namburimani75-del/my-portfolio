import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { PERSONAL_INFO } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { MotionReveal } from './MotionReveal'
import { SectionHeader } from './SectionHeader'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${PERSONAL_INFO.email}`
    }
  }

  const handleComposeMail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formattedSubject = encodeURIComponent(
      subject.trim() || 'Internship Opportunity — Generative AI / AI Automation',
    )
    const formattedBody = encodeURIComponent(
      `${message.trim()}${senderName.trim() ? `\n\nBest regards,\n${senderName.trim()}` : ''}`,
    )
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${formattedSubject}&body=${formattedBody}`
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let's connect"
          description="Actively looking for Generative AI Developer Intern and AI Automation Intern opportunities. Feel free to reach out via email or connect on GitHub and LinkedIn."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <MotionReveal className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-sm font-medium text-zinc-100 hover:text-indigo-300"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700 hover:bg-zinc-900/75"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 group-hover:text-white">
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-zinc-100">
                    github.com/namburimani75-del
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-400"
                aria-hidden="true"
              />
            </a>

            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700 hover:bg-zinc-900/75"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 group-hover:text-white">
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-zinc-100">
                    in/n-nagamanikanta-751b303ba
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-400"
                aria-hidden="true"
              />
            </a>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleComposeMail}
              className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 sm:p-8"
            >
              <h3 className="text-base font-semibold text-zinc-100">
                Send a direct email
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Opens your default email client with a prefilled message to{' '}
                <span className="font-mono text-zinc-300">{PERSONAL_INFO.email}</span>.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or Team Name"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Generative AI Intern Role"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the internship role, team, or project..."
                  className="w-full resize-y rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/60 bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  )
}
