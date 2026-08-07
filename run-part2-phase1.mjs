// Part 2: Recovery / Replay Validation - Phase 1 (Create Entities & Record State)
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

async function main() {
  console.log('=== PART 2: Recovery Validation — Phase 1 (Entity Creation) ===');

  // 1. Organization
  const orgRes = await fetch(`${BASE_URL}/api/kernel/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Organization',
      lifecycleState: 'active',
      name: 'Titan Defense Systems Corp',
      code: 'ORG-TITAN-DEFENSE'
    })
  });
  const org = await orgRes.json();

  // 2. Unit
  const unitRes = await fetch(`${BASE_URL}/api/kernel/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Unit',
      lifecycleState: 'active',
      name: 'Advanced Systems Lab Unit',
      code: 'UNIT-ADV-SYS',
      organizationId: org.id
    })
  });
  const unit = await unitRes.json();

  // 3. Person
  const personRes = await fetch(`${BASE_URL}/api/kernel/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Person',
      lifecycleState: 'active',
      fullName: 'Commander Sarah Connor',
      actorKind: 'human',
      unitId: unit.id
    })
  });
  const person = await personRes.json();

  // 4. Evidence
  const evidenceRes = await fetch(`${BASE_URL}/api/kernel/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Evidence',
      lifecycleState: 'active',
      title: 'Structural Thermal Imaging Audit Log #REC-88',
      evidenceType: 'thermal_scan',
      source: 'FLIR Thermal Array Sensor #102',
      payloadRef: 'ref-thermal-titan-88',
      verifiedByPersonId: person.id,
      timestamp: new Date().toISOString()
    })
  });
  const evidence = await evidenceRes.json();

  // 5. Decision
  const decisionRes = await fetch(`${BASE_URL}/api/kernel/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Decision',
      lifecycleState: 'active',
      title: 'Containment Vault Pressurization Authorization',
      rationale: 'FLIR Thermal Imaging verified zero temperature anomalies across all vault seals.',
      deciderPersonId: person.id,
      evidenceIds: [evidence.id],
      outcome: 'VAULT_PRESSURIZATION_APPROVED'
    })
  });
  const decision = await decisionRes.json();

  const entities = [org, unit, person, evidence, decision];

  console.log('\nCreated Entities Overview:');
  const summaryBefore = [];

  for (const ent of entities) {
    const eventsRes = await fetch(`${BASE_URL}/api/kernel/entities/${ent.id}/events`);
    const events = await eventsRes.json();

    summaryBefore.push({
      id: ent.id,
      primitiveType: ent.primitiveType,
      nameOrTitle: ent.name || ent.fullName || ent.title,
      lifecycleState: ent.lifecycleState,
      eventCount: events.length,
      eventsSummary: events.map(e => `${e.eventType} (${e.id})`).join(', ')
    });
  }

  console.table(summaryBefore);

  console.log('\nFull JSON Data for Comparison (Save this to file /part2-before.json):');
  const fullDataBefore = {};
  for (const ent of entities) {
    const entRes = await fetch(`${BASE_URL}/api/kernel/entities/${ent.id}`);
    const entJson = await entRes.json();
    const eventsRes = await fetch(`${BASE_URL}/api/kernel/entities/${ent.id}/events`);
    const eventsJson = await eventsRes.json();

    fullDataBefore[ent.id] = {
      entity: entJson,
      events: eventsJson
    };
  }

  console.log(JSON.stringify(fullDataBefore, null, 2));

  // Write to disk for verification
  const fs = await import('node:fs');
  fs.writeFileSync('./part2-before.json', JSON.stringify(fullDataBefore, null, 2));
  console.log('\nSuccessfully saved pre-kill snapshot to ./part2-before.json');
}

main().catch(console.error);
