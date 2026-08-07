// Part 1: Real Concurrency Stress Test
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

async function main() {
  console.log('=== PART 1: Real Concurrency Stress Test ===');

  // 1. Create a Resource entity with starting capacity 10
  const createRes = await fetch(`${BASE_URL}/api/kernel/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Resource',
      lifecycleState: 'active',
      name: 'Stress Test Concrete Mixer Truck Fleet',
      resourceType: 'HeavyEquipment',
      totalCapacity: 10,
      availableCapacity: 10,
      unitOfMeasure: 'units'
    })
  });

  const resource = await createRes.json();
  console.log(`Created Resource ID: ${resource.id}, Starting availableCapacity: ${resource.availableCapacity}`);

  // 2. Fire 10 concurrent atomic adjust-capacity requests using Promise.all
  console.log('\nFiring 10 concurrent POST /adjust-capacity requests (delta: -1) via Promise.all...');

  const startTime = Date.now();
  const workerResults = await Promise.all(
    Array.from({ length: 10 }, async (_, i) => {
      const adjustRes = await fetch(`${BASE_URL}/api/kernel/entities/${resource.id}/adjust-capacity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          delta: -1
        })
      });
      const updatedEntity = await adjustRes.json();
      return { worker: i + 1, status: adjustRes.status, updatedCapacity: updatedEntity.availableCapacity };
    })
  );
  const durationMs = Date.now() - startTime;

  console.log(`All 10 requests resolved in ${durationMs}ms.\n`);
  console.log('Worker execution log:');
  console.table(workerResults);

  // 3. Final GET to check resulting availableCapacity and event count
  const finalRes = await fetch(`${BASE_URL}/api/kernel/entities/${resource.id}`);
  const finalResource = await finalRes.json();

  const eventsRes = await fetch(`${BASE_URL}/api/kernel/entities/${resource.id}/events`);
  const events = await eventsRes.json();

  console.log('\n=== RESULTS ===');
  console.log(`Starting availableCapacity: 10`);
  console.log(`Expected availableCapacity (if fully serialized & non-lost): 0`);
  console.log(`Actual final availableCapacity: ${finalResource.availableCapacity}`);
  console.log(`Total events recorded in ledger: ${events.length}`);
  console.log(`Matches expectation (0)? ${finalResource.availableCapacity === 0 ? 'YES' : 'NO'}`);
}

main().catch(console.error);
