import { Organization, Opportunity, Decision, EvidenceItem, AuditLog } from '../types';

export const INITIAL_ORGANIZATIONS: Organization[] = [
  {
    id: 'org-1',
    name: 'AS Industrial & Mining Corp',
    domain: 'Mining',
    description: 'Primary exploration, deep-resource mapping, and real-time telemetry integration in the Baluchistan-Chagai copper-gold belt.',
    createdAt: '2026-01-10'
  },
  {
    id: 'org-2',
    name: 'AS Defense & Aerospace',
    domain: 'Defense',
    description: 'Sovereign communication arrays, tactical multi-agent drone ports, and localized secure routing nodes.',
    createdAt: '2026-03-15'
  }
];

export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    orgId: 'org-1',
    title: 'Chagai Copper-Gold Telemetry Upgrade',
    description: 'Deploying local multi-agent RF mesh networks and real-time remote telemetry to capture deep structural anomalies and monitor heavy drill alignment in Baluchistan\'s main mining corridor.',
    location: 'Chagai District, Baluchistan',
    economics: 'Estimated Net Present Value (NPV): $140M. Initial Capex: $8.5M. Internal Rate of Return (IRR): 34%.',
    risks: 'Grid power instability, extreme desert thermal cycles affecting edge nodes, radio attenuation from dense copper-bearing ores.',
    status: 'decided',
    createdAt: '2026-04-20'
  },
  {
    id: 'opp-2',
    orgId: 'org-1',
    title: 'Saindak Closed-Loop Water Recycling Automation',
    description: 'Automating high-efficiency water recycling at the Saindak smelter facility to reduce overall freshwater draw by 65% and comply with strict AS Group environmental conservation limits.',
    location: 'Saindak, Baluchistan',
    economics: 'Operating cost savings of $1.2M/year. Capital expenditure: $2.1M. Payback period: 21 months.',
    risks: 'High mineral salinity leading to premature reverse osmosis membrane degradation, logistics delay of replacement filters.',
    status: 'pending',
    createdAt: '2026-05-12'
  }
];

export const INITIAL_DECISIONS: Decision[] = [
  {
    id: 'dec-1',
    opportunityId: 'opp-1',
    problem: 'Drill telemetry dropped continuously over traditional cellular networks, stalling autonomous driving modules.',
    context: 'Heavy autonomous haulers require sub-50ms latency control loops. Commercial telecom signals have up to 98% packet drop rates inside deep open pits.',
    evidence: 'Volume 14 Engineering Specifications, Chagai RF Signal Propagation Analysis v2.',
    alternatives: '1. Satellite links (Rejected: >600ms latency is unacceptable for autonomous machinery).\n2. Coaxial layout (Rejected: physical lines break under mining rock blasts).',
    reasoning: 'Implementing private tactical RF edge cells with decentralized routing. Adheres to Volume 4 architecture guidelines regarding sovereign, air-gapped network designs.',
    decision: 'Go',
    outcome: 'Decision executed. Site installation complete. Real-time latency stabilized at 14ms. 100% telemetry uptime over 60 consecutive operating days.',
    owner: 'Ali Subhan (Founder)',
    timestamp: '2026-04-25 14:32:00',
    confidence: 95,
    futureReviewDate: '2026-10-25',
    hash: 'sha256-4b68ef26a9712a14e1351ef9b8b98e7fc1247ab1e5518b0c95aef130f1d0a5e8'
  }
];

export const INITIAL_EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: 'ev-1',
    opportunityId: 'opp-1',
    name: 'Chagai RF Signal Propagation Survey.pdf',
    link: 'https://asgroup.internal/telemetry/chagai-rf-survey-v2.pdf',
    verificationHash: 'ea319e7a2b90b830d6b6a8360f09a5c68f121df4a621183c50974de451ef9566a',
    uploadedBy: 'lead_analyst@asgroup.com',
    uploadedAt: '2026-04-21 09:15:00'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    action: 'ORGANIZATION_CREATED',
    user: 'system',
    timestamp: '2026-01-10 08:00:00',
    details: 'AS Industrial & Mining Corp provisioned as Sovereign Node'
  },
  {
    id: 'log-2',
    action: 'OPPORTUNITY_SUBMITTED',
    user: 'analyst@asgroup.com',
    timestamp: '2026-04-20 11:30:00',
    details: 'Created Opportunity: Chagai Copper-Gold Telemetry Upgrade'
  },
  {
    id: 'log-3',
    action: 'AI_ANALYSIS_RUN',
    user: 'analyst@asgroup.com',
    timestamp: '2026-04-22 14:20:00',
    details: 'Triggered Gemini-3.5-Flash analysis grounded in Volume 4 context'
  },
  {
    id: 'log-4',
    action: 'DECISION_COMMITTED',
    user: 'founder@asgroup.com',
    timestamp: '2026-04-25 14:32:00',
    details: 'Committed Decision [Go] for Chagai Telemetry. Integrity Hash: sha256-4b68e...'
  }
];
