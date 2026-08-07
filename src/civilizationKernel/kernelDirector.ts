/**
 * KERNEL DIRECTOR
 * 
 * Master Orchestrator of CivilizationOS.
 * Coordinates every runtime, maintains global execution state, schedules startup/shutdown,
 * coordinates hot upgrades, federation, AI mesh, workflows, and constitutional governance.
 */

import { runtimeLifecycleManager } from '../platform/lifecycleManager';
import { controlPlane } from '../platform/controlPlane';
import { eventBus } from '../platform/eventBus';

import { institutionStateMachine } from './institutionStateMachine';
import { civilizationScheduler } from './civilizationScheduler';
import { institutionCompiler } from './institutionCompiler';
import { realitySyncEngine } from './realitySyncEngine';
import { civilizationPlanningGraph } from './planningGraph';
import { missionRuntimeEngine } from './missionRuntime';
import { civilizationConstitutionEngine } from './civilizationConstitution';
import { economicEngine } from './economicEngine';
import { civilizationTimeline } from './civilizationTimeline';
import { universalIntelligenceMesh } from './intelligenceMesh';
import { adaptiveGovernanceEngine } from './adaptiveGovernance';
import { civilizationOntology } from './civilizationLanguage';
import { executionContractEngine } from './executionContract';
import { platformVerificationEngine } from './platformVerification';
import { executiveOperatingLoop } from './operatingLoop';

export type KernelDirectorState = 'OFFLINE' | 'INITIALIZING' | 'OPERATIONAL' | 'UPGRADING' | 'DEGRADED' | 'HALTED';

export class KernelDirector {
  private directorState: KernelDirectorState = 'OFFLINE';

  public async bootCivilizationKernel(): Promise<{
    success: boolean;
    state: KernelDirectorState;
    verifiedGraphs: boolean;
    startedRuntimesCount: number;
    bootTimeMs: number;
  }> {
    const start = Date.now();
    this.directorState = 'INITIALIZING';

    eventBus.publish('CIVILIZATION_KERNEL_BOOT_STARTED', 'KernelDirector', { state: this.directorState });

    // 1. Sign execution contract for Kernel Director
    executionContractEngine.signContract({
      runtimeId: 'ck-kernel-director',
      runtimeVersion: '1.0.0-SOVEREIGN',
      declaredInputs: ['*'],
      declaredOutputs: ['*'],
      requiredDependencies: ['platformContainer', 'eventBus', 'governanceFabric'],
      enforcedPolicies: ['pol-platform-root'],
      grantedPermissions: ['*'],
      failureModes: [{ code: 'BOOT_FAILURE', condition: 'Subsystem initialization error' }],
      recoveryModes: [{ mode: 'RESTART', triggerCode: 'BOOT_FAILURE' }],
      signedByOwner: 'CivilizationOS Constitutional Engine'
    });

    // 2. Register Intelligence Mesh Node for Kernel Director
    universalIntelligenceMesh.registerMeshNode({
      nodeId: 'mesh-node-kernel-director',
      name: 'Civilization Kernel Director Node',
      type: 'RUNTIME',
      clearanceLevel: 5,
      capabilities: ['ORCHESTRATION', 'GOVERNANCE', 'BOOTSTRAP'],
      metadata: { role: 'GLOBAL_DIRECTOR' }
    });

    // 3. Run Platform Architectural Graph Verification
    const verif = await platformVerificationEngine.runFullVerification();

    // 4. Start all Platform Runtimes
    const runtimeStart = await runtimeLifecycleManager.startAllRuntimes();

    // 5. Seed initial timeline snapshot
    civilizationTimeline.captureSnapshot('KERNEL_BOOTSTRAP', {
      directorState: 'OPERATIONAL',
      startedRuntimesCount: runtimeStart.startedCount,
      verificationPassed: verif.overallPassed
    });

    // 6. Start Executive Continuous Operating Loop
    executiveOperatingLoop.startLoop(5000);

    this.directorState = verif.overallPassed && runtimeStart.success ? 'OPERATIONAL' : 'DEGRADED';

    const bootTimeMs = Date.now() - start;

    eventBus.publish('CIVILIZATION_KERNEL_BOOT_COMPLETED', 'KernelDirector', {
      directorState: this.directorState,
      bootTimeMs
    });

    return {
      success: this.directorState === 'OPERATIONAL',
      state: this.directorState,
      verifiedGraphs: verif.overallPassed,
      startedRuntimesCount: runtimeStart.startedCount,
      bootTimeMs
    };
  }

  public getDirectorStatus(): {
    state: KernelDirectorState;
    platformHealth: any;
    ontologyTermsCount: number;
    activeInstitutionsCount: number;
    scheduledTasksCount: number;
    intelligenceMeshSummary: any;
  } {
    return {
      state: this.directorState,
      platformHealth: controlPlane.getSystemHealth(),
      ontologyTermsCount: civilizationOntology.getAllTerms().length,
      activeInstitutionsCount: institutionStateMachine.getAllInstitutions().length,
      scheduledTasksCount: civilizationScheduler.getAllTasks().length,
      intelligenceMeshSummary: universalIntelligenceMesh.getMeshTopologySummary()
    };
  }
}

export const kernelDirector = new KernelDirector();
