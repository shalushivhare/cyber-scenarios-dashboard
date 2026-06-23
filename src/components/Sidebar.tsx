import {
  Activity,
  Lock,
  MailWarning,
  Shield,
  UserX,
} from 'lucide-react'
import type { Scenario } from '../types/scenario'

const iconMap: Record<string, typeof Shield> = {
  'mail-warning': MailWarning,
  lock: Lock,
  activity: Activity,
  'user-x': UserX,
}

interface SidebarProps {
  scenarios: Scenario[]
  activeId: string
  onSelect: (id: string) => void
}

export function Sidebar({ scenarios, activeId, onSelect }: SidebarProps) {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-cyber-border bg-cyber-surface/80 backdrop-blur-xl">
      <div className="border-b border-cyber-border px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-500/20">
            <Shield className="h-5 w-5 text-cyber-accent" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-white">
              Cyber Scenarios
            </h1>
            <p className="text-xs text-cyber-muted">Interactive threat lab</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        <p className="mb-3 px-2 text-[11px] font-medium uppercase tracking-widest text-cyber-muted">
          Scenarios
        </p>
        <ul className="space-y-1.5">
          {scenarios.map((scenario) => {
            const Icon = iconMap[scenario.icon] ?? Shield
            const isActive = scenario.id === activeId
            const isDisabled = scenario.status === 'coming-soon'

            return (
              <li key={scenario.id}>
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => !isDisabled && onSelect(scenario.id)}
                  className={`group flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-all ${
                    isActive
                      ? 'bg-cyan-500/10 ring-1 ring-cyan-500/25'
                      : isDisabled
                        ? 'cursor-not-allowed opacity-45'
                        : 'hover:bg-white/5'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyber-accent'
                        : 'bg-white/5 text-cyber-muted group-hover:text-cyber-text'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`truncate text-sm font-medium ${
                          isActive ? 'text-white' : 'text-cyber-text'
                        }`}
                      >
                        {scenario.title}
                      </span>
                      {isDisabled && (
                        <span className="shrink-0 rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-cyber-muted">
                          Soon
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-cyber-muted">
                      {scenario.subtitle}
                    </p>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-cyber-border p-4">
        <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-transparent p-4 ring-1 ring-cyan-500/15">
          <p className="text-xs font-medium text-cyber-accent">Tip</p>
          <p className="mt-1 text-xs leading-relaxed text-cyber-muted">
            Click highlighted red flags in the email simulator to learn what attackers hide in plain sight.
          </p>
        </div>
      </div>
    </aside>
  )
}
