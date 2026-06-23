import { AlertCircle, CheckCircle2 } from 'lucide-react'
import type { RedFlag } from '../../types/scenario'

interface RedFlagsPanelProps {
  redFlags: RedFlag[]
  foundFlags: Set<string>
}

export function RedFlagsPanel({ redFlags, foundFlags }: RedFlagsPanelProps) {
  return (
    <section className="rounded-2xl bg-cyber-card/60 p-5 ring-1 ring-cyber-border">
      <h3 className="text-sm font-semibold text-white">Red Flag Checklist</h3>
      <p className="mt-0.5 text-xs text-cyber-muted">
        Track what you&apos;ve discovered in the email
      </p>

      <ul className="mt-4 space-y-2">
        {redFlags.map((flag) => {
          const found = foundFlags.has(flag.id)
          return (
            <li
              key={flag.id}
              className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-all ${
                found
                  ? 'bg-emerald-500/10 ring-1 ring-emerald-500/20'
                  : 'bg-white/[0.02] ring-1 ring-cyber-border'
              }`}
            >
              {found ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyber-muted" />
              )}
              <div>
                <p
                  className={`text-sm font-medium ${
                    found ? 'text-emerald-300' : 'text-slate-400'
                  }`}
                >
                  {flag.label}
                </p>
                {found && (
                  <p className="mt-1 text-xs leading-relaxed text-emerald-400/70">
                    {flag.hint}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
