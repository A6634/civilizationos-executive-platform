/**
 * DOMAIN PACK PROOF
 * 
 * Declarative Runtime Domain Packs for 5 institutional domains:
 * 1. University (Academic & Research)
 * 2. Mining Company (Heavy Industry & Natural Resources)
 * 3. Hospital (Healthcare & Life Safety)
 * 4. Defense Command (Sovereign Security & Joint Operations)
 * 5. Municipality (Public Infrastructure & Civic Governance)
 * 
 * Fully declarative: capabilities, policies, workflows, menus, dashboards,
 * ontology extensions, permissions, default AI behaviors.
 */

export interface DomainPack {
  domainId: string;
  name: string;
  description: string;
  category: 'ACADEMIC' | 'INDUSTRIAL' | 'HEALTHCARE' | 'DEFENSE' | 'CIVIC';
  ontologyExtensions: Array<{
    termSymbol: string;
    termName: string;
    description: string;
    category: string;
  }>;
  capabilities: Array<{
    id: string;
    name: string;
    category: string;
    requiredClearance: number;
  }>;
  policies: Array<{
    id: string;
    name: string;
    ruleExpression: string;
    effect: 'ALLOW' | 'DENY';
    explanation: string;
    priority: number;
  }>;
  workflows: Array<{
    id: string;
    name: string;
    steps: Array<{ stepNumber: number; title: string; assignedRole: string }>;
  }>;
  permissions: Array<{
    role: string;
    allowedCapabilities: string[];
    maxApprovalLimitUsd: number;
  }>;
  menus: Array<{
    id: string;
    label: string;
    icon: string;
    badge?: string;
  }>;
  dashboards: Array<{
    id: string;
    title: string;
    widgets: Array<{ widgetType: string; title: string; metricKey: string }>;
  }>;
  defaultAiBehaviors: {
    primaryPersona: string;
    systemPromptDirective: string;
    riskSensitivity: 'HIGH' | 'EXTREME' | 'BALANCED' | 'CONSERVATIVE';
    autoSimulationThresholdUsd: number;
  };
}

export const DOMAIN_PACKS: Record<string, DomainPack> = {
  UNIVERSITY: {
    domainId: 'pack-university',
    name: 'University & Research Institute',
    description: 'Academic governance, research grant allocation, tenure review, and campus facility management.',
    category: 'ACADEMIC',
    ontologyExtensions: [
      { termSymbol: 'ACADEMIC_TENURE', termName: 'Academic Tenure', description: 'Permanent faculty appointment status governed by peer review.', category: 'ACADEMIC' },
      { termSymbol: 'RESEARCH_GRANT', termName: 'Research Grant', description: 'Earmarked capital for scientific experimentation and publications.', category: 'FINANCE' },
      { termSymbol: 'CURRICULUM_SPEC', termName: 'Curriculum Specification', description: 'Accredited degree requirement schema.', category: 'ACADEMIC' }
    ],
    capabilities: [
      { id: 'cap-grant-approval', name: 'Approve Research Grant Funding', category: 'FINANCE', requiredClearance: 3 },
      { id: 'cap-tenure-ratification', name: 'Ratify Faculty Tenure', category: 'GOVERNANCE', requiredClearance: 4 },
      { id: 'cap-curriculum-accreditation', name: 'Accredit Academic Degree Program', category: 'ACADEMIC', requiredClearance: 2 }
    ],
    policies: [
      {
        id: 'pol-univ-01',
        name: 'Research Integrity & Ethics Board Approval',
        ruleExpression: 'context.grantAmountUsd > 50000 -> context.ethicsApproved == true',
        effect: 'DENY',
        explanation: 'All research grants exceeding $50,000 require prior Institutional Review Board (IRB) approval.',
        priority: 90
      },
      {
        id: 'pol-univ-02',
        name: 'Tenure Review Peer Majority Requirement',
        ruleExpression: 'context.peerVotesFor / context.totalPeerVotes >= 0.75',
        effect: 'ALLOW',
        explanation: 'Tenure ratification requires a minimum 75% favorable peer vote.',
        priority: 85
      }
    ],
    workflows: [
      {
        id: 'wf-grant-disbursement',
        name: 'Research Grant Allocation Workflow',
        steps: [
          { stepNumber: 1, title: 'Proposal Submission & Peer Review', assignedRole: 'Principal Investigator' },
          { stepNumber: 2, title: 'IRB Ethics & Safety Clearance', assignedRole: 'Ethics Committee Chair' },
          { stepNumber: 3, title: 'Financial Audit & Allocation', assignedRole: 'University Comptroller' },
          { stepNumber: 4, title: 'Provost Final Authorization', assignedRole: 'Provost' }
        ]
      }
    ],
    permissions: [
      { role: 'Provost', allowedCapabilities: ['cap-grant-approval', 'cap-tenure-ratification', 'cap-curriculum-accreditation'], maxApprovalLimitUsd: 5000000 },
      { role: 'Dean of Research', allowedCapabilities: ['cap-grant-approval', 'cap-curriculum-accreditation'], maxApprovalLimitUsd: 500000 },
      { role: 'Faculty Chair', allowedCapabilities: ['cap-curriculum-accreditation'], maxApprovalLimitUsd: 25000 }
    ],
    menus: [
      { id: 'm-academics', label: 'Academic Programs', icon: 'GraduationCap' },
      { id: 'm-grants', label: 'Research Grants', icon: 'Microscope', badge: '12 Active' },
      { id: 'm-faculty', label: 'Faculty & Tenure Board', icon: 'Users' }
    ],
    dashboards: [
      {
        id: 'dash-univ-main',
        title: 'Academic & Research Mission Control',
        widgets: [
          { widgetType: 'STAT_CARD', title: 'Active Research Grants', metricKey: '$14.2M Allocated' },
          { widgetType: 'STAT_CARD', title: 'Accredited Curricula', metricKey: '148 Programs' },
          { widgetType: 'LINE_CHART', title: 'Publication Velocity & Citations', metricKey: '+18.4% YoY' }
        ]
      }
    ],
    defaultAiBehaviors: {
      primaryPersona: 'Academic Chancellor AI',
      systemPromptDirective: 'Optimize for scholarly excellence, ethical compliance, grant productivity, and institutional reputation.',
      riskSensitivity: 'CONSERVATIVE',
      autoSimulationThresholdUsd: 100000
    }
  },

  MINING_COMPANY: {
    domainId: 'pack-mining',
    name: 'Mining & Heavy Extraction Enterprise',
    description: 'Geomechanical hazard monitoring, subterranean core extraction loops, fleet logistics, and environmental restoration.',
    category: 'INDUSTRIAL',
    ontologyExtensions: [
      { termSymbol: 'BOREHOLE_TELEMETRY', termName: 'Borehole Telemetry', description: 'Real-time seismic and pressure readings from deep excavation shafts.', category: 'OPERATIONS' },
      { termSymbol: 'ORE_PAYLOAD', termName: 'Ore Payload', description: 'Tonnage and mineral yield metrics per operational shift.', category: 'RESOURCE' },
      { termSymbol: 'TAILINGS_INTEGRITY', termName: 'Tailings Storage Facility Integrity', description: 'Structural stability metrics for containment dams.', category: 'SAFETY' }
    ],
    capabilities: [
      { id: 'cap-drill-dispatch', name: 'Authorize Autonomous Drill Loop', category: 'OPERATIONS', requiredClearance: 3 },
      { id: 'cap-hazard-lockdown', name: 'Initiate Geomechanical Lockout', category: 'SAFETY', requiredClearance: 1 },
      { id: 'cap-environmental-bond', name: 'Approve Reclamation Bond Allocation', category: 'GOVERNANCE', requiredClearance: 4 }
    ],
    policies: [
      {
        id: 'pol-mine-01',
        name: 'Seismic Hazard Automatic Shutdown',
        ruleExpression: 'context.seismicEventMagnitude >= 3.2 -> context.lockoutTriggered == true',
        effect: 'DENY',
        explanation: 'Seismic events above 3.2 magnitude require instant autonomous lockout of subterranean zones.',
        priority: 100
      },
      {
        id: 'pol-mine-02',
        name: 'Environmental Restoration Fund Safeguard',
        ruleExpression: 'context.reclamationFundRatio >= 0.15',
        effect: 'ALLOW',
        explanation: 'At least 15% of net operational revenue must remain earmarked in the environmental restoration account.',
        priority: 95
      }
    ],
    workflows: [
      {
        id: 'wf-hazard-response',
        name: 'Geomechanical Hazard Isolation Protocol',
        steps: [
          { stepNumber: 1, title: 'Acoustic Sensor Shock Detection', assignedRole: 'Autonomous Telemetry Monitor' },
          { stepNumber: 2, title: 'Shaft Pressure Venting & Ventilation Seal', assignedRole: 'Subsurface Safety System' },
          { stepNumber: 3, title: 'Autonomous Fleet Evacuation Command', assignedRole: 'Logistics Controller' },
          { stepNumber: 4, title: 'Site Commander Re-entry Authorization', assignedRole: 'Chief Safety Officer' }
        ]
      }
    ],
    permissions: [
      { role: 'Chief Safety Officer', allowedCapabilities: ['cap-hazard-lockdown', 'cap-drill-dispatch', 'cap-environmental-bond'], maxApprovalLimitUsd: 10000000 },
      { role: 'Shift Operations Manager', allowedCapabilities: ['cap-drill-dispatch', 'cap-hazard-lockdown'], maxApprovalLimitUsd: 250000 },
      { role: 'Field Engineer', allowedCapabilities: ['cap-hazard-lockdown'], maxApprovalLimitUsd: 10000 }
    ],
    menus: [
      { id: 'm-subsurface', label: 'Sub-surface Shafts', icon: 'Pickaxe', badge: '4 Active Shards' },
      { id: 'm-telemetry', label: 'Geomechanical Telemetry', icon: 'Activity' },
      { id: 'm-fleet', label: 'Heavy Fleet & Haulers', icon: 'Truck' }
    ],
    dashboards: [
      {
        id: 'dash-mine-main',
        title: 'Mining Operations & Safety Command',
        widgets: [
          { widgetType: 'STAT_CARD', title: 'Daily Payload Extraction', metricKey: '412 Tonnes/Day' },
          { widgetType: 'STAT_CARD', title: 'Borehole Stability', metricKey: '99.82% Nominal' },
          { widgetType: 'GAUGE', title: 'Seismic Stress Dissipation', metricKey: '1.2 MPa (Low Risk)' }
        ]
      }
    ],
    defaultAiBehaviors: {
      primaryPersona: 'Industrial Safety & Extraction AI',
      systemPromptDirective: 'Prioritize human life safety, geomechanical structural integrity, equipment efficiency, and environmental compliance.',
      riskSensitivity: 'EXTREME',
      autoSimulationThresholdUsd: 50000
    }
  },

  HOSPITAL: {
    domainId: 'pack-hospital',
    name: 'Acute Regional Healthcare Center',
    description: 'Patient clinical triage, ICU surge management, pharmaceutical supply chain, and emergency medical response.',
    category: 'HEALTHCARE',
    ontologyExtensions: [
      { termSymbol: 'PATIENT_TRIAGE_INDEX', termName: 'Patient Triage Index', description: 'Acuity score determining immediate emergency clinical resource routing.', category: 'CLINICAL' },
      { termSymbol: 'ICU_CAPACITY', termName: 'ICU Bed Capacity', description: 'Monitored intensive care bed availability and ventilator ratios.', category: 'FACILITIES' },
      { termSymbol: 'PHARMA_CHAIN', termName: 'Controlled Substances Cold Chain', description: 'Cryptographically tracked pharmaceutical inventory.', category: 'LOGISTICS' }
    ],
    capabilities: [
      { id: 'cap-icu-surge-dispatch', name: 'Trigger ICU Surge Capacity Plan', category: 'CLINICAL', requiredClearance: 3 },
      { id: 'cap-pharma-dispense-override', name: 'Authorize Emergency Controlled Drug Release', category: 'PHARMACY', requiredClearance: 4 },
      { id: 'cap-trauma-divert', name: 'Initiate Regional Trauma Diversion', category: 'OPERATIONS', requiredClearance: 2 }
    ],
    policies: [
      {
        id: 'pol-hosp-01',
        name: 'Nurse-to-Patient Safety Ratio Constraint',
        ruleExpression: 'context.icuPatientCount / context.activeNurseCount <= 2.0',
        effect: 'DENY',
        explanation: 'ICU nurse-to-patient ratio must never exceed 1:2 under clinical safety standards.',
        priority: 100
      },
      {
        id: 'pol-hosp-02',
        name: 'Dual Authorization for Controlled Pharmaceutical Dispensing',
        ruleExpression: 'context.isControlledSubstance == true -> context.authorizerCount >= 2',
        effect: 'DENY',
        explanation: 'Controlled pharmaceutical releases require signatures from two licensed physicians or pharmacists.',
        priority: 95
      }
    ],
    workflows: [
      {
        id: 'wf-trauma-surge',
        name: 'Mass Casualty / Emergency Surge Workflow',
        steps: [
          { stepNumber: 1, title: 'Inbound Ambulance Telemetry Intake', assignedRole: 'Triage Nurse' },
          { stepNumber: 2, title: 'Surgical Operating Theater Reservation', assignedRole: 'Chief of Surgery' },
          { stepNumber: 3, title: 'Blood Bank & Pharma Cold-Chain Dispatch', assignedRole: 'Blood Bank Manager' },
          { stepNumber: 4, title: 'Executive Operations Briefing', assignedRole: 'Hospital Administrator' }
        ]
      }
    ],
    permissions: [
      { role: 'Chief Medical Officer', allowedCapabilities: ['cap-icu-surge-dispatch', 'cap-pharma-dispense-override', 'cap-trauma-divert'], maxApprovalLimitUsd: 2000000 },
      { role: 'Attending Physician', allowedCapabilities: ['cap-pharma-dispense-override'], maxApprovalLimitUsd: 50000 },
      { role: 'ER Charge Nurse', allowedCapabilities: ['cap-trauma-divert'], maxApprovalLimitUsd: 10000 }
    ],
    menus: [
      { id: 'm-triage', label: 'Emergency Triage', icon: 'HeartPulse', badge: 'Surge Ready' },
      { id: 'm-icu', label: 'ICU Bed Matrix', icon: 'Bed' },
      { id: 'm-pharma', label: 'Pharma Cold Chain', icon: 'Pill' }
    ],
    dashboards: [
      {
        id: 'dash-hosp-main',
        title: 'Clinical Operations & Patient Safety Matrix',
        widgets: [
          { widgetType: 'STAT_CARD', title: 'Available ICU Beds', metricKey: '14 / 60 Open' },
          { widgetType: 'STAT_CARD', title: 'Average ER Wait Time', metricKey: '11.4 Minutes' },
          { widgetType: 'BAR_CHART', title: 'Pharmaceutical Cold-Chain Integrity', metricKey: '100% Verified' }
        ]
      }
    ],
    defaultAiBehaviors: {
      primaryPersona: 'Clinical Director & Patient Safety AI',
      systemPromptDirective: 'Zero tolerance for medical error or protocol breach. Prioritize life preservation, triage efficiency, and HIPAA/data privacy compliance.',
      riskSensitivity: 'EXTREME',
      autoSimulationThresholdUsd: 25000
    }
  },

  DEFENSE_COMMAND: {
    domainId: 'pack-defense',
    name: 'Sovereign Defense Command',
    description: 'Joint force readiness, threat assessment, tactical communications, sovereign airspace defense, and crisis response.',
    category: 'DEFENSE',
    ontologyExtensions: [
      { termSymbol: 'DEFCON_LEVEL', termName: 'Defense Readiness Condition', description: 'Standardized operational posture indicator.', category: 'COMMAND' },
      { termSymbol: 'TACTICAL_NODE', termName: 'Tactical Edge Mesh Node', description: 'Hardened, encrypted node operating on secure military spectrum.', category: 'COMMUNICATION' },
      { termSymbol: 'RULES_OF_ENGAGEMENT', termName: 'Rules of Engagement (ROE)', description: 'Governed binding operational constraints for defense systems.', category: 'POLICY' }
    ],
    capabilities: [
      { id: 'cap-defcon-escalate', name: 'Escalate Defense Posture Level', category: 'COMMAND', requiredClearance: 5 },
      { id: 'cap-spectrum-lock', name: 'Engage Spectrum Electronic Countermeasures', category: 'CYBER', requiredClearance: 4 },
      { id: 'cap-tactical-asset-deploy', name: 'Deploy Rapid Response Taskforce', category: 'OPERATIONS', requiredClearance: 4 }
    ],
    policies: [
      {
        id: 'pol-def-01',
        name: 'Strict Civilian Safeguard ROE Constraint',
        ruleExpression: 'context.collateralRiskScore <= 0.01',
        effect: 'DENY',
        explanation: 'Strict prohibition against tactical engagements with non-zero civilian impact scores without Sovereign Council sign-off.',
        priority: 100
      },
      {
        id: 'pol-def-02',
        name: 'Dual-Key Authorization for DEFCON Escalation',
        ruleExpression: 'context.signoffRoles.includes("CommanderInChief") && context.signoffRoles.includes("DefenseSecretary")',
        effect: 'ALLOW',
        explanation: 'Posture escalation above DEFCON 3 requires joint authorization from Commander-in-Chief and Defense Secretary.',
        priority: 100
      }
    ],
    workflows: [
      {
        id: 'wf-crisis-defense',
        name: 'Sovereign Airspace Threat Interception Workflow',
        steps: [
          { stepNumber: 1, title: 'Radar Grid Anomaly Alert', assignedRole: 'Early Warning Sensor Array' },
          { stepNumber: 2, title: 'Threat Classification & ROE Matching', assignedRole: 'Tactical Assessment AI' },
          { stepNumber: 3, title: 'Scramble Fighter / Air Defense Intercept', assignedRole: 'Air Defense Controller' },
          { stepNumber: 4, title: 'Post-Mission debrief & Cabinet Briefing', assignedRole: 'Supreme Commander' }
        ]
      }
    ],
    permissions: [
      { role: 'Supreme Commander', allowedCapabilities: ['cap-defcon-escalate', 'cap-spectrum-lock', 'cap-tactical-asset-deploy'], maxApprovalLimitUsd: 100000000 },
      { role: 'Tactical Operations Director', allowedCapabilities: ['cap-spectrum-lock', 'cap-tactical-asset-deploy'], maxApprovalLimitUsd: 5000000 }
    ],
    menus: [
      { id: 'm-defcon', label: 'DEFCON Status', icon: 'ShieldAlert', badge: 'DEFCON 4' },
      { id: 'm-radar', label: 'Early Warning Array', icon: 'Radar' },
      { id: 'm-forces', label: 'Joint Force Readiness', icon: 'Crosshair' }
    ],
    dashboards: [
      {
        id: 'dash-def-main',
        title: 'Joint Tactical Defense Command Matrix',
        widgets: [
          { widgetType: 'STAT_CARD', title: 'Current Posture', metricKey: 'DEFCON 4 (Guarded)' },
          { widgetType: 'STAT_CARD', title: 'Sensor Grid Uptime', metricKey: '99.999% Hardened' },
          { widgetType: 'RADAR_SWEEP', title: 'Sovereign Perimeter Scan', metricKey: 'Zero Threats Active' }
        ]
      }
    ],
    defaultAiBehaviors: {
      primaryPersona: 'Joint Tactical Command AI',
      systemPromptDirective: 'Maintain absolute perimeter security, strict adherence to Rules of Engagement, zero latency response, and encrypted node synchronization.',
      riskSensitivity: 'EXTREME',
      autoSimulationThresholdUsd: 1000000
    }
  },

  MUNICIPALITY: {
    domainId: 'pack-municipality',
    name: 'Metropolitan Civic Governance Authority',
    description: 'Civic infrastructure, public transit, zoning permits, waste management, and citizen participatory budgeting.',
    category: 'CIVIC',
    ontologyExtensions: [
      { termSymbol: 'CIVIC_ZONING_PERMIT', termName: 'Civic Zoning Permit', description: 'Land use approval granted by municipal planning board.', category: 'CIVIC' },
      { termSymbol: 'CITIZEN_VOTE_RECORD', termName: 'Citizen Participatory Vote', description: 'Direct democracy voting weight on municipal projects.', category: 'GOVERNANCE' },
      { termSymbol: 'GRID_UTILITY_HEALTH', termName: 'Municipal Utility Health', description: 'Telemetry readings from water, power, and waste management grids.', category: 'INFRASTRUCTURE' }
    ],
    capabilities: [
      { id: 'cap-zoning-approve', name: 'Approve Municipal Zoning Permit', category: 'CIVIC', requiredClearance: 2 },
      { id: 'cap-transit-reroute', name: 'Authorize Emergency Transit Rerouting', category: 'INFRASTRUCTURE', requiredClearance: 2 },
      { id: 'cap-civic-budget-disburse', name: 'Disburse Participatory Budget Funds', category: 'FINANCE', requiredClearance: 3 }
    ],
    policies: [
      {
        id: 'pol-muni-01',
        name: 'Public Environmental Impact Assessment Mandate',
        ruleExpression: 'context.projectBudgetUsd >= 250000 -> context.environmentalImpactPassed == true',
        effect: 'DENY',
        explanation: 'All municipal infrastructure projects exceeding $250,000 must pass environmental impact study.',
        priority: 85
      },
      {
        id: 'pol-muni-02',
        name: 'Citizen Budget Supermajority Ratification',
        ruleExpression: 'context.citizenVotesFor / context.totalCitizenVotes >= 0.60',
        effect: 'ALLOW',
        explanation: 'Participatory civic projects require a 60% affirmative vote from registered district citizens.',
        priority: 80
      }
    ],
    workflows: [
      {
        id: 'wf-zoning-approval',
        name: 'Urban Planning Zoning Permit Workflow',
        steps: [
          { stepNumber: 1, title: 'Developer Architectural Blueprint Submission', assignedRole: 'Applicant Architect' },
          { stepNumber: 2, title: 'Public Notice & Community Feedback Period', assignedRole: 'Civic Engagement Coordinator' },
          { stepNumber: 3, title: 'Urban Planning Board Review', assignedRole: 'Planning Board Chair' },
          { stepNumber: 4, title: 'City Council Approval & Permit Issuance', assignedRole: 'City Council President' }
        ]
      }
    ],
    permissions: [
      { role: 'City Council President', allowedCapabilities: ['cap-zoning-approve', 'cap-transit-reroute', 'cap-civic-budget-disburse'], maxApprovalLimitUsd: 10000000 },
      { role: 'Urban Planning Director', allowedCapabilities: ['cap-zoning-approve'], maxApprovalLimitUsd: 1000000 },
      { role: 'Transit Operations Lead', allowedCapabilities: ['cap-transit-reroute'], maxApprovalLimitUsd: 100000 }
    ],
    menus: [
      { id: 'm-zoning', label: 'Zoning & Urban Permits', icon: 'Building2', badge: '8 Pending' },
      { id: 'm-transit', label: 'Transit Grid', icon: 'Bus' },
      { id: 'm-budget', label: 'Participatory Budgeting', icon: 'Coins' }
    ],
    dashboards: [
      {
        id: 'dash-muni-main',
        title: 'Metropolitan Civic Governance Dashboard',
        widgets: [
          { widgetType: 'STAT_CARD', title: 'Active Public Capital Projects', metricKey: '$42.8M Approved' },
          { widgetType: 'STAT_CARD', title: 'Citizen Engagement Index', metricKey: '74.2% Active Voters' },
          { widgetType: 'MAP_OVERLAY', title: 'Municipal Service Request Heatmap', metricKey: '94.1% Resolved in 48h' }
        ]
      }
    ],
    defaultAiBehaviors: {
      primaryPersona: 'Civic Governance & Urban Planning AI',
      systemPromptDirective: 'Maximize public transparency, equity in resource distribution, sustainable urban growth, and citizen satisfaction.',
      riskSensitivity: 'BALANCED',
      autoSimulationThresholdUsd: 100000
    }
  }
};
