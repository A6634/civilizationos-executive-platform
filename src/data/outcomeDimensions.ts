export interface OutcomeDimension {
  id: string;
  name: string;
  score: number;
  trend: 'UP' | 'DOWN' | 'STABLE';
  sparkline: number[];
  definition: string;
  evidenceRefs: string[];
  contributingFactors: string[];
}

export const dimensions: OutcomeDimension[] = [
  {
    id: 'dim_strategic_align',
    name: 'Strategic Alignment',
    score: 85,
    trend: 'UP',
    sparkline: [78, 80, 81, 83, 84, 85],
    definition: 'Sovereign agent alignment with founder mandates and multi-sig operational directives.',
    evidenceRefs: ['V1', 'V5', 'V11'],
    contributingFactors: ['Immutable Proof of Authority', 'Acyclic Layer Validation', 'Founder Ali Subhan Signatures']
  },
  {
    id: 'dim_operational_eff',
    name: 'Operational Efficiency',
    score: 91,
    trend: 'UP',
    sparkline: [85, 87, 88, 89, 90, 91],
    definition: 'Speed and execution cost of localized mesh transceiver commands and automated mining loops.',
    evidenceRefs: ['V12', 'V18', 'V25'],
    contributingFactors: ['Deterministic Latency Sub-50ms', 'Sovereign Swarm Task Broker', 'Local K3s Container Caching']
  },
  {
    id: 'dim_knowledge_pres',
    name: 'Knowledge Preservation',
    score: 72,
    trend: 'DOWN',
    sparkline: [80, 78, 77, 75, 73, 72],
    definition: 'Ontological compliance and permanence of decentralized documentation across the 51 extended volumes.',
    evidenceRefs: ['V2', 'V8'],
    contributingFactors: ['Speculative Metadata Entries in Swarm', 'Unanchored Domain Schema Divergence']
  },
  {
    id: 'dim_decision_qual',
    name: 'Decision Quality',
    score: 88,
    trend: 'STABLE',
    sparkline: [88, 88, 87, 88, 88, 88],
    definition: 'First-principles validation coverage of reasoning pipelines before autonomous task scheduling.',
    evidenceRefs: ['V6', 'V13', 'V14'],
    contributingFactors: ['4-Gate Cognitive Execution', 'Grounding Evidence Maps', 'Hypothesis Competitive Tree']
  },
  {
    id: 'dim_adaptability',
    name: 'Adaptability',
    score: 65,
    trend: 'DOWN',
    sparkline: [75, 72, 70, 68, 66, 65],
    definition: 'The capability of decentralized agent networks to self-repair and compile dynamic plans under communication failures.',
    evidenceRefs: ['V9', 'V21'],
    contributingFactors: ['Hard HAL Network Isolation', 'Battery Energy Throttle Caps in Sub-surface Zones']
  },
  {
    id: 'dim_risk_management',
    name: 'Risk Management',
    score: 78,
    trend: 'UP',
    sparkline: [70, 72, 74, 75, 76, 78],
    definition: 'Continuous drift auditing, airgap bypass alerts, and hazard rollback containment rules.',
    evidenceRefs: ['V3', 'V4', 'V15'],
    contributingFactors: ['Continuous Drift Invariant Scans', 'Double-entry Transaction Isolation Handshakes']
  },
  {
    id: 'dim_stakeholder_trust',
    name: 'Stakeholder Trust',
    score: 82,
    trend: 'STABLE',
    sparkline: [81, 81, 82, 82, 82, 82],
    definition: 'Accountability transparent audits, consensus ratios, and public cryptographic evidence availability.',
    evidenceRefs: ['V10', 'V16'],
    contributingFactors: ['Sovereign Council Transparency Enclaves', 'Signed State Ledger Hashes']
  },
  {
    id: 'dim_resource_optim',
    name: 'Resource Optimization',
    score: 74,
    trend: 'STABLE',
    sparkline: [75, 74, 74, 73, 74, 74],
    definition: 'Electrical thermal optimization, compute cycle limits, and battery load allocation logic.',
    evidenceRefs: ['V17', 'V19'],
    contributingFactors: ['Dynamic Thermoelectric Throttling', 'Agent Run Loop Micro-Billing Audits']
  },
  {
    id: 'dim_innovation_vel',
    name: 'Innovation Velocity',
    score: 69,
    trend: 'DOWN',
    sparkline: [75, 73, 71, 70, 69, 69],
    definition: 'Rate of secure cognitive schema upgrades, amendment drafts proposed, and multi-agent skill extractions.',
    evidenceRefs: ['V20', 'V22'],
    contributingFactors: ['Frozen Constitution Invariant Checks', 'Observation Phase Mandatory 30-Day Delay']
  },
  {
    id: 'dim_compliance',
    name: 'Compliance',
    score: 95,
    trend: 'UP',
    sparkline: [90, 92, 93, 94, 94, 95],
    definition: 'Strict alignment with the 17 Constitutional Invariants and zero-tolerance airgap boundaries.',
    evidenceRefs: ['V1', 'V3', 'V17'],
    contributingFactors: ['Rigid L4 Governance Isolation', 'Automated Verification Sandbox Compilers']
  },
  {
    id: 'dim_human_cap_aug',
    name: 'Human Capital Augmentation',
    score: 71,
    trend: 'STABLE',
    sparkline: [70, 71, 71, 71, 71, 71],
    definition: 'Effectiveness of human cognitive offloading to autonomous agents without loss of control or sovereignty.',
    evidenceRefs: ['V7', 'V23'],
    contributingFactors: ['Interactive Swarm Guard-rails', 'Human-in-the-loop Signature Thresholds']
  },
  {
    id: 'dim_longterm_sust',
    name: 'Long-term Sustainability',
    score: 80,
    trend: 'UP',
    sparkline: [72, 75, 76, 78, 79, 80],
    definition: 'Vendor-agnostic local hosting longevity and sub-surface mining battery storage life-cycle preservation.',
    evidenceRefs: ['V10', 'V24'],
    contributingFactors: ['Offline-First Local K3s Isolation', 'Zero Cloud Middleware Hardlocks']
  }
];
