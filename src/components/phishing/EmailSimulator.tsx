import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Eye, MousePointerClick } from 'lucide-react'
import type { RedFlag } from '../../types/scenario'

interface EmailSimulatorProps {
  email: {
    from: string
    displayFrom: string
    to: string
    subject: string
    date: string
    body: string
  }
  redFlags: RedFlag[]
  foundFlags: Set<string>
  onFlagFound: (id: string) => void
}

const bodyFlagTargets: Record<string, { line: number; text: string }> = {
  generic: { line: 0, text: 'Dear Employee,' },
  urgency: {
    line: 2,
    text: 'you must verify your identity immediately',
  },
  link: {
    line: 6,
    text: 'https://corp-secure.com/login/verify-account?id=8847291',
  },
  threat: { line: 8, text: 'account suspension' },
}

export function EmailSimulator({
  email,
  redFlags,
  foundFlags,
  onFlagFound,
}: EmailSimulatorProps) {
  const [hoveredFlag, setHoveredFlag] = useState<string | null>(null)
  const [showHints, setShowHints] = useState(false)

  const lines = email.body.split('\n')
  const totalFlags = redFlags.length
  const foundCount = foundFlags.size
  const progress = Math.round((foundCount / totalFlags) * 100)

  function handleLineClick(flagId: string) {
    if (!foundFlags.has(flagId)) {
      onFlagFound(flagId)
    }
  }

  function renderInteractiveLine(line: string, lineIndex: number) {
    const segments: { text: string; flagId?: string; found?: boolean }[] = []
    let remaining = line

    const lineFlags = redFlags.filter((flag) => {
      const target = bodyFlagTargets[flag.id]
      return target?.line === lineIndex
    })

    for (const flag of lineFlags) {
      const target = bodyFlagTargets[flag.id]
      if (!target) continue

      const idx = remaining.indexOf(target.text)
      if (idx === -1) continue

      if (idx > 0) {
        segments.push({ text: remaining.slice(0, idx) })
      }

      segments.push({
        text: target.text,
        flagId: flag.id,
        found: foundFlags.has(flag.id),
      })

      remaining = remaining.slice(idx + target.text.length)
    }

    if (remaining) {
      segments.push({ text: remaining })
    }

    if (segments.length === 0) {
      return <span>{line}</span>
    }

    return (
      <>
        {segments.map((seg, i) =>
          seg.flagId ? (
            <button
              key={`${seg.flagId}-${i}`}
              type="button"
              onClick={() => handleLineClick(seg.flagId!)}
              onMouseEnter={() => setHoveredFlag(seg.flagId!)}
              onMouseLeave={() => setHoveredFlag(null)}
              className={`cursor-pointer rounded px-0.5 transition-all ${
                seg.found
                  ? 'bg-emerald-500/20 text-emerald-300 underline decoration-emerald-500/50'
                  : showHints
                    ? 'animate-pulse-glow bg-red-500/20 text-red-300 underline decoration-red-500/50'
                    : 'hover:bg-red-500/15 hover:text-red-300 hover:underline hover:decoration-red-500/40'
              }`}
            >
              {seg.text}
            </button>
          ) : (
            <span key={i}>{seg.text}</span>
          ),
        )}
      </>
    )
  }

  return (
    <section className="rounded-2xl bg-cyber-card/60 ring-1 ring-cyber-border overflow-hidden">
      <div className="flex items-center justify-between border-b border-cyber-border px-5 py-4">
        <div className="flex items-center gap-2">
          <MousePointerClick className="h-4 w-4 text-cyber-accent" />
          <div>
            <h3 className="text-sm font-semibold text-white">Email Simulator</h3>
            <p className="text-xs text-cyber-muted">
              Click suspicious text to identify red flags
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowHints(!showHints)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
            showHints
              ? 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30'
              : 'bg-white/5 text-cyber-muted hover:text-cyber-text'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          {showHints ? 'Hide hints' : 'Show hints'}
        </button>
      </div>

      <div className="px-5 py-3">
        <div className="mb-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-cyber-border">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-xs text-cyber-muted">
            {foundCount}/{totalFlags}
          </span>
        </div>

        {foundCount === totalFlags && (
          <div className="mb-3 flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400 ring-1 ring-emerald-500/20">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            All red flags identified — great eye for deception!
          </div>
        )}
      </div>

      <div className="mx-5 mb-5 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex gap-2">
              <span className="w-14 shrink-0 text-slate-500">From:</span>
              <button
                type="button"
                onClick={() => handleLineClick('sender')}
                onMouseEnter={() => setHoveredFlag('sender')}
                onMouseLeave={() => setHoveredFlag(null)}
                className={`text-left ${
                  foundFlags.has('sender')
                    ? 'text-emerald-600 underline'
                    : showHints
                      ? 'text-red-600 underline'
                      : 'text-slate-800 hover:text-red-600 hover:underline'
                }`}
              >
                {email.from}
              </button>
            </div>
            <div className="flex gap-2">
              <span className="w-14 shrink-0 text-slate-500">To:</span>
              <span className="text-slate-800">{email.to}</span>
            </div>
            <div className="flex gap-2">
              <span className="w-14 shrink-0 text-slate-500">Subject:</span>
              <button
                type="button"
                onClick={() => handleLineClick('urgency')}
                onMouseEnter={() => setHoveredFlag('urgency')}
                onMouseLeave={() => setHoveredFlag(null)}
                className={`text-left font-medium ${
                  foundFlags.has('urgency')
                    ? 'text-emerald-600 underline'
                    : showHints
                      ? 'text-red-600 underline'
                      : 'text-slate-900 hover:text-red-600 hover:underline'
                }`}
              >
                {email.subject}
              </button>
            </div>
            <div className="flex gap-2">
              <span className="w-14 shrink-0 text-slate-500">Date:</span>
              <span className="text-slate-600">{email.date}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 px-4 py-4 text-sm leading-relaxed text-slate-700">
          {lines.map((line, i) => (
            <p key={i}>{renderInteractiveLine(line, i)}</p>
          ))}
        </div>
      </div>

      {hoveredFlag && (
        <div className="mx-5 mb-5 flex items-start gap-2 rounded-xl bg-amber-500/10 px-4 py-3 ring-1 ring-amber-500/20">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <p className="text-xs font-medium text-amber-300">
              {redFlags.find((f) => f.id === hoveredFlag)?.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-200/70">
              {redFlags.find((f) => f.id === hoveredFlag)?.hint}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
