export interface DomainVertical {
  id: string;
  name: string;
  active: boolean;
  description: string;
  metrics: { name: string; value: string; trend: 'UP' | 'DOWN' | 'STABLE'; detail: string }[];
  scoresOverlay: Record<string, number>; // Adjustments to the base dimension scores (e.g., +5, -10, etc.)
}

export const verticals: DomainVertical[] = [
  {
    id: 'vert_mining',
    name: 'Sub-surface Mining Operations',
    active: false,
    description: 'Autonomous core extraction loops and excavator telemetry coordination across deep geomechanical zones.',
    metrics: [
      { name: 'Drilling Rate', value: '4.8 m/hr', trend: 'UP', detail: 'TBM-3 operating at optimal torque' },
      { name: 'Slurry Temp', value: '54.2°C', trend: 'STABLE', detail: 'Within thermal safety margins' },
      { name: 'Borehole Stability', value: '98.4%', trend: 'UP', detail: 'Continuous localized sonar grid sweep' },
      { name: 'Payload Extracted', value: '412 t/day', trend: 'UP', detail: 'Slightly ahead of daily shift quotas' }
    ],
    scoresOverlay: {
      dim_operational_eff: 8,       // Mining boosts operational efficiency
      dim_resource_optim: -5,       // But strains energy/resource optimization
      dim_risk_management: -10,     // Heavy sub-surface hazard risk
      dim_longterm_sust: 4          // Long-term material supply security
    }
  },
  {
    id: 'vert_geomech',
    name: 'Geomechanical Hazard Isolation',
    active: false,
    description: 'Seismic acoustic sensing grids, dynamic rock reinforcement control, and acoustic pressure valves.',
    metrics: [
      { name: 'Acoustic Activity', value: '12 events/hr', trend: 'DOWN', detail: 'Seismic stress dissipation detected' },
      { name: 'Hydraulic Pressure', value: '2.1 MPa', trend: 'STABLE', detail: 'Valve regulators responding sub-2ms' },
      { name: 'Grout Infusion Rate', value: '0.4 L/min', trend: 'DOWN', detail: 'Self-repairing polymers curing fully' },
      { name: 'Isolation Valve Integrity', value: '99.998%', trend: 'UP', detail: 'Certified secure under hydrostatic load' }
    ],
    scoresOverlay: {
      dim_risk_management: 15,     // Geomechanical hazard isolation drastically improves risk management
      dim_compliance: 4,           // Improves compliance
      dim_adaptability: -8,        // Hard lock-down triggers constrain dynamic planning options
      dim_operational_eff: -4      // Adds latency buffers, decreasing pure speed
    }
  },
  {
    id: 'vert_energy',
    name: 'Energy Grid Distribution',
    active: false,
    description: 'Decentralized thermoelectric batteries, power load balancers, and generator cooling grids.',
    metrics: [
      { name: 'Grid Frequency', value: '50.01 Hz', trend: 'STABLE', detail: 'Perfect coupling across all sub-stations' },
      { name: 'Battery State-of-Charge', value: '88.2%', trend: 'UP', detail: 'Surplus energy stored from main core' },
      { name: 'Thermal Load Factor', value: '0.62', trend: 'DOWN', detail: 'No overheating detected in cooling tubes' },
      { name: 'Autonomous Shedding Cap', value: '450 kW', trend: 'UP', detail: 'Self-governing load shedding active' }
    ],
    scoresOverlay: {
      dim_resource_optim: 18,      // Massively improves resource optimization
      dim_longterm_sust: 8,        // Improves long-term sustainability
      dim_decision_qual: 2,        // Smart grids help decision-making stability
      dim_innovation_vel: -5       // Strict battery profiles limit high-draw testing
    }
  },
  {
    id: 'vert_wealth',
    name: 'Sovereign Wealth Ledger',
    active: false,
    description: 'Double-entry micro-billing smart chains tracking resource allocation, work cycles, and sovereign tokens.',
    metrics: [
      { name: 'Active Ledger Shards', value: '16 zones', trend: 'STABLE', detail: 'Zero reconciliation discrepancies' },
      { name: 'Block Time', value: '1.2s', trend: 'DOWN', detail: 'Optimized consensus network packets' },
      { name: 'Total Sovereign Supply', value: '4.8M SVT', trend: 'UP', detail: 'Controlled minting rate active' },
      { name: 'Gasless Transaction Ratio', value: '100%', trend: 'STABLE', detail: 'Covered fully by internal CPU tokens' }
    ],
    scoresOverlay: {
      dim_stakeholder_trust: 12,   // Cryptographic ledger boosts trust
      dim_strategic_align: 6,      // Tightens resource allocation with strategy
      dim_operational_eff: -3,     // Cryptographic verification adds small latency
      dim_compliance: 3            // Auditable transactions support compliance
    }
  }
];
