import type { Scenario } from '../types/scenario'

export const scenarios: Scenario[] = [
  {
    id: 'phishing',
    title: 'Phishing Attack',
    subtitle: 'Social engineering via deceptive email',
    description:
      'Explore how attackers craft convincing emails to steal credentials, deploy malware, or bypass security controls — and learn to spot the red flags.',
    severity: 'high',
    status: 'available',
    icon: 'mail-warning',
    tags: ['Email', 'Social Engineering', 'Credentials'],
    stats: [
      { label: 'Global cost (2024)', value: '$4.88B' },
      { label: 'Avg. breach cost', value: '$4.45M' },
      { label: 'Success rate', value: '3.4%' },
    ],
  },
  {
    id: 'ransomware',
    title: 'Ransomware',
    subtitle: 'Encrypt, extort, disrupt operations',
    description:
      'Walk through a ransomware kill chain from initial access to encryption and ransom demand.',
    severity: 'critical',
    status: 'coming-soon',
    icon: 'lock',
    tags: ['Malware', 'Encryption', 'Extortion'],
    stats: [
      { label: 'Avg. downtime', value: '24 days' },
      { label: 'Recovery rate', value: '46%' },
      { label: 'Avg. ransom', value: '$1.54M' },
    ],
  },
  {
    id: 'ddos',
    title: 'DDoS Attack',
    subtitle: 'Overwhelm services with traffic floods',
    description:
      'See how botnets amplify traffic to take down websites, APIs, and critical infrastructure.',
    severity: 'high',
    status: 'coming-soon',
    icon: 'activity',
    tags: ['Network', 'Availability', 'Botnet'],
    stats: [
      { label: 'Peak attack size', value: '3.8 Tbps' },
      { label: 'Avg. duration', value: '4 hrs' },
      { label: 'Cost per hour', value: '$40K' },
    ],
  },
  {
    id: 'insider',
    title: 'Insider Threat',
    subtitle: 'Trusted users abusing access',
    description:
      'Understand how malicious or negligent insiders exfiltrate data and evade detection.',
    severity: 'high',
    status: 'coming-soon',
    icon: 'user-x',
    tags: ['Access Abuse', 'Data Exfil', 'Trust'],
    stats: [
      { label: 'Incidents/year', value: '34%' },
      { label: 'Detection time', value: '77 days' },
      { label: 'Avg. loss', value: '$15.4M' },
    ],
  },
]

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id)
}
