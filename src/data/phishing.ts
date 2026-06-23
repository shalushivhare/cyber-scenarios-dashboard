import type { DefenseTip, RedFlag, TimelineStep } from '../types/scenario'

export const phishingTimeline: TimelineStep[] = [
  {
    id: 'recon',
    phase: '01',
    title: 'Reconnaissance',
    description:
      'Attacker harvests public info — LinkedIn profiles, org charts, recent news — to craft a believable pretext.',
    duration: 'Days–Weeks',
  },
  {
    id: 'craft',
    phase: '02',
    title: 'Email Crafting',
    description:
      'A spoofed sender, urgent subject line, and branded HTML template mimic a trusted entity like IT or payroll.',
    duration: 'Hours',
  },
  {
    id: 'deliver',
    phase: '03',
    title: 'Delivery',
    description:
      'The email reaches inboxes. SPF/DKIM gaps or look-alike domains help it bypass basic filters.',
    duration: 'Minutes',
  },
  {
    id: 'click',
    phase: '04',
    title: 'User Interaction',
    description:
      'Victim clicks a malicious link or opens an attachment, triggering credential harvesting or malware drop.',
    duration: 'Seconds',
  },
  {
    id: 'exploit',
    phase: '05',
    title: 'Exploitation',
    description:
      'Stolen credentials enable account takeover; malware establishes persistence and lateral movement.',
    duration: 'Hours',
  },
]

export const phishingEmail = {
  from: 'IT Security <security@corp-secure.com>',
  displayFrom: 'IT Security Team',
  to: 'you@yourcompany.com',
  subject: 'URGENT: Password expires in 24 hours — verify now',
  date: 'Mon, Jun 22, 2026 9:14 AM',
  body: `Dear Employee,

Our records indicate your corporate password will expire within 24 hours. To avoid losing access to email, VPN, and internal systems, you must verify your identity immediately.

Click the link below to confirm your credentials and reset your password:

https://corp-secure.com/login/verify-account?id=8847291

Failure to verify within 24 hours will result in account suspension. If you have questions, reply to this email.

Thank you,
IT Security Team
Corporate Helpdesk`,
}

export const phishingRedFlags: RedFlag[] = [
  {
    id: 'sender',
    label: 'Suspicious sender domain',
    hint: 'corp-secure.com is not your company domain — look-alike domains mimic legitimate senders.',
    start: 0,
    end: 42,
  },
  {
    id: 'urgency',
    label: 'Artificial urgency',
    hint: 'Pressure tactics ("URGENT", "24 hours", "immediately") rush victims past careful review.',
    start: 0,
    end: 55,
  },
  {
    id: 'generic',
    label: 'Generic greeting',
    hint: 'Legitimate IT notices usually address you by name, not "Dear Employee".',
    start: 0,
    end: 14,
  },
  {
    id: 'link',
    label: 'Deceptive hyperlink',
    hint: 'The URL uses a look-alike domain. Hover to inspect — never trust displayed link text alone.',
    start: 0,
    end: 52,
  },
  {
    id: 'threat',
    label: 'Threat of account lockout',
    hint: 'Fear of losing access is a classic social-engineering lever to bypass skepticism.',
    start: 0,
    end: 72,
  },
]

export const phishingDefenseTips: DefenseTip[] = [
  {
    id: 'verify',
    title: 'Verify out-of-band',
    description:
      'If an email asks for credentials or sensitive action, contact the sender through a known channel — not by replying to the email.',
    priority: 'essential',
  },
  {
    id: 'hover',
    title: 'Inspect links before clicking',
    description:
      'Hover over every link to reveal the actual URL. Watch for misspellings, subdomains, and shorteners.',
    priority: 'essential',
  },
  {
    id: 'mfa',
    title: 'Enable phishing-resistant MFA',
    description:
      'FIDO2/WebAuthn hardware keys or passkeys resist credential theft even when passwords are phished.',
    priority: 'essential',
  },
  {
    id: 'report',
    title: 'Report suspicious emails',
    description:
      'Use your organization\'s phishing report button. Early reports help security teams block campaigns fleet-wide.',
    priority: 'recommended',
  },
  {
    id: 'training',
    title: 'Regular security awareness',
    description:
      'Simulated phishing exercises keep teams sharp. Review real-world examples quarterly.',
    priority: 'recommended',
  },
]
