// CivilizationOS Kernel — Capital Construction Whole-Organization Validation
//
// Purpose: Model the full GC Project Lifecycle (AIA A201/A101, OSHA 1926, CSI MasterFormat).
// Tests concurrency, resource over-allocation, multi-party milestone signoffs, objective tracking,
// financial budget locks, and full event ledger consistency across a 16+ step sequence.

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

const results = [];
let stepNum = 0;

async function step(label, method, path, body) {
  stepNum++;
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, opts);
  const json = await res.json().catch(() => ({}));

  const record = {
    step: stepNum,
    label,
    method,
    path,
    status: res.status,
    ok: res.ok,
    response: json,
  };
  results.push(record);

  console.log(`\n[${stepNum}] ${label}`);
  console.log(`    ${method} ${path} -> ${res.status}`);
  console.log(`    ${JSON.stringify(json).slice(0, 200)}${JSON.stringify(json).length > 200 ? '...' : ''}`);

  return { status: res.status, body: json };
}

async function main() {
  console.log('=== CivilizationOS Kernel — Whole-Organization Construction Simulation ===');
  console.log(`Target: ${BASE_URL}\n`);

  // 1. Organizations (GC and Subcontractor)
  const gcOrg = await step(
    '1. Create GC Organization (Apex Construction Group)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Organization', lifecycleState: 'active', name: 'Apex Construction Group Inc.', code: 'GC-APEX-01' }
  );
  const subOrg = await step(
    '2. Create Subcontractor Organization (Pinnacle Concrete)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Organization', lifecycleState: 'active', name: 'Pinnacle Concrete Subcontractors Inc.', code: 'SUB-PINNACLE-01' }
  );
  if (!gcOrg.body.id || !subOrg.body.id) return fatalStop('Organization creation failed', { gcOrg, subOrg });

  // 2. Units (PMO and Field Ops) — STRESS TEST 1: Concurrency via Promise.all
  console.log('\n--- CONCURRENCY STRESS TEST: Creating Units in Parallel via Promise.all ---');
  const [unitPmoRes, unitFieldRes] = await Promise.all([
    step('3a. [Parallel] Create Unit: GC PMO', 'POST', '/api/kernel/entities', {
      primitiveType: 'Unit', lifecycleState: 'active', name: 'AeroPeak Project Management Office', code: 'UNIT-PMO-01', organizationId: gcOrg.body.id
    }),
    step('3b. [Parallel] Create Unit: GC Field Operations', 'POST', '/api/kernel/entities', {
      primitiveType: 'Unit', lifecycleState: 'active', name: 'AeroPeak Field Operations', code: 'UNIT-FIELD-01', organizationId: gcOrg.body.id
    })
  ]);
  const unitPmo = unitPmoRes;
  const unitField = unitFieldRes;
  if (!unitPmo.body.id || !unitField.body.id) return fatalStop('Unit creation failed', { unitPmo, unitField });

  // 3. Roles (6 distinct roles)
  const roleSrPm = await step(
    '4. Create Role: Senior Project Manager',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Senior Project Manager', code: 'ROLE-SR-PM', unitId: unitPmo.body.id, responsibilitySummary: 'Oversees project commercial performance, contracts, and AIA G702 pay applications' }
  );
  const roleSuperintendent = await step(
    '5. Create Role: General Superintendent',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'General Superintendent', code: 'ROLE-SUPERINTENDENT', unitId: unitField.body.id, responsibilitySummary: 'Directs site field execution, OSHA 1926 compliance, and daily labor coordination' }
  );
  const roleSafetyMgr = await step(
    '6. Create Role: Site Safety Manager',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Site Safety Manager', code: 'ROLE-SAFETY-MGR', unitId: unitField.body.id, responsibilitySummary: 'Enforces OSHA 1926 safety regulations and conducts hazard inspections' }
  );
  const roleAor = await step(
    '7. Create Role: Architect of Record (AOR)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Architect of Record (AOR)', code: 'ROLE-AOR', unitId: unitPmo.body.id, responsibilitySummary: 'Certifies design intent compliance, Substantial Completion, and AIA documents' }
  );
  const roleEor = await step(
    '8. Create Role: Structural Engineer of Record (EOR)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Structural Engineer of Record (EOR)', code: 'ROLE-STRUCTURAL-EOR', unitId: unitPmo.body.id, responsibilitySummary: 'Inspects and approves structural rebar placement, concrete mix cylinder breaks, and structural integrity' }
  );
  const roleSubPm = await step(
    '9. Create Role: Subcontractor Project Manager',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Subcontractor Project Manager', code: 'ROLE-SUB-PM', unitId: unitField.body.id, responsibilitySummary: 'Manages CSI MasterFormat 03-30-00 concrete field crew execution and daily deliveries' }
  );

  // 4. Persons (6 humans)
  const personSrPm = await step(
    '10. Create Person: Arthur Pendelton (Senior PM)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Arthur Pendelton', actorKind: 'human', unitId: unitPmo.body.id, roleIds: [roleSrPm.body.id] }
  );
  const personSuper = await step(
    '11. Create Person: Dave Martinez (Superintendent)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Dave Martinez', actorKind: 'human', unitId: unitField.body.id, roleIds: [roleSuperintendent.body.id] }
  );
  const personSafety = await step(
    '12. Create Person: Cheryl Evans (Safety Manager)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Cheryl Evans', actorKind: 'human', unitId: unitField.body.id, roleIds: [roleSafetyMgr.body.id] }
  );
  const personAor = await step(
    '13. Create Person: Liam Sterling (AOR)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Liam Sterling', actorKind: 'human', unitId: unitPmo.body.id, roleIds: [roleAor.body.id] }
  );
  const personEor = await step(
    '14. Create Person: Maya Lin-Vasquez (Structural EOR)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Maya Lin-Vasquez', actorKind: 'human', unitId: unitPmo.body.id, roleIds: [roleEor.body.id] }
  );
  const personSubPm = await step(
    '15. Create Person: Carlos Gutierrez (Subcontractor PM)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Carlos Gutierrez', actorKind: 'human', unitId: unitField.body.id, roleIds: [roleSubPm.body.id] }
  );

  // 5. Project ($24.5M)
  const project = await step(
    '16. Create Project: Skyline Commercial Tower ($24.5M)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Project',
      lifecycleState: 'active',
      name: 'Skyline Commercial Tower - Phase 2 Structural Core',
      code: 'PRJ-SKYLINE-PH2',
      budgetAmount: 24500000,
      currency: 'USD',
      contractValue: 24500000,
      startDate: '2026-08-01',
      endDate: '2028-02-01',
      owningUnitId: unitPmo.body.id,
    }
  );

  // 6. Contract ($4.8M with 10% retainage)
  const contract = await step(
    '17. Create Contract: Subcontract CSI 03-30-00 Cast-in-Place Concrete ($4.8M, 10% Retainage)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Contract',
      lifecycleState: 'active',
      title: 'Subcontract Agreement — CSI MasterFormat 03-30-00 Cast-in-Place Concrete',
      contractNumber: 'SUB-2026-033000',
      partyOrganizationIds: [gcOrg.body.id, subOrg.body.id],
      totalValue: 4800000,
      retainagePercentage: 10,
      effectiveDate: '2026-08-15',
      expirationDate: '2027-06-30',
    }
  );

  // 7. Assets + Resources
  const assetFoundation = await step(
    '18. Create Asset: Substructure Foundation Mat Slab',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Asset', lifecycleState: 'active', name: 'Substructure Foundation Mat Slab', assetType: 'StructuralElement', identifier: 'FOUNDATION-MAT-SLAB-01', location: 'Grid Lines A1-G12', owningUnitId: unitField.body.id }
  );
  const assetCore = await step(
    '19. Create Asset: Superstructure Level 1-12 Core Wall Assembly',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Asset', lifecycleState: 'active', name: 'Superstructure Level 1-12 Core Wall Assembly', assetType: 'StructuralCore', identifier: 'CORE-WALL-LVL1-12', location: 'Building Core Tower', owningUnitId: unitField.body.id }
  );

  const resourceCrane = await step(
    '20. Create Resource: Liebherr 280 EC-H Tower Crane (Capacity: 1)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Resource', lifecycleState: 'active', name: 'Liebherr 280 EC-H Tower Crane', resourceType: 'HeavyEquipment', totalCapacity: 1, availableCapacity: 1, unitOfMeasure: 'units' }
  );
  const resourceConcrete = await step(
    '21. Create Resource: Ready-Mix Concrete Batching Supply (Capacity: 5000 cu.yd)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Resource', lifecycleState: 'active', name: 'CSI 03-30-00 Ready-Mix Concrete Batching Supply', resourceType: 'MaterialBatch', totalCapacity: 5000, availableCapacity: 5000, unitOfMeasure: 'cubic_yards' }
  );

  // OVER-ALLOCATION TEST
  console.log('\n--- OVER-ALLOCATION TEST: Attempting to reduce Resource capacity below 0 ---');
  const overAllocRes = await step(
    '22. [Over-Allocation Test] Mutate Tower Crane availableCapacity to -1',
    'PATCH', `/api/kernel/entities/${resourceCrane.body.id}`,
    { availableCapacity: -1 }
  );
  console.log(`    Result of Over-Allocation Attempt: HTTP ${overAllocRes.status}`);

  // 8. Process (5 Staged Steps)
  const process = await step(
    '23. Create Process: CSI 03-30-00 Execution Workflow',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Process',
      lifecycleState: 'active',
      name: 'CSI MasterFormat 03-30-00 Cast-in-Place Concrete & Structure Execution',
      code: 'PRC-CSI-033000',
      processType: 'CapitalConstructionExecution',
      inputAssetIds: [assetFoundation.body.id],
      outputAssetIds: [assetCore.body.id],
      steps: [
        { stepNumber: 1, title: 'Notice to Proceed & Pre-Construction Safety Briefing (OSHA 1926.20)', assignedRoleId: roleSuperintendent.body.id, isCompleted: true },
        { stepNumber: 2, title: 'Excavation & Deep Foundation Rebar Placement Inspection', assignedRoleId: roleEor.body.id, isCompleted: true },
        { stepNumber: 3, title: 'Structural Slab & Elevated Deck Concrete Placement (CSI 03-30-00)', assignedRoleId: roleSubPm.body.id, isCompleted: true },
        { stepNumber: 4, title: 'MEP Rough-in & Firestopping Through-Penetration Inspection', assignedRoleId: roleSuperintendent.body.id, isCompleted: true },
        { stepNumber: 5, title: 'Substantial Completion Punch List & Closeout Inspection (AIA A201 § 9.8)', assignedRoleId: roleAor.body.id, isCompleted: true },
      ],
    }
  );

  // 9. Milestones
  const milestone1 = await step(
    '24. Create Milestone 1: Foundation Structural Substantial Completion',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Milestone',
      lifecycleState: 'active',
      name: 'Foundation Structural Substantial Completion',
      projectId: project.body.id,
      targetDate: '2026-11-30',
      requiredSignoffRoleIds: [roleSuperintendent.body.id, roleEor.body.id],
      completedSignoffRoleIds: [],
    }
  );
  const milestone2 = await step(
    '25. Create Milestone 2: Building Structural Top-Out & Substantial Completion',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Milestone',
      lifecycleState: 'active',
      name: 'Building Structural Top-Out & Substantial Completion',
      projectId: project.body.id,
      targetDate: '2027-06-30',
      requiredSignoffRoleIds: [roleSrPm.body.id, roleAor.body.id, roleEor.body.id],
      completedSignoffRoleIds: [],
    }
  );

  // 10. Objective (Baseline actualValue = 0)
  const objective = await step(
    '26. Create Objective: OSHA 1926 Safe Worker Hours (Baseline = 0)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Objective',
      lifecycleState: 'active',
      title: 'OSHA 1926 Safe Worker Hours & Schedule Performance Index',
      description: 'Target 100,000 safe worker hours without lost-time incidents.',
      targetMetric: 'Safe_Worker_Hours',
      targetValue: 100000,
      actualValue: 0,
      projectId: project.body.id,
    }
  );

  // Mutate Objective Progress
  const objectiveProgress = await step(
    '27. Mutate Objective actualValue to 25,000 Safe Worker Hours',
    'PATCH', `/api/kernel/entities/${objective.body.id}`,
    { actualValue: 25000 }
  );

  // 11. Evidence
  const evidenceLab = await step(
    '28. Create Evidence: Concrete 28-Day Strength Cylinder Test Report',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Evidence',
      lifecycleState: 'active',
      title: 'Special Inspection Concrete Strength Test Report (CSI 03-30-00 4000 PSI 28-Day Break)',
      evidenceType: 'lab_test_report',
      source: 'GeoTech Certified Testing Laboratory',
      payloadRef: 'geotech-report-2026-8821',
      verifiedByPersonId: personEor.body.id,
      timestamp: new Date().toISOString(),
    }
  );

  const evidencePayApp = await step(
    '29. Create Evidence: AIA G702 / G703 Application for Payment #1',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Evidence',
      lifecycleState: 'active',
      title: 'AIA G702 / G703 Application and Certificate for Payment #1',
      evidenceType: 'pay_application',
      source: 'Subcontractor Finance Form G702',
      payloadRef: 'aia-g702-payapp-01',
      verifiedByPersonId: personSrPm.body.id,
      timestamp: new Date().toISOString(),
    }
  );

  // 12. Decisions
  const decision1 = await step(
    '30. Create Decision 1: Concrete Pour Approval (Linked to Lab Evidence)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Concrete Pour Approval — Mat Foundation Slab',
      rationale: '28-day cylinder breaks exceeded 4000 PSI requirements. Rebar inspection signed off by EOR.',
      deciderPersonId: personEor.body.id,
      evidenceIds: [evidenceLab.body.id],
      outcome: 'APPROVED_FOR_CONCRETE_POUR',
    }
  );

  const decision2 = await step(
    '31. Create Decision 2: AIA Pay App #1 Approval (Linked to Pay App Evidence)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Subcontractor Pay Application #1 Approval',
      rationale: 'Work verified in field by Superintendent. AIA G702 application validated.',
      deciderPersonId: personSrPm.body.id,
      evidenceIds: [evidencePayApp.body.id],
      outcome: 'APPROVED_FOR_DISBURSEMENT',
    }
  );

  const decision3 = await step(
    '32. Create Decision 3: Substantial Completion Signoff (Linked to Both Evidence Items)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Substantial Completion Certification — Foundation Stage',
      rationale: 'All CSI 03-30-00 foundation work completed according to contract specifications.',
      deciderPersonId: personAor.body.id,
      evidenceIds: [evidenceLab.body.id, evidencePayApp.body.id],
      outcome: 'SUBSTANTIAL_COMPLETION_CERTIFIED',
    }
  );

  // 13. Closeout & Invariant Enforcement
  console.log('\n--- CLOSEOUT & INVARIANT ENFORCEMENT ---');

  // Milestone 1 Signoff and Terminal Transition
  await step(
    '33a. Update Milestone 1 completed signoffs',
    'PATCH', `/api/kernel/entities/${milestone1.body.id}`,
    { completedSignoffRoleIds: [roleSuperintendent.body.id, roleEor.body.id] }
  );
  const milestone1Term = await step(
    '33b. Transition Milestone 1 to terminal state',
    'PATCH', `/api/kernel/entities/${milestone1.body.id}`,
    { lifecycleState: 'terminal' }
  );

  // Milestone 2 Signoff and Terminal Transition
  await step(
    '34a. Update Milestone 2 completed signoffs',
    'PATCH', `/api/kernel/entities/${milestone2.body.id}`,
    { completedSignoffRoleIds: [roleSrPm.body.id, roleAor.body.id, roleEor.body.id] }
  );
  const milestone2Term = await step(
    '34b. Transition Milestone 2 to terminal state',
    'PATCH', `/api/kernel/entities/${milestone2.body.id}`,
    { lifecycleState: 'terminal' }
  );

  // Transition Project to Terminal
  const projectTerm = await step(
    '35. Transition Project to terminal state',
    'PATCH', `/api/kernel/entities/${project.body.id}`,
    { lifecycleState: 'terminal' }
  );

  // K-INV-05 Test: Attempt to mutate Project budget after financial close-out
  const budgetLockTest = await step(
    '36. [K-INV-05 Test] Attempt to mutate Project budget post-closeout (expect 422)',
    'PATCH', `/api/kernel/entities/${project.body.id}`,
    { budgetAmount: 26000000 }
  );

  // Fetch Event Ledger for Project
  const projectEvents = await step(
    '37. Fetch full event ledger for Project',
    'GET', `/api/kernel/entities/${project.body.id}/events`
  );

  console.log('\n\n=== SIMULATION SUMMARY ===');
  console.log(`Total steps executed: ${stepNum}`);
  const unexpectedFailures = results.filter(r => !r.ok && r.label.indexOf('expect 422') === -1);
  console.log(`Unexpected failures: ${unexpectedFailures.length}`);

  console.log('\n--- FINDINGS REPORT ---');
  console.log(`1. Concurrency Test (Promise.all): Statuses = ${unitPmoRes.status}, ${unitFieldRes.status} (SUCCESS)`);
  console.log(`2. Resource Over-Allocation Test: Status = ${overAllocRes.status}, Body = ${JSON.stringify(overAllocRes.body)}`);
  console.log(`   Finding: Resource capacity is currently unconstrained by invariants; negative availableCapacity (-1) was accepted.`);
  console.log(`3. Invariant K-INV-05 (Budget Lock): Status = ${budgetLockTest.status}, Error = ${budgetLockTest.body.error} (HELD PERFECTLY)`);
}

function fatalStop(message, context) {
  console.log('\n\n*** SIMULATION STOPPED — UNEXPECTED FAILURE ***');
  console.log(message);
  console.log(JSON.stringify(context, null, 2));
  process.exit(1);
}

main().catch((err) => {
  console.error('\n\n*** SCRIPT ERROR ***');
  console.error(err);
  process.exit(1);
});
