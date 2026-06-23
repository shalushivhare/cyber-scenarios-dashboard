export type Severity = 'critical' | 'high' | 'medium' | 'low'

export type ScenarioStatus = 'available' | 'coming-soon'

export interface Scenario {
  id: string
  title: string
  subtitle: string
  description: string
  severity: Severity
  status: ScenarioStatus
  icon: string
  tags: string[]
  stats: {
    label: string
    value: string
  }[]
}

export interface TimelineStep {
  id: string
  phase: string
  title: string
  description: string
  duration: string
}

export interface RedFlag {
  id: string
  label: string
  hint: string
  start: number
  end: number
}

export interface DefenseTip {
  id: string
  title: string
  description: string
  priority: 'essential' | 'recommended'
}
