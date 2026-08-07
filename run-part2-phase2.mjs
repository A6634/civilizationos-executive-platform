// Part 2: Recovery / Replay Validation - Phase 2 (Verification After Process Restart)
import fs from 'node:fs';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

async function main() {
  console.log('=== PART 2: Recovery Validation — Phase 2 (Post-Restart Re-Fetch & Comparison) ===');

  if (!fs.existsSync('./part2-before.json')) {
    console.error('Error: ./part2-before.json not found!');
    process.exit(1);
  }

  const beforeData = JSON.parse(fs.readFileSync('./part2-before.json', 'utf8'));
  const entityIds = Object.keys(beforeData);

  console.log(`Re-fetching ${entityIds.length} entities from restarted server at ${BASE_URL}...\n`);

  const comparisonReport = [];
  let allMatched = true;

  for (const id of entityIds) {
    const original = beforeData[id];
    const entType = original.entity.primitiveType;

    // Fetch entity post-restart
    const entRes = await fetch(`${BASE_URL}/api/kernel/entities/${id}`);
    const currentEntity = await entRes.json();

    // Fetch events post-restart
    const eventsRes = await fetch(`${BASE_URL}/api/kernel/entities/${id}/events`);
    const currentEvents = await eventsRes.json();

    // Verification checks
    const entityExists = entRes.status === 200 && currentEntity.id === id;
    const dataMatches = JSON.stringify(original.entity) === JSON.stringify(currentEntity);
    const eventCountMatches = original.events.length === currentEvents.length;
    const eventsMatch = JSON.stringify(original.events) === JSON.stringify(currentEvents);

    if (!entityExists || !dataMatches || !eventCountMatches || !eventsMatch) {
      allMatched = false;
    }

    comparisonReport.push({
      id,
      primitiveType: entType,
      existsPostRestart: entityExists ? 'YES' : 'NO',
      entityDataMatch: dataMatches ? 'EXACT MATCH' : 'MISMATCH',
      eventCountBefore: original.events.length,
      eventCountAfter: currentEvents.length,
      eventDataMatch: eventsMatch ? 'EXACT MATCH' : 'MISMATCH'
    });

    console.log(`--- Entity [${id}] (${entType}) ---`);
    console.log(`Before Entity Data:\n${JSON.stringify(original.entity, null, 2)}`);
    console.log(`After Entity Data:\n${JSON.stringify(currentEntity, null, 2)}`);
    console.log(`Before Event Ledger (${original.events.length} events):\n${JSON.stringify(original.events, null, 2)}`);
    console.log(`After Event Ledger (${currentEvents.length} events):\n${JSON.stringify(currentEvents, null, 2)}\n`);
  }

  console.log('=== SIDE-BY-SIDE SUMMARY REPORT ===');
  console.table(comparisonReport);

  console.log(`Overall Recovery Verdict: ${allMatched ? 'PERFECT RECOVERY (All entities, events, IDs, and order matched 100%)' : 'MISMATCH DETECTED'}`);
}

main().catch(console.error);
