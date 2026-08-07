import { KernelEngine } from '../kernel/kernelEngine';

export function seedBraqMindDemoData(kernel: KernelEngine): void {
  // Guard against re-seeding if data already exists in DB
  if (kernel.getAllEntities().length > 0) {
    return;
  }

  console.log('[Kernel Seed] DB is empty. Executing baseline auto-seed across all 20 primitives...');

  // 1. Organizations
  kernel.createEntity({
    id: 'org-as-aerospace',
    primitiveType: 'Organization',
    lifecycleState: 'active',
    name: 'AS Group Aerospace',
    code: 'AS-AERO',
    domain: 'Aerospace & Defense'
  } as any);

  kernel.createEntity({
    id: 'org-global-defense',
    primitiveType: 'Organization',
    lifecycleState: 'active',
    name: 'Global Defense Org',
    code: 'GDO',
    domain: 'Government Defense'
  } as any);

  kernel.createEntity({
    id: 'org-as-mining',
    primitiveType: 'Organization',
    lifecycleState: 'active',
    name: 'AS Mining Ltd',
    code: 'AS-MINE',
    domain: 'Resources & Mining'
  } as any);

  kernel.createEntity({
    id: 'org-ministry-mines',
    primitiveType: 'Organization',
    lifecycleState: 'active',
    name: 'Ministry of Mines',
    code: 'MOM',
    domain: 'Government Regulatory'
  } as any);

  kernel.createEntity({
    id: 'org-as-construction',
    primitiveType: 'Organization',
    lifecycleState: 'active',
    name: 'AS Construction Corp',
    code: 'AS-CONST',
    domain: 'Capital Infrastructure'
  } as any);

  kernel.createEntity({
    id: 'org-port-authority',
    primitiveType: 'Organization',
    lifecycleState: 'active',
    name: 'National Port Authority',
    code: 'NPA',
    domain: 'Public Infrastructure'
  } as any);

  // 2. Units
  kernel.createEntity({
    id: 'unit-lax-maint',
    primitiveType: 'Unit',
    lifecycleState: 'active',
    name: 'LAX Line Maintenance Base',
    code: 'LM-BASE-LAX',
    organizationId: 'org-as-aerospace'
  } as any);

  kernel.createEntity({
    id: 'unit-pit-ops',
    primitiveType: 'Unit',
    lifecycleState: 'active',
    name: 'Lithium Pit Operations Unit',
    code: 'PIT-OPS-01',
    organizationId: 'org-as-mining'
  } as any);

  kernel.createEntity({
    id: 'unit-port-terminal',
    primitiveType: 'Unit',
    lifecycleState: 'active',
    name: 'Container Terminal Construction Unit',
    code: 'TERM-CONST-01',
    organizationId: 'org-as-construction'
  } as any);

  // 3. Roles
  kernel.createEntity({
    id: 'role-b1-eng',
    primitiveType: 'Role',
    lifecycleState: 'active',
    title: 'Licensed Aircraft Maintenance Engineer B1',
    code: 'ROLE-B1-ENG',
    unitId: 'unit-lax-maint',
    responsibilitySummary: 'Authorizes Certificate of Release to Service'
  } as any);

  kernel.createEntity({
    id: 'role-mine-sup',
    primitiveType: 'Role',
    lifecycleState: 'active',
    title: 'Mining Safety Superintendent',
    code: 'ROLE-MINE-SUP',
    unitId: 'unit-pit-ops',
    responsibilitySummary: 'Audits pit wall safety and gas levels'
  } as any);

  kernel.createEntity({
    id: 'role-const-mgr',
    primitiveType: 'Role',
    lifecycleState: 'active',
    title: 'Capital Project General Manager',
    code: 'ROLE-CONST-MGR',
    unitId: 'unit-port-terminal',
    responsibilitySummary: 'Manages terminal expansion milestones and retainage release'
  } as any);

  // 4. Persons
  kernel.createEntity({
    id: 'person-marcus',
    primitiveType: 'Person',
    lifecycleState: 'active',
    fullName: 'Marcus Vance',
    actorKind: 'human',
    unitId: 'unit-lax-maint',
    roleIds: ['role-b1-eng']
  } as any);

  kernel.createEntity({
    id: 'person-elena',
    primitiveType: 'Person',
    lifecycleState: 'active',
    fullName: 'Elena Cho',
    actorKind: 'human',
    unitId: 'unit-pit-ops',
    roleIds: ['role-mine-sup']
  } as any);

  kernel.createEntity({
    id: 'person-david',
    primitiveType: 'Person',
    lifecycleState: 'active',
    fullName: 'David Thorne',
    actorKind: 'human',
    unitId: 'unit-port-terminal',
    roleIds: ['role-const-mgr']
  } as any);

  kernel.createEntity({
    id: 'person-ai-agent-01',
    primitiveType: 'Person',
    lifecycleState: 'active',
    fullName: 'Sovereign Agent Bravo',
    actorKind: 'autonomous_agent',
    unitId: 'unit-lax-maint',
    roleIds: ['role-b1-eng']
  } as any);

  // 5. Assets
  kernel.createEntity({
    id: 'asset-a320',
    primitiveType: 'Asset',
    lifecycleState: 'active',
    name: 'Airbus A320-200 N402AT',
    assetType: 'Aircraft',
    identifier: 'TAIL-N402AT',
    location: 'Hangar 4 - LAX',
    owningUnitId: 'unit-lax-maint'
  } as any);

  kernel.createEntity({
    id: 'asset-haul-truck',
    primitiveType: 'Asset',
    lifecycleState: 'active',
    name: 'CAT 797F 400-Ton Haul Truck',
    assetType: 'Heavy Vehicle',
    identifier: 'TRK-797-04',
    location: 'Open Pit Sector 3',
    owningUnitId: 'unit-pit-ops'
  } as any);

  kernel.createEntity({
    id: 'asset-quay-crane',
    primitiveType: 'Asset',
    lifecycleState: 'active',
    name: 'Post-Panamax Quay Crane #2',
    assetType: 'Heavy Crane',
    identifier: 'CRN-PPX-02',
    location: 'Terminal Berth 1',
    owningUnitId: 'unit-port-terminal'
  } as any);

  // 6. Capabilities
  kernel.createEntity({
    id: 'cap-ndt-testing',
    primitiveType: 'Capability',
    lifecycleState: 'active',
    name: 'Ultrasonic NDT Rotor Testing',
    code: 'CAP-NDT-01',
    description: 'Non-destructive ultrasonic testing for turbine rotor blades',
    owningUnitId: 'unit-lax-maint'
  } as any);

  kernel.createEntity({
    id: 'cap-geotech',
    primitiveType: 'Capability',
    lifecycleState: 'active',
    name: 'Lithium Assay & Core Spectrometry',
    code: 'CAP-GEO-02',
    description: 'X-ray fluorescence core assay verification for high-grade lithium strata',
    owningUnitId: 'unit-pit-ops'
  } as any);

  // 7. Processes
  kernel.createEntity({
    id: 'proc-line-maint',
    primitiveType: 'Process',
    lifecycleState: 'active',
    name: '100-Hour A320 Line Inspection',
    code: 'PROC-A320-100H',
    processType: 'INSPECTION',
    inputAssetIds: ['asset-a320'],
    outputAssetIds: ['asset-a320'],
    steps: [
      { stepNumber: 1, title: 'Visual Rotor Inspection', assignedRoleId: 'role-b1-eng', isCompleted: true },
      { stepNumber: 2, title: 'Ultrasonic NDT Scan', assignedRoleId: 'role-b1-eng', isCompleted: false }
    ]
  } as any);

  // 8. Resources
  kernel.createEntity({
    id: 'res-aero-turbine-01',
    primitiveType: 'Resource',
    lifecycleState: 'active',
    name: 'Aero Turbine Test Bench #1',
    resourceType: 'EQUIPMENT',
    totalCapacity: 10,
    availableCapacity: 0,
    unitOfMeasure: 'hours/day'
  } as any);

  kernel.createEntity({
    id: 'res-mining-drill-01',
    primitiveType: 'Resource',
    lifecycleState: 'active',
    name: 'Rotary Pit Drill Rig #4',
    resourceType: 'EQUIPMENT',
    totalCapacity: 5,
    availableCapacity: 0,
    unitOfMeasure: 'rigs'
  } as any);

  kernel.createEntity({
    id: 'res-const-crane-01',
    primitiveType: 'Resource',
    lifecycleState: 'active',
    name: '500T Heavy Lift Tower Crane',
    resourceType: 'EQUIPMENT',
    totalCapacity: 10,
    availableCapacity: 1,
    unitOfMeasure: 'cranes'
  } as any);

  // 9. Evidence
  kernel.createEntity({
    id: 'ev-aero-cert-01',
    primitiveType: 'Evidence',
    lifecycleState: 'active',
    title: 'Ultrasonic NDT Rotor Certification',
    evidenceType: 'INSPECTION_REPORT',
    source: 'ipfs://QmXa1b2c3d4e5f6a7b8c9d0e',
    payloadRef: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    verifiedByPersonId: 'person-marcus',
    timestamp: new Date().toISOString()
  } as any);

  kernel.createEntity({
    id: 'ev-mining-assay-01',
    primitiveType: 'Evidence',
    lifecycleState: 'active',
    title: 'Geological Core Assay Verification Report',
    evidenceType: 'LAB_ANALYSIS',
    source: 's3://mining-vault/assays/core-004.pdf',
    payloadRef: 'f4c8996fb92427ae41e4649b934ca495991b7852b855e3b0c44298fc1c149a',
    verifiedByPersonId: 'person-elena',
    timestamp: new Date().toISOString()
  } as any);

  kernel.createEntity({
    id: 'ev-const-geo-01',
    primitiveType: 'Evidence',
    lifecycleState: 'active',
    title: 'Geotechnical Pile Load Bearing Test Report',
    evidenceType: 'GEOTECH_REPORT',
    source: 'ipfs://QmGeoTestingFile123',
    payloadRef: '92427ae41e4649b934ca495991b7852b855e3b0c44298fc1c149afbf4c8996',
    verifiedByPersonId: 'person-david',
    timestamp: new Date().toISOString()
  } as any);

  // 10. Decisions
  kernel.createEntity({
    id: 'dec-aero-turbine-01',
    primitiveType: 'Decision',
    lifecycleState: 'active',
    title: 'Authorize High-Temp Turbine Rotor Replacement',
    rationale: 'Ultrasonic NDT inspection revealed sub-surface micro-cracking.',
    deciderPersonId: 'person-marcus',
    evidenceIds: ['ev-aero-cert-01'],
    outcome: 'APPROVED_FOR_REPLACEMENT'
  } as any);

  kernel.createEntity({
    id: 'dec-mining-drill-01',
    primitiveType: 'Decision',
    lifecycleState: 'active',
    title: 'Deploy Hydraulic Buffer to Rotary Drill #4',
    rationale: 'Assay report indicates high quartz hardness strata requiring pressure dampening.',
    deciderPersonId: 'person-elena',
    evidenceIds: ['ev-mining-assay-01'],
    outcome: 'BUFFER_DEPLOYED'
  } as any);

  kernel.createEntity({
    id: 'dec-const-crane-01',
    primitiveType: 'Decision',
    lifecycleState: 'active',
    title: 'Authorize High-Wind Crane Counterweight Allocation',
    rationale: 'Geotech pile report validates soil load limits for heavy counterweights.',
    deciderPersonId: 'person-david',
    evidenceIds: ['ev-const-geo-01'],
    outcome: 'ALLOCATION_APPROVED'
  } as any);

  // 11. Contracts
  kernel.createEntity({
    id: 'con-aero-defense-01',
    primitiveType: 'Contract',
    lifecycleState: 'active',
    title: 'Aerospace Defense Propulsion Contract',
    contractNumber: 'CTR-AERO-2025-01',
    partyOrganizationIds: ['org-as-aerospace', 'org-global-defense'],
    totalValue: 50000000,
    retainagePercentage: 10,
    effectiveDate: '2025-01-01',
    expirationDate: '2026-06-30'
  } as any);

  kernel.createEntity({
    id: 'con-mining-lease-01',
    primitiveType: 'Contract',
    lifecycleState: 'active',
    title: 'Lithium Extraction Site Lease Agreement',
    contractNumber: 'CTR-MINE-2024-03',
    partyOrganizationIds: ['org-as-mining', 'org-ministry-mines'],
    totalValue: 25000000,
    retainagePercentage: 5,
    effectiveDate: '2024-03-01',
    expirationDate: '2026-12-31'
  } as any);

  kernel.createEntity({
    id: 'con-const-site-01',
    primitiveType: 'Contract',
    lifecycleState: 'active',
    title: 'Port Extension Terminal Construction Agreement',
    contractNumber: 'CTR-CONST-2025-02',
    partyOrganizationIds: ['org-as-construction', 'org-port-authority'],
    totalValue: 120000000,
    retainagePercentage: 10,
    effectiveDate: '2025-01-15',
    expirationDate: '2027-01-15'
  } as any);

  // 12. Projects
  kernel.createEntity({
    id: 'proj-aero-upgrade',
    primitiveType: 'Project',
    lifecycleState: 'active',
    name: 'A320 Line Maintenance Expansion',
    code: 'PROJ-AERO-01',
    budgetAmount: 15000000,
    currency: 'USD',
    contractValue: 18000000,
    startDate: '2025-01-01',
    endDate: '2026-12-31',
    owningUnitId: 'unit-lax-maint'
  } as any);

  kernel.createEntity({
    id: 'proj-lithium-phase2',
    primitiveType: 'Project',
    lifecycleState: 'active',
    name: 'Lithium Open Pit Phase 2 Expansion',
    code: 'PROJ-MINE-02',
    budgetAmount: 30000000,
    currency: 'USD',
    contractValue: 35000000,
    startDate: '2024-06-01',
    endDate: '2026-12-31',
    owningUnitId: 'unit-pit-ops'
  } as any);

  // 13. Milestones
  kernel.createEntity({
    id: 'ms-aero-phase1',
    primitiveType: 'Milestone',
    lifecycleState: 'active',
    name: 'Hangar 4 Retrofit Signoff',
    projectId: 'proj-aero-upgrade',
    targetDate: '2025-06-30',
    requiredSignoffRoleIds: ['role-b1-eng'],
    completedSignoffRoleIds: ['role-b1-eng']
  } as any);

  kernel.createEntity({
    id: 'ms-lithium-drill-complete',
    primitiveType: 'Milestone',
    lifecycleState: 'active',
    name: 'Deep Core Drilling Milestone',
    projectId: 'proj-lithium-phase2',
    targetDate: '2025-09-15',
    requiredSignoffRoleIds: ['role-mine-sup'],
    completedSignoffRoleIds: []
  } as any);

  // 14. Objectives
  kernel.createEntity({
    id: 'obj-aero-safety',
    primitiveType: 'Objective',
    lifecycleState: 'active',
    title: 'Zero Airworthiness Defects',
    description: 'Achieve zero unscheduled maintenance defects across line fleet.',
    targetMetric: 'DEFECT_COUNT',
    targetValue: 0,
    actualValue: 0,
    projectId: 'proj-aero-upgrade',
    scopeEntityId: 'org-as-aerospace'
  } as any);

  kernel.createEntity({
    id: 'obj-mining-output',
    primitiveType: 'Objective',
    lifecycleState: 'active',
    title: 'High-Grade Lithium Extraction Yield',
    description: 'Achieve 50,000 metric tons of battery-grade lithium spodumene.',
    targetMetric: 'TONS_EXTRACTED',
    targetValue: 50000,
    actualValue: 0,
    projectId: 'proj-lithium-phase2',
    scopeEntityId: 'org-as-mining'
  } as any);

  // 15. Policies
  kernel.createEntity({
    id: 'pol-aero-part145',
    primitiveType: 'Policy',
    lifecycleState: 'active',
    title: 'FAA Part 145 Release Protocol',
    code: 'POL-FAA-145',
    regulationRef: 'FAA Part 145.211',
    ruleDefinition: 'All line maintenance actions require B1 licensed signature and dual NDT evidence.',
    enforcementLevel: 'strict_block'
  } as any);

  kernel.createEntity({
    id: 'pol-msha-ventilation',
    primitiveType: 'Policy',
    lifecycleState: 'active',
    title: 'MSHA Methane & Dust Safety Standard',
    code: 'POL-MSHA-30CFR',
    regulationRef: 'MSHA 30 CFR 75.360',
    ruleDefinition: 'Continuous gas monitoring mandatory before rotary drill activation.',
    enforcementLevel: 'strict_block'
  } as any);

  // 16. Risks
  kernel.createEntity({
    id: 'risk-rotor-fatigue',
    primitiveType: 'Risk',
    lifecycleState: 'active',
    title: 'Turbine Rotor Thermal Fatigue Risk',
    category: 'AIRWORTHINESS',
    impactRating: 5,
    likelihoodRating: 2,
    mitigationPlan: 'Mandatory ultrasonic NDT scan every 100 flight hours.'
  } as any);

  kernel.createEntity({
    id: 'risk-pit-slope',
    primitiveType: 'Risk',
    lifecycleState: 'active',
    title: 'Pit Slope Stability Hazard',
    category: 'GEOTECHNICAL',
    impactRating: 4,
    likelihoodRating: 2,
    mitigationPlan: 'Radar slope monitoring and mandatory buffer zones.'
  } as any);

  // 17. Knowledge
  kernel.createEntity({
    id: 'know-amm-manual',
    primitiveType: 'Knowledge',
    lifecycleState: 'active',
    title: 'Airbus A320 Aircraft Maintenance Manual (AMM)',
    summary: 'Standard operating procedures for CFM56-5B turbine line inspections.',
    sourceReference: 'AMM 72-00-00',
    tags: ['A320', 'AMM', 'Inspection', 'CFM56'],
    authorPersonId: 'person-marcus'
  } as any);

  kernel.createEntity({
    id: 'know-lithium-assay-guide',
    primitiveType: 'Knowledge',
    lifecycleState: 'active',
    title: 'Geological Lithium Assaying Protocol',
    summary: 'Standard for XRF spectrometry calibration in spodumene core samples.',
    sourceReference: 'GEO-LITH-STD-04',
    tags: ['Lithium', 'Assay', 'XRF', 'Geology'],
    authorPersonId: 'person-elena'
  } as any);

  // 18. Configurations
  kernel.createEntity({
    id: 'cfg-sys-env',
    primitiveType: 'Configuration',
    lifecycleState: 'active',
    configKey: 'CIVILIZATION_OS_MODE',
    configValue: 'STRICT_SOVEREIGN_GOVERNANCE',
    scope: 'SYSTEM_WIDE'
  } as any);

  kernel.createEntity({
    id: 'cfg-audit-freq',
    primitiveType: 'Configuration',
    lifecycleState: 'active',
    configKey: 'SWARM_HEARTBEAT_INTERVAL_MS',
    configValue: '1000',
    scope: 'SWARM_ENGINE'
  } as any);

  // 19. Relationships
  kernel.createEntity({
    id: 'rel-policy-proc',
    primitiveType: 'Relationship',
    lifecycleState: 'active',
    sourceId: 'pol-aero-part145',
    sourceType: 'Policy',
    targetId: 'proc-line-maint',
    targetType: 'Process',
    relationshipType: 'GOVERNS'
  } as any);

  kernel.createEntity({
    id: 'rel-proj-contract',
    primitiveType: 'Relationship',
    lifecycleState: 'active',
    sourceId: 'proj-aero-upgrade',
    sourceType: 'Project',
    targetId: 'con-aero-defense-01',
    targetType: 'Contract',
    relationshipType: 'REQUIRES'
  } as any);

  console.log(`[Kernel Seed] Auto-seed completed. Total entities now in kernel DB: ${kernel.getAllEntities().length}`);
}

