import { ExecutiveOperatingCycle } from './executiveOperatingCycle';

export function runPhase7EocDemonstration() {
  console.log('=== BRAQMIND PHASE 7: EXECUTIVE OPERATING CYCLE (EOC) DEMONSTRATION ===\n');

  // Run Cycle 1: Aerospace Enclave (Resource Bottleneck)
  console.log('--- CYCLE 1: AEROSPACE ENCLAVE (Aero Turbine Test Bench #1) ---');
  const cycle1 = ExecutiveOperatingCycle.runCycle({
    targetEntityId: 'res-aero-turbine-01',
    enclave: 'AEROSPACE',
    autoApprove: true, // TEST-ONLY OVERRIDE: autoApprove set to true for automated test execution
    customGoal: 'Autonomous Reallocation of Aero Turbine Test Bench Capacity'
  });
  console.log(`Cycle 1 ID: ${cycle1.cycleId} | Duration: ${cycle1.cycleDurationMs}ms | Variance: ${cycle1.outcome.varianceScore}`);

  // Run Cycle 2: Aerospace Enclave (Contract Boundary)
  console.log('\n--- CYCLE 2: AEROSPACE ENCLAVE (Defense Propulsion Contract) ---');
  const cycle2 = ExecutiveOperatingCycle.runCycle({
    targetEntityId: 'con-aero-defense-01',
    enclave: 'AEROSPACE',
    autoApprove: true, // TEST-ONLY OVERRIDE: autoApprove set to true for automated test execution
    customGoal: 'Normalize Retainage Terms for Aerospace Defense Propulsion Contract'
  });
  console.log(`Cycle 2 ID: ${cycle2.cycleId} | Duration: ${cycle2.cycleDurationMs}ms | Variance: ${cycle2.outcome.varianceScore}`);

  // Run Cycle 3: Mining Enclave (Drill Rig Exhaustion)
  console.log('\n--- CYCLE 3: MINING ENCLAVE (Rotary Pit Drill Rig #4) ---');
  const cycle3 = ExecutiveOperatingCycle.runCycle({
    targetEntityId: 'res-mining-drill-01',
    enclave: 'MINING',
    autoApprove: true, // TEST-ONLY OVERRIDE: autoApprove set to true for automated test execution
    customGoal: 'Deploy Buffer Capacity to Rotary Pit Drill Rig #4'
  });
  console.log(`Cycle 3 ID: ${cycle3.cycleId} | Duration: ${cycle3.cycleDurationMs}ms | Variance: ${cycle3.outcome.varianceScore}`);

  // Run Cycle 4: Mining Enclave (Site Lease Agreement)
  console.log('\n--- CYCLE 4: MINING ENCLAVE (Lithium Site Lease) ---');
  const cycle4 = ExecutiveOperatingCycle.runCycle({
    targetEntityId: 'con-mining-lease-01',
    enclave: 'MINING',
    autoApprove: true, // TEST-ONLY OVERRIDE: autoApprove set to true for automated test execution
    customGoal: 'Audit and Normalize Lithium Extraction Lease Terms'
  });
  console.log(`Cycle 4 ID: ${cycle4.cycleId} | Duration: ${cycle4.cycleDurationMs}ms | Variance: ${cycle4.outcome.varianceScore}`);

  // Run Cycle 5: Construction Enclave (500T Tower Crane)
  console.log('\n--- CYCLE 5: CONSTRUCTION ENCLAVE (500T Tower Crane) ---');
  const cycle5 = ExecutiveOperatingCycle.runCycle({
    targetEntityId: 'res-const-crane-01',
    enclave: 'CONSTRUCTION',
    autoApprove: true, // TEST-ONLY OVERRIDE: autoApprove set to true for automated test execution
    customGoal: 'Reallocate Counterweight and Crane Capacity for Port Terminal Project'
  });
  console.log(`Cycle 5 ID: ${cycle5.cycleId} | Duration: ${cycle5.cycleDurationMs}ms | Variance: ${cycle5.outcome.varianceScore}`);

  // Query Cycle History
  console.log('\n--- CYCLE HISTORY QUERY ---');
  const history = ExecutiveOperatingCycle.getHistory();
  console.log(`Total Cycles in History: ${history.length}`);

  // Query Timeline Replay for Cycle 1
  console.log('\n--- TIMELINE REPLAY FOR CYCLE 1 ---');
  const replay = ExecutiveOperatingCycle.getTimelineReplay(cycle1.cycleId);
  console.log(`Replay Stages Count: ${replay?.replayTrace.length} | Goal: ${cycle1.chosenRecommendation.title}`);

  // Executive KPIs
  console.log('\n--- EXECUTIVE KPIS ---');
  const kpis = ExecutiveOperatingCycle.getKPIs();
  console.log(JSON.stringify(kpis, null, 2));

  return {
    cycle1,
    cycle2,
    cycle3,
    cycle4,
    cycle5,
    historyCount: history.length,
    replay,
    kpis
  };
}
