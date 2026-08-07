import { KernelDatabase } from '../kernel/db';
import { KernelEngine } from '../kernel/kernelEngine';
import {
  AutonomousExecutiveEngine,
  ExecutiveContextEngine,
  ConfidenceCalibrationManager,
  RecommendationEvaluator,
  InstitutionalMemoryReplayer,
  CrossOrgPatternAnalyzer
} from './autonomousExecutiveIntelligence';
import { ExecutiveReasoningEngine } from './reasoningEngine';

export function runPhase6AutonomousDemonstration() {
  console.log('=== BRAQMIND PHASE 6: AUTONOMOUS EXECUTIVE INTELLIGENCE RUNTIME DEMO ===');

  // 1. Executive Context Engine
  console.log('\n--- 1. EXECUTIVE CONTEXT ENGINE ---');
  const initialContext = ExecutiveContextEngine.getContext();
  console.log('Executive Context:', JSON.stringify(initialContext, null, 2));

  // 2. Autonomous Pipeline Trigger (Event -> Memory -> Graph -> Pattern -> Reasoning -> Decision -> Calibration -> Plan)
  console.log('\n--- 2. AUTONOMOUS END-TO-END PIPELINE TRIGGER ---');
  const testEvent: any = {
    id: `evt-demo-${Date.now()}`,
    primitiveType: 'Event',
    eventType: 'RESOURCE_CAPACITY_DEPLETED',
    targetEntityId: 'res-mining-drill-01',
    targetEntityType: 'Resource',
    actorPersonId: 'usr-exec-01',
    payload: { action: 'capacity_drop', availableCapacity: 0, reason: 'unplanned_maintenance' },
    timestamp: new Date().toISOString(),
    lifecycleState: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const pipelineOutput = AutonomousExecutiveEngine.processKernelEvent(testEvent);
  console.log('Pipeline Execution Output:', JSON.stringify(pipelineOutput, null, 2));

  // 3. Confidence Calibration
  console.log('\n--- 3. CONFIDENCE CALIBRATION ENGINE ---');
  const dashboard = ExecutiveReasoningEngine.getExecutiveDashboard();
  if (dashboard.recommendations.length > 0) {
    const calibratedRec = ConfidenceCalibrationManager.calibrateRecommendation(dashboard.recommendations[0]);
    console.log('Calibrated Recommendation:', JSON.stringify(calibratedRec, null, 2));
  }

  // 4. Recommendation Evaluation (Predicted vs Actual Outcome)
  console.log('\n--- 4. RECOMMENDATION EVALUATION ENGINE ---');
  const evalRecord = RecommendationEvaluator.evaluateOutcome(
    'rec-res-res-mining-drill-01',
    'res-mining-drill-01',
    'Predicted 25% capacity restoration restores site throughput and prevents penalty cascade.',
    'Actual 25% capacity buffer allocated via atomic adjustment; rotary drill operational at 100% capacity.'
  );
  console.log('Outcome Evaluation Record:', JSON.stringify(evalRecord, null, 2));

  // 5. Institutional Memory Replay
  console.log('\n--- 5. INSTITUTIONAL MEMORY REPLAY ---');
  const replayTrace = InstitutionalMemoryReplayer.replayDecisionMemory('DEC-001');
  console.log('Institutional Memory Replay Trace:', JSON.stringify(replayTrace, null, 2));

  // 6. Cross-Organization Pattern Comparison (Aerospace, Mining, Construction)
  console.log('\n--- 6. CROSS-ORGANIZATION PATTERN COMPARISON ---');
  const crossOrgReport = CrossOrgPatternAnalyzer.generateCrossOrgReport();
  console.log('Cross-Organization Enclave Report:', JSON.stringify(crossOrgReport, null, 2));

  console.log('\n=== PHASE 6 AUTONOMOUS DEMONSTRATION COMPLETE ===');
  return {
    context: initialContext,
    pipelineOutput,
    evalRecord,
    replayTrace,
    crossOrgReport
  };
}

// Execute if run directly
if (process.env.RUN_DEMO === 'true') {
  runPhase6AutonomousDemonstration();
}
