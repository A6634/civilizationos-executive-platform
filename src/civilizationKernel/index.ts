/**
 * CIVILIZATION KERNEL (CK)
 * 
 * Constitutional brain and global orchestration layer of CivilizationOS.
 */

import { platformContainer } from '../platform/serviceContainer';

import { kernelDirector } from './kernelDirector';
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

// Register all Civilization Kernel services into Universal Platform Container
platformContainer.registerInstance('kernelDirector', kernelDirector);
platformContainer.registerInstance('institutionStateMachine', institutionStateMachine);
platformContainer.registerInstance('civilizationScheduler', civilizationScheduler);
platformContainer.registerInstance('institutionCompiler', institutionCompiler);
platformContainer.registerInstance('realitySyncEngine', realitySyncEngine);
platformContainer.registerInstance('civilizationPlanningGraph', civilizationPlanningGraph);
platformContainer.registerInstance('missionRuntimeEngine', missionRuntimeEngine);
platformContainer.registerInstance('civilizationConstitutionEngine', civilizationConstitutionEngine);
platformContainer.registerInstance('economicEngine', economicEngine);
platformContainer.registerInstance('civilizationTimeline', civilizationTimeline);
platformContainer.registerInstance('universalIntelligenceMesh', universalIntelligenceMesh);
platformContainer.registerInstance('adaptiveGovernanceEngine', adaptiveGovernanceEngine);
platformContainer.registerInstance('civilizationOntology', civilizationOntology);
platformContainer.registerInstance('executionContractEngine', executionContractEngine);
platformContainer.registerInstance('platformVerificationEngine', platformVerificationEngine);

export {
  kernelDirector,
  institutionStateMachine,
  civilizationScheduler,
  institutionCompiler,
  realitySyncEngine,
  civilizationPlanningGraph,
  missionRuntimeEngine,
  civilizationConstitutionEngine,
  economicEngine,
  civilizationTimeline,
  universalIntelligenceMesh,
  adaptiveGovernanceEngine,
  civilizationOntology,
  executionContractEngine,
  platformVerificationEngine
};
