export interface SystemMetric {
  id: string;
  name: string;
  current: number | string;
  previous: number | string;
  target: number | string;
  unit: string;
  trend: 'UP' | 'DOWN' | 'STABLE';
  description: string;
}

export const metrics: SystemMetric[] = [
  {
    id: 'met_align_index',
    name: 'Alignment Index',
    current: 98.4,
    previous: 97.2,
    target: 100,
    unit: '%',
    trend: 'UP',
    description: 'Degree of compliance across all reasoning agents with active Sovereign directives.'
  },
  {
    id: 'met_exec_cost',
    name: 'Execution Cost',
    current: 0.12,
    previous: 0.15,
    target: 0.08,
    unit: '$/cycle',
    trend: 'DOWN',
    description: 'Direct cost of decentralized compute, storage, and agent reasoning iterations.'
  },
  {
    id: 'met_resp_latency',
    name: 'Response Latency',
    current: 42,
    previous: 55,
    target: 30,
    unit: 'ms',
    trend: 'DOWN',
    description: 'Average time taken for localized mesh transceiver networks to handshake and distribute directives.'
  },
  {
    id: 'met_autonomous_ratio',
    name: 'Autonomous Ratio',
    current: 78.5,
    previous: 76.1,
    target: 85,
    unit: '%',
    trend: 'UP',
    description: 'Proportion of operational sub-surface mining routines handled automatically without human escalation.'
  },
  {
    id: 'met_verify_coverage',
    name: 'Verification Coverage',
    current: 94.2,
    previous: 91.0,
    target: 100,
    unit: '%',
    trend: 'UP',
    description: 'Verifiable proof coverage of code-paths and actions simulated prior to hardware command distribution.'
  },
  {
    id: 'met_security_rails',
    name: 'Security Guard-rails',
    current: 38,
    previous: 32,
    target: 50,
    unit: 'count',
    trend: 'UP',
    description: 'Active continuous constraint-check monitors verifying airgap boundaries.'
  },
  {
    id: 'met_resource_eff',
    name: 'Resource Efficiency',
    current: 82.1,
    previous: 82.5,
    target: 90,
    unit: '%',
    trend: 'STABLE',
    description: 'Efficiency rating of sub-surface heavy battery distribution and thermal cycles.'
  },
  {
    id: 'met_consensus_ratio',
    name: 'Council Consensus Ratio',
    current: 85.7,
    previous: 80.0,
    target: 80,
    unit: '%',
    trend: 'UP',
    description: 'The average executive quorum size participating in successfully ratified amendment proposals.'
  },
  {
    id: 'met_schema_div',
    name: 'Schema Divergence Rate',
    current: 3.4,
    previous: 2.1,
    target: 1.0,
    unit: '%',
    trend: 'UP',
    description: 'The rate of decentralized ontological metadata drift in custom domain registries.'
  },
  {
    id: 'met_rollback_cap',
    name: 'Rollback Capability',
    current: 120,
    previous: 90,
    target: 180,
    unit: 'minutes',
    trend: 'UP',
    description: 'Maximum depth of event log history allowing guaranteed, clean mathematical rollback.'
  },
  {
    id: 'met_network_isolation',
    name: 'Network Isolation Index',
    current: 99.9,
    previous: 99.5,
    target: 100,
    unit: '%',
    trend: 'UP',
    description: 'Proportion of compute processes restricted to strict airgapped sub-surface segments.'
  },
  {
    id: 'met_memory_footprint',
    name: 'Memory Footprint',
    current: 4.2,
    previous: 4.8,
    target: 3.5,
    unit: 'GB',
    trend: 'DOWN',
    description: 'Memory space utilized in RAM on local K3s hardware nodes by active cognitive pipelines.'
  }
];
