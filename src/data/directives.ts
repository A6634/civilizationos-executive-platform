export interface Directive {
  id: string;
  severity: 'CRITICAL' | 'WARNING' | 'STABLE';
  title: string;
  description: string;
  owner: string;
  status: 'active' | 'evaluating' | 'resolved' | 'escalated';
  createdAt: string;
  evidence: string[];
  confidence: number;
  economicImpact: string;
  failureModes: string[];
  rollbackPlan: string;
}

export const DIRECTIVES: Directive[] = [
  {
    id: 'DIR-401',
    severity: 'CRITICAL',
    title: 'Verify sub-surface RF mesh transceiver airgap bounds',
    description: 'Anomalous radio signals detected outside Chagai District subterranean mesh boundary. Potential external transceiver bridging attempts detected, risking air-gapped system isolation violations.',
    owner: 'Sovereign-CTO',
    status: 'active',
    createdAt: '2026-07-19 14:22:00',
    evidence: [
      'Chagai RF propagation logs chagai-rf-survey-v2.pdf',
      'Telemetry packets timestamped 2026-07-19 14:15:00 showing bridge requests from unrecognized ID',
      'Geophysical attenuation logs showing low attenuation signals at sub-surface margins'
    ],
    confidence: 78,
    economicImpact: 'Risk reduction value: $2.0M. Mitigates potential total loss of autonomous hauler operations. Human hours saved: 40/week.',
    failureModes: [
      'RF mesh frequency congestion leading to latency spikes (>50ms).',
      'Secondary receiver collision during automatic failover switching.',
      'Partial data packet leakage through bridging nodes during transient states.'
    ],
    rollbackPlan: 'Deploy strict cryptographic MAC firewall filter on all boundary transceivers, force remote transceiver ID renegotiation, or trigger immediate RF-mesh airgap seal protocol.'
  },
  {
    id: 'DIR-402',
    severity: 'WARNING',
    title: 'Enforce mechanical load-bearing composite structural limits in pit-3 gallery',
    description: 'Geomechanical strain monitors in deep extraction pit-3 gallery indicate stress loading exceeding nominal limits by 14.2%. Initiating composite lattice structural reinforcing simulation.',
    owner: 'Research-Agent-01',
    status: 'evaluating',
    createdAt: '2026-07-20 02:11:00',
    evidence: [
      'Saindak geomechanical strain monitor arrays sensor feed 12-4B',
      'Composite Lattice structural stress analysis reports from Chagai pit-3',
      'Structural 3D orebody fracture simulation graphs'
    ],
    confidence: 85,
    economicImpact: 'Risk prevention: $4.5M. Avoids physical collapse of the main sub-surface extraction gallery and 14-day production halt.',
    failureModes: [
      'Premature shear cracking of surrounding rock face before reinforcement curing.',
      'Delayed shipment of composite lattice materials to Saindak facility.',
      'Strain sensor gauge degradation leading to erroneous tension metrics.'
    ],
    rollbackPlan: 'Deploy emergency auxiliary steel struts, limit heavy drill operation within 50 meters of pit-3 gallery, and redirect autonomous haulers to alternative routes.'
  },
  {
    id: 'DIR-403',
    severity: 'WARNING',
    title: 'Audit regional IT university AST sandboxes for command escape',
    description: 'TASIN-Grader logged 3 student compiler submissions attempting shell escape commands. Suspended relevant sandbox clusters pending comprehensive security validation.',
    owner: 'TASIN-Grader',
    status: 'active',
    createdAt: '2026-07-20 04:30:00',
    evidence: [
      'AST Sandbox Grader quarantine logs 120-123',
      'Code submit hashes containing restricted shell spawn characters',
      'Host system container process list showing blocked subprocess spawn attempts'
    ],
    confidence: 99,
    economicImpact: 'Intellectual asset protection value: $500K. Prevents potential local student cluster breakouts or malware injections.',
    failureModes: [
      'Accidental false-positive blocking of valid student compiler algorithms.',
      'Grader queue latency spikes due to multi-pass regex scanning overhead.',
      'Loss of real-time grading reports for active IT university semesters.'
    ],
    rollbackPlan: 'Restore sandbox snapshot, update AST forbidden AST-node list with strict node blockers, and require physical instructor approval to unlock suspended student accounts.'
  },
  {
    id: 'DIR-404',
    severity: 'STABLE',
    title: 'Resolve multi-agent arbitration gridlocks between CEO and CTO models',
    description: 'Resolving minor operational decision conflicts between Sovereign-CEO and Sovereign-CTO over Chagai mine telemetry hardware prioritizations.',
    owner: 'Constitution-Agent',
    status: 'resolved',
    createdAt: '2026-07-18 10:00:00',
    evidence: [
      'Decision conflict log hashes sha256-a97e112...',
      'Model arbitration transcripts for July 18',
      '12D Outcome Scorecard benchmarking evaluations'
    ],
    confidence: 94,
    economicImpact: 'Organizational savings: $80K. Resolves decision-making overhead delays.',
    failureModes: [
      'Prolonged model negotiation loops causing system-wide decision state locks.',
      'Over-indexing on technical constraints at the expense of holding company financial run.'
    ],
    rollbackPlan: 'Invoke the Founder Override invariant, force system prompt fallback to conservative parameters, and commit the arbitrated decision to the immutable ledger.'
  },
  {
    id: 'DIR-405',
    severity: 'CRITICAL',
    title: 'Mandate double-entry carbon ledger compliance on all resource transport loops',
    description: 'Enforcing strict compliance with regional environmental regulations by tracking real-time carbon emissions for all autonomous fuel transport truck loops.',
    owner: 'Regulatory-Agent',
    status: 'active',
    createdAt: '2026-07-20 05:00:00',
    evidence: [
      'Saindak environmental logging node records',
      'Chagai heavy excavator fuel consumption ledgers',
      'Greenhouse gas regulatory compliance acts v1.2'
    ],
    confidence: 92,
    economicImpact: 'Fines avoided: $1.2M. Maintains holding-company legal standing and compliance audit ratings.',
    failureModes: [
      'Inaccurate carbon logging sensor readings on transport truck tailpipes.',
      'Inconsistent ledger syncs leading to regulatory compliance reporting gaps.'
    ],
    rollbackPlan: 'Temporarily switch to conservative fuel-estimation algorithms, deploy back-up physical logging sheets, and request rapid sensor calibration audits.'
  }
];
