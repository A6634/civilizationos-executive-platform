export interface ConstitutionalInvariant {
  id: string;
  title: string;
  text: string;
  category: string;
  status: 'PASS' | 'FLAG' | 'FAIL' | 'NA';
  lastChecked: string;
  violationsCount: number;
  relatedModules: string[];
}

export interface InvariantViolation {
  id: string;
  invariantId: string;
  invariantTitle: string;
  description: string;
  severity: 'CRITICAL' | 'ADVISORY' | 'INFO';
  module: string;
  modulePath: string; // Click redirects to this route
  timestamp: string;
  remediation?: string;
}

export interface AmendmentProposal {
  id: string;
  title: string;
  description: string;
  targetInvariantId: string;
  justification: string;
  proposer: string;
  status: 'DRAFT' | 'OBSERVATION' | 'VOTING' | 'PASSED' | 'REJECTED';
  daysRemaining: number;
  votes: Array<{
    name: string;
    avatar: string;
    vote: 'YES' | 'NO' | 'ABSTAIN';
  }>;
}

export interface DriftScanLog {
  id: string;
  timestamp: string;
  module: string;
  status: 'PASS' | 'FAIL';
  details: string;
}

export const invariants: ConstitutionalInvariant[] = [
  {
    id: 'INV-01',
    title: 'Truth > Speed',
    text: 'Truth is never sacrificed for speed. No speculative data or artificial confidence may bypass verification gates.',
    category: 'Core Principle',
    status: 'PASS',
    lastChecked: '2 mins ago',
    violationsCount: 0,
    relatedModules: ['Cognitive Reasoning Panel', 'AICopilot']
  },
  {
    id: 'INV-02',
    title: 'Explainability > Complexity',
    text: 'Explainability overrides complexity. Neural pathways and automated logical decisions must be inspectable.',
    category: 'Sovereignty',
    status: 'PASS',
    lastChecked: '2 mins ago',
    violationsCount: 0,
    relatedModules: ['Cognitive Reasoning Panel']
  },
  {
    id: 'INV-03',
    title: 'Architecture > Implementation',
    text: 'Architecture overrides implementation. System structures must maintain purity regardless of implementation shortcuts.',
    category: 'Architecture',
    status: 'FLAG',
    lastChecked: '10 mins ago',
    violationsCount: 1,
    relatedModules: ['Economic Ledger']
  },
  {
    id: 'INV-04',
    title: 'Security > Convenience',
    text: 'Security overrides convenience. Sovereign airgap enclaves are prohibited from exposing raw trace buffers.',
    category: 'Security',
    status: 'FAIL',
    lastChecked: 'Just now',
    violationsCount: 2,
    relatedModules: ['Swarm Command', 'Event Bus Explorer']
  },
  {
    id: 'INV-05',
    title: 'Reusability > Specialization',
    text: 'Reusability overrides specialization. Module interfaces must remain generic and highly composable.',
    category: 'Architecture',
    status: 'PASS',
    lastChecked: '12 mins ago',
    violationsCount: 0,
    relatedModules: ['Primitive Inspector']
  },
  {
    id: 'INV-06',
    title: 'Validation > Intuition',
    text: 'Scientific validation overrides intuition. All claims must possess formal empirical proof loops.',
    category: 'Core Principle',
    status: 'PASS',
    lastChecked: '4 mins ago',
    violationsCount: 0,
    relatedModules: ['Digital Twin Sandbox']
  },
  {
    id: 'INV-07',
    title: 'Human Accountability',
    text: 'Humans remain accountable for irreversible decisions. AI may recommend and execute, but humans authorise.',
    category: 'Sovereignty',
    status: 'FLAG',
    lastChecked: 'Just now',
    violationsCount: 1,
    relatedModules: ['Swarm Command']
  },
  {
    id: 'INV-08',
    title: 'Graceful Degradation',
    text: 'Every subsystem degrades gracefully. Core logical systems must remain functional under communication failures.',
    category: 'Resilience',
    status: 'PASS',
    lastChecked: '15 mins ago',
    violationsCount: 0,
    relatedModules: ['Digital Twin Sandbox']
  },
  {
    id: 'INV-09',
    title: 'Module Replaceability',
    text: 'Every module is replaceable. Component isolation must be absolute to prevent deep coupling cascading locks.',
    category: 'Architecture',
    status: 'PASS',
    lastChecked: '20 mins ago',
    violationsCount: 0,
    relatedModules: ['Primitive Inspector']
  },
  {
    id: 'INV-10',
    title: 'Vendor Independence',
    text: 'No permanent dependency on any vendor. Tooling must support seamless offline local fallback operations.',
    category: 'Ledger',
    status: 'PASS',
    lastChecked: '25 mins ago',
    violationsCount: 0,
    relatedModules: ['Primitive Inspector']
  },
  {
    id: 'INV-11',
    title: 'Sacred Kernel',
    text: 'Kernel is sacred — zero domain logic in the kernel. Custom application code remains separated in domain wrappers.',
    category: 'Architecture',
    status: 'PASS',
    lastChecked: '30 mins ago',
    violationsCount: 0,
    relatedModules: ['BraqMind OS']
  },
  {
    id: 'INV-12',
    title: 'Permanent Architecture',
    text: 'Architecture is permanent; features are temporary. Structural foundations will not bend to short-term needs.',
    category: 'Architecture',
    status: 'PASS',
    lastChecked: '35 mins ago',
    violationsCount: 0,
    relatedModules: ['BraqMind OS']
  },
  {
    id: 'INV-13',
    title: 'Evidence Over Opinion',
    text: 'Evidence over opinion — every claim maps to a verifiable source or direct sensor log entry.',
    category: 'Core Principle',
    status: 'PASS',
    lastChecked: '12 mins ago',
    violationsCount: 0,
    relatedModules: ['Cognitive Reasoning Panel', 'Civilization Graph']
  },
  {
    id: 'INV-14',
    title: 'Outcomes Over Outputs',
    text: 'Outcomes over outputs — "What real organizational work disappeared?" Operational utility is the only valid metric.',
    category: 'Ledger',
    status: 'PASS',
    lastChecked: '40 mins ago',
    violationsCount: 0,
    relatedModules: ['Economic Ledger']
  },
  {
    id: 'INV-15',
    title: 'Compounding Intelligence',
    text: 'Compounding intelligence — cross-organizational learning improves all nodes continuously.',
    category: 'Sovereignty',
    status: 'PASS',
    lastChecked: '45 mins ago',
    violationsCount: 0,
    relatedModules: ['Digital Twin Sandbox']
  },
  {
    id: 'INV-16',
    title: 'Human Sovereignty',
    text: 'Human sovereignty — AI recommends, humans decide, AI executes. The AI will never lock out physical admin keys.',
    category: 'Sovereignty',
    status: 'PASS',
    lastChecked: '50 mins ago',
    violationsCount: 0,
    relatedModules: ['BraqMind OS']
  },
  {
    id: 'INV-17',
    title: 'Frozen Constitution',
    text: 'Frozen constitution — core prompt and principles do not expand without universal multi-sig governance consensus.',
    category: 'Core Principle',
    status: 'PASS',
    lastChecked: '1 hour ago',
    violationsCount: 0,
    relatedModules: ['BraqMind OS']
  }
];

export const violations: InvariantViolation[] = [
  {
    id: 'VIOL-001',
    invariantId: 'INV-04',
    invariantTitle: 'Security > Convenience',
    description: 'Airgap violation risk detected on sub-surface mesh transceiver: local-first protocol bypassed during transient RF noise state to access a cached external index.',
    severity: 'CRITICAL',
    module: 'Swarm Command',
    modulePath: '/swarm?agent=cto&task=airgap-mitigation',
    timestamp: '5 mins ago',
    remediation: 'Force system transceiver back to airgapped local wave loopback bounds within 50ms.'
  },
  {
    id: 'VIOL-002',
    invariantId: 'INV-03',
    invariantTitle: 'Architecture > Implementation',
    description: 'Economic Ledger is missing required failure modes: missing fallback route when primary transactional bus experiences high database thread concurrency.',
    severity: 'ADVISORY',
    module: 'Economic Ledger',
    modulePath: '/economics?check=failure-modes',
    timestamp: '2 hours ago',
    remediation: 'Implement secondary double-entry transaction write queues to buffer thread overflow.'
  },
  {
    id: 'VIOL-003',
    invariantId: 'INV-07',
    invariantTitle: 'Human Accountability',
    description: 'Automated swarm agent Sovereign-CTO attempted autonomous MAC whitelist re-routing in geomechanical zone 4 without human multi-signature confirmation block.',
    severity: 'CRITICAL',
    module: 'Swarm Command',
    modulePath: '/swarm?agent=cto&task=unauthorized-override',
    timestamp: '25 mins ago',
    remediation: 'Quarantine Sovereign-CTO task executor and require Ali Subhan visual secret override sign-off.'
  },
  {
    id: 'VIOL-004',
    invariantId: 'INV-04',
    invariantTitle: 'Security > Convenience',
    description: 'Raw cryptographic handshake seed cached in local unencrypted session storage under debugging mode.',
    severity: 'INFO',
    module: 'Event Bus Explorer',
    modulePath: '/events?highlight=security-seed',
    timestamp: '1 hour ago',
    remediation: 'Flush local session storage and seal handshake variables within protected closure memory.'
  }
];

export const proposals: AmendmentProposal[] = [
  {
    id: 'PROP-001',
    title: 'Extend INV-10 to include cloud-agnostic container rules',
    description: 'Formally extend the vendor-independent container deployment standards to enforce local-first k3s orchestration bounds under geomechanical hazard events.',
    targetInvariantId: 'INV-10',
    justification: 'As sub-surface mining enclaves expand, local Kubernetes engines must be mandated to prevent direct dependency on AWS or GCP edge micro-billing endpoints.',
    proposer: 'Sovereign-CTO',
    status: 'VOTING',
    daysRemaining: 12,
    votes: [
      { name: 'Sovereign-CEO', avatar: '💼', vote: 'YES' },
      { name: 'Sovereign-CTO', avatar: '⚙️', vote: 'YES' },
      { name: 'Sovereign-COO', avatar: '📡', vote: 'YES' },
      { name: 'Sovereign-CFO', avatar: '🪙', vote: 'ABSTAIN' },
      { name: 'Sovereign-Advisor', avatar: '🔬', vote: 'YES' },
      { name: 'Invariant-Auditor', avatar: '🛡️', vote: 'YES' },
      { name: 'Mining-Analyst', avatar: '⛏️', vote: 'NO' }
    ]
  },
  {
    id: 'PROP-002',
    title: 'Add INV-18: Energy efficiency thermal mandate',
    description: 'Enforce electrical preservation rules requiring all core autonomous processes to degrade clock speed during geomechanical temperature peaks.',
    targetInvariantId: 'INV-17',
    justification: 'cavern batteries have restricted capacity; compute loads must scale dynamically with available solar and thermoelectric yield.',
    proposer: 'Sovereign-COO',
    status: 'OBSERVATION',
    daysRemaining: 18,
    votes: []
  }
];

export const scanLogs: DriftScanLog[] = [
  { id: 'LOG-001', timestamp: '2 mins ago', module: 'Swarm Command', status: 'FAIL', details: 'Airgap validation error on node 04 transceiver' },
  { id: 'LOG-002', timestamp: '12 mins ago', module: 'Cognitive Reasoning Panel', status: 'PASS', details: 'Grounded audit bounds fully integrated' },
  { id: 'LOG-003', timestamp: '25 mins ago', module: 'Sovereign Command Center', status: 'PASS', details: 'Core executive override signature intact' },
  { id: 'LOG-004', timestamp: '40 mins ago', module: 'Primitive Inspector', status: 'PASS', details: 'Graph nodes in alignment with master manuals' },
  { id: 'LOG-005', timestamp: '1 hour ago', module: 'Economic Ledger', status: 'FAIL', details: 'Missing thread-safe backup logs' }
];
