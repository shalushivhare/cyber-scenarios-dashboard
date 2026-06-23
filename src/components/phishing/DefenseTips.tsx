import { ShieldCheck, ShieldHalf } from 'lucide-react'
import type { DefenseTip } from '../../types/scenario'

interface DefenseTipsProps {
  tips: DefenseTip[]
}

export function DefenseTips({ tips }: DefenseTipsProps) {
  return (
    <section className="rounded-2xl bg-cyber-card/60 p-5 ring-1 ring-cyber-border">
      <h3 className="text-sm font-semibold text-white">Defense Playbook</h3>
      <p className="mt-0.5 text-xs text-cyber-muted">
        Practical steps to protect yourself and your organization
      </p>

      <ul className="mt-4 space-y-3">
        {tips.map((tip) => (
          <li
            key={tip.id}
            className="flex items-start gap-3 rounded-xl bg-cyber-surface/60 p-4 ring-1 ring-cyber-border"
          >
            {tip.priority === 'essential' ? (
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyber-accent" />
            ) : (
              <ShieldHalf className="mt-0.5 h-4 w-4 shrink-0 text-cyber-muted" />
            )}
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-white">{tip.title}</p>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wide ${
                    tip.priority === 'essential'
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'bg-white/5 text-cyber-muted'
                  }`}
                >
                  {tip.priority}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {tip.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
