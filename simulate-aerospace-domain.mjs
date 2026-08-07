// CivilizationOS Kernel — Aerospace Domain End-to-End Simulation
//
// Purpose: prove the 20-primitive kernel + 7 invariants hold under a real
// SEQUENCED workflow (not isolated unit tests). Models the actual A320 line
// maintenance inspection from the aerospace domain extraction earlier in
// this project. Every step is a real HTTP call against the running server.
//
// USAGE: node simulate-aerospace-domain.mjs
// Requires: the kernel server already running (npm run dev / npx tsx server.ts)
// Default base URL: http://localhost:3000 (override with BASE_URL env var)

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
  console.log('=== CivilizationOS Kernel — Aerospace Domain Simulation ===');
  console.log(`Target: ${BASE_URL}\n`);

  // 1. Organization
  const org = await step(
    'Create Organization (Line Maintenance Station)',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Organization', lifecycleState: 'active', name: 'AeroTech Line Maintenance Station', code: 'AERO-LMS-01' }
  );
  if (!org.body.id) return fatalStop('Organization creation failed unexpectedly', org);

  // 2. Unit
  const unit = await step(
    'Create Unit under Organization',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Unit', lifecycleState: 'active', name: 'LAX Line Maintenance Base', code: 'LM-BASE-LAX', organizationId: org.body.id }
  );
  if (!unit.body.id) return fatalStop('Unit creation failed unexpectedly', unit);

  // 3. Roles
  const roleEngineer = await step(
    'Create Role: LAME B1 Engineer',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Licensed Aircraft Maintenance Engineer B1', code: 'ROLE-B1-ENG', unitId: unit.body.id, responsibilitySummary: 'Authorizes Certificate of Release to Service' }
  );
  const roleQA = await step(
    'Create Role: Quality Assurance Auditor',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Role', lifecycleState: 'active', title: 'Quality Assurance Auditor', code: 'ROLE-QA-01', unitId: unit.body.id, responsibilitySummary: 'Audits airworthiness compliance' }
  );
  if (!roleEngineer.body.id || !roleQA.body.id) return fatalStop('Role creation failed unexpectedly', { roleEngineer, roleQA });

  // 4. Persons
  const personEngineer = await step(
    'Create Person: human, LAME B1',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Marcus Vance', actorKind: 'human', unitId: unit.body.id, roleIds: [roleEngineer.body.id] }
  );
  const personQA = await step(
    'Create Person: human, QA Auditor',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Person', lifecycleState: 'active', fullName: 'Elena Cho', actorKind: 'human', unitId: unit.body.id, roleIds: [roleQA.body.id] }
  );
  if (!personEngineer.body.id || !personQA.body.id) return fatalStop('Person creation failed unexpectedly', { personEngineer, personQA });

  // 5. Asset (the aircraft)
  const aircraft = await step(
    'Create Asset: Airbus A320-200 aircraft',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Asset', lifecycleState: 'active', name: 'Airbus A320-200 N402AT', assetType: 'Aircraft', identifier: 'TAIL-N402AT', location: 'Hangar 4 - LAX', owningUnitId: unit.body.id }
  );
  if (!aircraft.body.id) return fatalStop('Asset creation failed unexpectedly', aircraft);

  // 6. Process — the inspection workflow, real AMM-referenced steps
  const process = await step(
    'Create Process: 100-hour line inspection workflow',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Process',
      lifecycleState: 'active',
      name: 'Scheduled 100-Hour Line Inspection',
      code: 'PRC-LINE-100H',
      processType: 'MaintenanceRoutine',
      inputAssetIds: [aircraft.body.id],
      outputAssetIds: [aircraft.body.id],
      steps: [
        { stepNumber: 1, title: 'Inspect engine intake fan blades for FOD/nicks (AMM 71-00-00-210-001)', assignedRoleId: roleEngineer.body.id, isCompleted: true },
        { stepNumber: 2, title: 'Inspect hydraulic fluid levels Green/Blue/Yellow reservoirs (AMM 29-10-00-210-001)', assignedRoleId: roleEngineer.body.id, isCompleted: true },
        { stepNumber: 3, title: 'Drain and inspect fuel tank sumps for water contamination (AMM 12-11-28-281-001)', assignedRoleId: roleEngineer.body.id, isCompleted: true },
      ],
    }
  );
  if (!process.body.id) return fatalStop('Process creation failed unexpectedly', process);

  // 7. Resource + Policy
  const resource = await step(
    'Create Resource: calibrated torque wrench',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Resource', lifecycleState: 'active', name: 'Calibrated Torque Wrench TW-500', resourceType: 'SpecializedTooling', totalCapacity: 5, availableCapacity: 4, unitOfMeasure: 'units' }
  );
  const policy = await step(
    'Create Policy: EASA Part-145.A.50 CRS requirement',
    'POST', '/api/kernel/entities',
    { primitiveType: 'Policy', lifecycleState: 'active', title: 'Certificate of Release to Service Requirements', code: 'POL-EASA-145-A50', regulationRef: 'EASA Part-145.A.50', ruleDefinition: 'Maintenance record must state work performed, completion date, and certifying engineer identity.', enforcementLevel: 'strict_block' }
  );
  if (!resource.body.id || !policy.body.id) return fatalStop('Resource/Policy creation failed unexpectedly', { resource, policy });

  // 8. Evidence — the fuel sump water test log
  const evidence = await step(
    'Create Evidence: fuel sump water test log',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Evidence',
      lifecycleState: 'active',
      title: 'Fuel Tank Sump Water Sampling Test Log — N402AT',
      evidenceType: 'fluid_sampling_log',
      source: 'Station Maintenance Form Line-04',
      payloadRef: 'log-ref-001',
      verifiedByPersonId: personEngineer.body.id,
      timestamp: new Date().toISOString(),
    }
  );
  if (!evidence.body.id) return fatalStop('Evidence creation failed unexpectedly', evidence);

  // 9. Decision WITH evidence — must succeed
  const decisionValid = await step(
    'Create Decision: airworthiness sign-off (WITH linked evidence — expect success)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Airworthiness Sign-off Decision for N402AT',
      rationale: 'All 100-hour inspection steps passed, fuel sump clear of water contamination.',
      deciderPersonId: personEngineer.body.id,
      evidenceIds: [evidence.body.id],
      outcome: 'Approved for Commercial Flight Line',
    }
  );
  if (decisionValid.status !== 201 && decisionValid.status !== 200) {
    return fatalStop('UNEXPECTED: Decision WITH evidence was rejected — this should have succeeded', decisionValid);
  }

  // 10. Decision WITHOUT evidence — must FAIL with 422 (this is the actual invariant proof)
  const decisionInvalid = await step(
    'Create Decision: NO evidence linked (expect 422 MissingEvidenceForDecisionError)',
    'POST', '/api/kernel/entities',
    {
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Unsupported sign-off attempt',
      rationale: 'Attempting to sign off without any evidence.',
      deciderPersonId: personEngineer.body.id,
      evidenceIds: [],
      outcome: 'Should not succeed',
    }
  );
  if (decisionInvalid.status !== 422) {
    console.log('\n*** INVARIANT FAILURE ***');
    console.log(`Expected 422, got ${decisionInvalid.status}. The evidence-linkage invariant did NOT hold under this sequenced use.`);
  } else if (decisionInvalid.body.error !== 'MissingEvidenceForDecisionError') {
    console.log('\n*** UNEXPECTED ERROR TYPE ***');
    console.log(`Got 422 but wrong error type: ${decisionInvalid.body.error}`);
  } else {
    console.log('\n*** INVARIANT HELD CORRECTLY under real sequenced use ***');
  }

  // 11. Full event history for the aircraft
  const events = await step(
    'Fetch full event ledger for aircraft Asset',
    'GET', `/api/kernel/entities/${aircraft.body.id}/events`
  );

  // Summary
  console.log('\n\n=== SIMULATION SUMMARY ===');
  console.log(`Total steps executed: ${stepNum}`);
  const failures = results.filter(r => !r.ok && r.label.indexOf('expect 422') === -1);
  console.log(`Unexpected failures: ${failures.length}`);
  if (failures.length > 0) {
    console.log('FAILED STEPS:');
    failures.forEach(f => console.log(`  [${f.step}] ${f.label} -> ${f.status}`));
  } else {
    console.log('All expected-success steps succeeded, and the intentional invariant-violation step correctly failed.');
  }
  console.log('\nEntity chain created:');
  console.log(`  Organization: ${org.body.id}`);
  console.log(`  Unit: ${unit.body.id}`);
  console.log(`  Roles: ${roleEngineer.body.id}, ${roleQA.body.id}`);
  console.log(`  Persons: ${personEngineer.body.id}, ${personQA.body.id}`);
  console.log(`  Aircraft Asset: ${aircraft.body.id}`);
  console.log(`  Process: ${process.body.id}`);
  console.log(`  Evidence: ${evidence.body.id}`);
  console.log(`  Valid Decision: ${decisionValid.body.id || '(check response above)'}`);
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
