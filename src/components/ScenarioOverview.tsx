import { SeverityBadge } from './SeverityBadge'
import type { Scenario } from '../types/scenario'

interface ScenarioOverviewProps {
  scenario: Scenario
}

export function ScenarioOverview({ scenario }: ScenarioOverviewProps) {
  return (
    <section className="animate-fade-in-up">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {scenario.title}
            </h2>
            <SeverityBadge severity={scenario.severity} />
          </div>
          <p className="mt-1 text-sm text-cyber-muted">{scenario.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {scenario.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-cyber-muted ring-1 ring-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
        {scenario.description}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {scenario.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-cyber-card/60 p-4 ring-1 ring-cyber-border glow-accent"
          >
            <p className="text-xs text-cyber-muted">{stat.label}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-cyber-accent">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
