import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import type { TimelineStep } from '../types/scenario'

interface AttackTimelineProps {
  steps: TimelineStep[]
}

export function AttackTimeline({ steps }: AttackTimelineProps) {
  const [activeStep, setActiveStep] = useState(steps[0]?.id ?? '')

  const current = steps.find((s) => s.id === activeStep) ?? steps[0]

  return (
    <section className="rounded-2xl bg-cyber-card/60 p-6 ring-1 ring-cyber-border">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Attack Timeline</h3>
          <p className="mt-0.5 text-xs text-cyber-muted">
            Click each phase to explore the kill chain
          </p>
        </div>
        {current && (
          <span className="font-mono text-xs text-cyber-accent">
            {current.duration}
          </span>
        )}
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2">
        {steps.map((step, index) => {
          const isActive = step.id === activeStep
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(step.id)}
              className={`group flex min-w-[120px] flex-1 flex-col items-center gap-2 rounded-xl px-3 py-3 transition-all ${
                isActive
                  ? 'bg-cyan-500/10 ring-1 ring-cyan-500/30'
                  : 'hover:bg-white/5'
              }`}
            >
              <span
                className={`font-mono text-xs ${
                  isActive ? 'text-cyber-accent' : 'text-cyber-muted'
                }`}
              >
                {step.phase}
              </span>
              <span
                className={`text-center text-xs font-medium leading-tight ${
                  isActive ? 'text-white' : 'text-cyber-muted'
                }`}
              >
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <ChevronRight className="absolute hidden h-3 w-3 text-cyber-muted" />
              )}
            </button>
          )
        })}
      </div>

      {current && (
        <div
          key={current.id}
          className="mt-4 animate-fade-in-up rounded-xl bg-cyber-surface/80 p-4 ring-1 ring-cyber-border"
        >
          <h4 className="text-sm font-medium text-white">{current.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {current.description}
          </p>
        </div>
      )}
    </section>
  )
}
