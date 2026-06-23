import { useState } from 'react'
import { ScenarioOverview } from '../ScenarioOverview'
import { AttackTimeline } from './AttackTimeline'
import { EmailSimulator } from './EmailSimulator'
import { RedFlagsPanel } from './RedFlagsPanel'
import { DefenseTips } from './DefenseTips'
import { getScenario } from '../../data/scenarios'
import {
  phishingDefenseTips,
  phishingEmail,
  phishingRedFlags,
  phishingTimeline,
} from '../../data/phishing'

export function PhishingScenario() {
  const scenario = getScenario('phishing')!
  const [foundFlags, setFoundFlags] = useState<Set<string>>(new Set())

  function handleFlagFound(id: string) {
    setFoundFlags((prev) => new Set([...prev, id]))
  }

  return (
    <div className="space-y-8">
      <ScenarioOverview scenario={scenario} />
      <AttackTimeline steps={phishingTimeline} />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <EmailSimulator
          email={phishingEmail}
          redFlags={phishingRedFlags}
          foundFlags={foundFlags}
          onFlagFound={handleFlagFound}
        />
        <RedFlagsPanel redFlags={phishingRedFlags} foundFlags={foundFlags} />
      </div>

      <DefenseTips tips={phishingDefenseTips} />
    </div>
  )
}
