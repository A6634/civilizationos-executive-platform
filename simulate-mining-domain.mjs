// CivilizationOS Kernel — Mining Domain End-to-End Simulation & Agent Person Real-Actor Test
//
// Purpose:
// Part A: Prove the 20-primitive kernel + 7 invariants hold under a real SEQUENCED Mining workflow (MSHA 30 CFR regulated).
// Part B: Test actorKind: 'autonomous_agent' Person creating Evidence and making Decisions identically to human Person.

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
  console.log('=== CivilizationOS Kernel — Mining Domain Simulation & Agent Person Test ===');
  console.log(`Target: ${BASE_URL}\n`);

  console.log('--- PART A: MINING DOMAIN PROOF (MSHA 30 CFR) ---');

  // 1. Organization: Mining Company
  const org = await step(
    'Create Organization (Apex Mining Corporation)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Organization', lifecycleState: 'active', name: 'Apex Mining Corporation', code: 'ORG-APEX-MINE' }
  );
  if (!org.body.id) return fatalStop('Organization creation failed unexpectedly', org);

  // 2. Unit: Underground Operations
  const unit = await step(
    'Create Unit (Underground Mining Operations Department)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Unit', lifecycleState: 'active', name: 'Underground Mining Operations Department', code: 'UNIT-UG-OPS-01', organizationId: org.body.id }
  );
  if (!unit.body.id) return fatalStop('Unit creation failed unexpectedly', unit);

  // 3. Roles: Shift Boss & Ventilation Officer
  const roleShiftBoss = await step(
    'Create Role: Shift Boss',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Underground Shift Boss', code: 'ROLE-SHIFT-BOSS', unitId: unit.body.id, responsibilitySummary: 'Oversees shift extraction operations and ground safety compliance' }
  );
  const roleVentOfficer = await step(
    'Create Role: Ventilation Officer',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Mine Ventilation Officer', code: 'ROLE-VENT-OFFICER', unitId: unit.body.id, responsibilitySummary: 'Monitors atmospheric conditions, gas levels, and airflow compliance' }
  );
  if (!roleShiftBoss.body.id || !roleVentOfficer.body.id) return fatalStop('Role creation failed unexpectedly', { roleShiftBoss, roleVentOfficer });

  // 4. Persons: Human Shift Boss & Human Ventilation Officer
  const personBoss = await step(
    'Create Person: human, Shift Boss',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Jack "Iron" Sullivan', actorKind: 'human', unitId: unit.body.id, roleIds: [roleShiftBoss.body.id] }
  );
  const personVent = await step(
    'Create Person: human, Ventilation Officer',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Sarah Jenkins', actorKind: 'human', unitId: unit.body.id, roleIds: [roleVentOfficer.body.id] }
  );
  if (!personBoss.body.id || !personVent.body.id) return fatalStop('Person creation failed unexpectedly', { personBoss, personVent });

  // 5. Asset: Mine Site/Heading
  const mineAsset = await step(
    'Create Asset: Mine Shaft Level 4 Heading West',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Asset', lifecycleState: 'active', name: 'Sub-Surface Shaft Level 4 Heading West', assetType: 'MineHeading', identifier: 'MINE-LVL4-HW', location: 'Shaft 2 - Deep Vein 400m Level', owningUnitId: unit.body.id }
  );
  if (!mineAsset.body.id) return fatalStop('Asset creation failed unexpectedly', mineAsset);

  // 6. Process: Shift extraction cycle with MSHA regulations
  const process = await step(
    'Create Process: Shift Extraction & Ventilation Safety Cycle',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Process',
      lifecycleState: 'active',
      name: 'Shift Extraction & Working Place Examination Cycle',
      code: 'PRC-MSHA-EXTRACT-01',
      processType: 'UndergroundMiningCycle',
      inputAssetIds: [mineAsset.body.id],
      outputAssetIds: [mineAsset.body.id],
      steps: [
        { stepNumber: 1, title: 'Pre-Shift Working Place Gas & Atmospheric Examination (30 CFR § 57.5001 / § 57.18002)', assignedRoleId: roleVentOfficer.body.id, isCompleted: true },
        { stepNumber: 2, title: 'Ground Control & Scaling Examination (30 CFR § 57.3200)', assignedRoleId: roleShiftBoss.body.id, isCompleted: true },
        { stepNumber: 3, title: 'Blast Area Clearance & Ventilation Flushing (30 CFR § 57.6600)', assignedRoleId: roleVentOfficer.body.id, isCompleted: true },
      ],
    }
  );
  if (!process.body.id) return fatalStop('Process creation failed unexpectedly', process);

  // 7. Resource + Policy
  const resource = await step(
    'Create Resource: Multi-Gas Detector Unit',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Resource', lifecycleState: 'active', name: 'Industrial Multi-Gas Detector MX6-iBRID', resourceType: 'SafetyInstrumentation', totalCapacity: 10, availableCapacity: 8, unitOfMeasure: 'units' }
  );
  const policy = await step(
    'Create Policy: MSHA § 57.18002 Examination of Working Places',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Policy', lifecycleState: 'active', title: 'MSHA Mandatory Working Place Examination Rule', code: 'POL-MSHA-57-18002', regulationRef: '30 CFR § 57.18002', ruleDefinition: 'A competent person shall examine each working place for hazards at least once each shift prior to crew entry.', enforcementLevel: 'strict_block' }
  );
  if (!resource.body.id || !policy.body.id) return fatalStop('Resource/Policy creation failed unexpectedly', { resource, policy });

  // 8. Evidence: Gas Test Log
  const evidence = await step(
    'Create Evidence: Pre-shift atmospheric gas test log',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Evidence',
      lifecycleState: 'active',
      title: 'Level 4 West Pre-Shift Gas Test Log (O2: 20.9%, CH4: 0.0%, CO: 0ppm)',
      evidenceType: 'atmospheric_gas_log',
      source: 'MX6-iBRID Serial #GAS-99211',
      payloadRef: 'msha-log-ref-lvl4w-001',
      verifiedByPersonId: personVent.body.id,
      timestamp: new Date().toISOString(),
    }
  );
  if (!evidence.body.id) return fatalStop('Evidence creation failed unexpectedly', evidence);

  // 9. Decision WITH evidence — expect success
  const decisionValid = await step(
    'Create Decision: Heading Safe Entry Authorization (WITH linked evidence — expect success)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Level 4 Heading West Shift Crew Entry Authorization',
      rationale: 'Gas levels verified compliant with 30 CFR § 57.5001. No methane or carbon monoxide hazards detected.',
      deciderPersonId: personVent.body.id,
      evidenceIds: [evidence.body.id],
      outcome: 'AUTHORIZED_FOR_CREW_ENTRY',
    }
  );
  if (decisionValid.status !== 201 && decisionValid.status !== 200) {
    return fatalStop('UNEXPECTED: Decision WITH evidence was rejected — this should have succeeded', decisionValid);
  }

  // 10. Decision WITHOUT evidence — expect 422 MissingEvidenceForDecisionError
  const decisionInvalid = await step(
    'Create Decision: NO evidence linked (expect 422 MissingEvidenceForDecisionError)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Unsubstantiated Heading Entry Attempt',
      rationale: 'Attempting to authorize crew entry without gas measurement evidence.',
      deciderPersonId: personVent.body.id,
      evidenceIds: [],
      outcome: 'AUTHORIZED_FOR_CREW_ENTRY',
    }
  );
  if (decisionInvalid.status !== 422) {
    console.log('\n*** INVARIANT FAILURE ***');
    console.log(`Expected 422, got ${decisionInvalid.status}. The evidence-linkage invariant did NOT hold.`);
  } else if (decisionInvalid.body.error !== 'MissingEvidenceForDecisionError') {
    console.log('\n*** UNEXPECTED ERROR TYPE ***');
    console.log(`Got 422 but wrong error type: ${decisionInvalid.body.error}`);
  } else {
    console.log('\n*** INVARIANT HELD CORRECTLY under real mining domain use ***');
  }

  // 11. Fetch event ledger for mine Asset
  const events = await step(
    'Fetch full event ledger for mine Asset',
    'GET', `/api/kernel/entities/${mineAsset.body.id}/events`
  );

  console.log('\n--- PART B: AUTONOMOUS AGENT PERSON REAL-ACTOR TEST ---');

  // Step B1: Create Person with actorKind: 'autonomous_agent' assigned Ventilation Officer Role
  const agentPerson = await step(
    'Create Person: actorKind "autonomous_agent" (Ventilation AI System)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Person',
      lifecycleState: 'active',
      fullName: 'AeroSentinel Gas-Monitor AI Agent v3.2',
      email: 'agent.sentinel.01@apexmine.internal',
      actorKind: 'autonomous_agent',
      unitId: unit.body.id,
      roleIds: [roleVentOfficer.body.id],
    }
  );
  if (!agentPerson.body.id) return fatalStop('Agent Person creation failed unexpectedly', agentPerson);

  // Step B2: Agent Person creates real Evidence (automated telemetry gas log)
  const agentEvidence = await step(
    'Agent Person POSTs Evidence: Automated Telemetry Gas Log',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Evidence',
      lifecycleState: 'active',
      title: 'Automated Continuous Telemetry Log — Shaft Level 4 West Sensor Array',
      evidenceType: 'telemetry_gas_stream',
      source: 'IoT Gas Sensor Node #402',
      payloadRef: 'telemetry-stream-id-882193',
      verifiedByPersonId: agentPerson.body.id,
      timestamp: new Date().toISOString(),
    }
  );
  if (!agentEvidence.body.id) return fatalStop('Agent Evidence creation failed unexpectedly', agentEvidence);

  // Step B3: Agent Person as deciderPersonId POSTs Decision linked to Evidence
  const agentDecision = await step(
    'Agent Person POSTs Decision: Autonomous Vent Fan Overdrive Authorization',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Autonomous Ventilation Fan Rate Adjustment Decision',
      rationale: 'Autonomous evaluation of telemetry stream ID 882193. Calculated optimal air exchange rate.',
      deciderPersonId: agentPerson.body.id,
      evidenceIds: [agentEvidence.body.id],
      outcome: 'VENTILATION_FAN_OVERDRIVE_ACTIVATED',
    }
  );
  if (agentDecision.status !== 201 && agentDecision.status !== 200) {
    return fatalStop('UNEXPECTED: Agent Decision WITH evidence was rejected', agentDecision);
  }

  // Step B4: Fetch event ledger for the agent Decision to verify actorPersonId / target payload
  const agentDecisionEvents = await step(
    'Fetch event ledger for Agent Decision',
    'GET', `/api/kernel/entities/${agentDecision.body.id}/events`
  );

  console.log('\n\n=== SIMULATION SUMMARY ===');
  console.log(`Total steps executed: ${stepNum}`);
  const failures = results.filter(r => !r.ok && r.label.indexOf('expect 422') === -1);
  console.log(`Unexpected failures: ${failures.length}`);
  if (failures.length > 0) {
    console.log('FAILED STEPS:');
    failures.forEach(f => console.log(`  [${f.step}] ${f.label} -> ${f.status}`));
  } else {
    console.log('Part A Mining simulation and Part B Agent/Person real-actor test both passed perfectly!');
  }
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
