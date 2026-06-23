import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { PhishingScenario } from './components/phishing/PhishingScenario'
import { scenarios } from './data/scenarios'

function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-cyber-border">
        <span className="font-mono text-2xl text-cyber-muted">?</span>
      </div>
      <h2 className="mt-6 text-xl font-semibold text-white">Coming Soon</h2>
      <p className="mt-2 max-w-sm text-sm text-cyber-muted">
        This scenario is under development. Start with the Phishing Attack module to explore interactive threat simulations.
      </p>
    </div>
  )
}

export default function App() {
  const [activeScenario, setActiveScenario] = useState('phishing')

  return (
    <div className="cyber-grid flex min-h-screen">
      <Sidebar
        scenarios={scenarios}
        activeId={activeScenario}
        onSelect={setActiveScenario}
      />

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
          {activeScenario === 'phishing' ? (
            <PhishingScenario />
          ) : (
            <ComingSoon />
          )}
        </div>
      </main>
    </div>
  )
}
