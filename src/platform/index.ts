/**
 * CIVILIZATIONOS UNIFIED PLATFORM RUNTIME ENTRYPOINT
 * 
 * Central platform initializer registering core runtime engines (Event Bus, Module Runtime,
 * Executable Policy Engine, Workflow Engine, Command Runtime, Simulation Runtime, Cognitive AI Runtime,
 * Domain Pack Runtime, Permission Runtime, and Service Container) into a single cohesive runtime backbone.
 */

import { platformContainer, SERVICE_KEYS } from './serviceContainer';
import { eventBus } from './eventBus';
import { moduleRuntimeEngine } from './moduleRuntime';
import { policyRuntimeEngine } from './policyRuntime';
import { workflowRuntimeEngine } from './workflowRuntime';
import { commandRuntimeEngine } from './commandRuntime';
import { simulationRuntimeEngine } from './simulationRuntime';
import { cognitiveAIRuntimeEngine } from './cognitiveRuntime';
import { domainPackRuntimeEngine } from './domainPackRuntime';
import { permissionRuntimeEngine } from './permissionRuntime';
import { pluginRuntimeEngine } from './pluginRuntime';

import { KernelDatabase } from '../kernel/db';
import { KernelEngine } from '../kernel/kernelEngine';
import { KnowledgeGraphEngine } from '../braqmind/knowledgeGraphEngine';
import { DecisionIntelligenceEngine } from '../braqmind/decisionIntelligenceEngine';
import { OrganizationalMemoryEngine } from '../braqmind/memoryEngine';
import { OrganizationalLearningEngine } from '../braqmind/learningEngine';
import { PlanningEngine } from '../braqmind/planningEngine';
import { ExecutiveReasoningEngine } from '../braqmind/reasoningEngine';
import { ExecutiveExecutionLayer } from '../braqmind/executiveExecutionLayer';
import { ExecutiveOperatingCycle } from '../braqmind/executiveOperatingCycle';

import { manifestManager } from './manifest';
import { runtimeDependencyGraph } from './dependencyGraph';
import { universalConfigEngine } from './configEngine';
import { civilizationMarketplace } from './marketplace';
import { domainSDK, organizationSDK } from './domainSDK';
import { federationRuntime } from './federation';
import { infrastructureContainer } from './infrastructure';
import { executionFabric } from './executionFabric';
import { observabilityPlatform } from './observability';
import { institutionalMemoryFabric } from './memoryFabric';
import { governanceFabric } from './governanceFabric';
import { securityFabric } from './securityFabric';
import { developerPlatform } from './devPlatform';
import { multiModelAIOrchestrator } from './aiOrchestrator';
import { controlPlane } from './controlPlane';
import { runtimeMetaModelEngine } from './metaModel';
import { universalAgentFabric } from './agentFabric';
import { CognitiveExecutionGraph } from './cognitiveGraph';
import { institutionalDigitalTwinFabric } from './digitalTwinFabric';
import { universalMemoryArchitecture } from './universalMemory';
import { selfEvolutionEngine } from './selfEvolution';
import { organizationComposer } from './organizationComposer';
import { universalAPIFabric } from './apiFabric';
import { runtimeLifecycleManager } from './lifecycleManager';
import { runtimeUpgradeManager, runtimeRecoveryEngine } from './upgradeManager';
import { aiGovernanceRuntime } from './aiGovernance';
import { universalConnectorFramework } from './connectorFramework';
import { unifiedKnowledgeFabric } from './knowledgeFabric';
import { executionProvenanceEngine } from './executionProvenance';
import { sovereigntyManager } from './sovereigntyManager';
import { autonomousPlannerEngine } from './autonomousPlanner';
import { continuousValidationEngine } from './continuousValidation';
import { platformSDK } from './platformSDK';

// Register standard platform runtime instances into Universal Service Container
platformContainer.registerInstance('eventBus', eventBus);
platformContainer.registerInstance('moduleRuntimeEngine', moduleRuntimeEngine);
platformContainer.registerInstance(SERVICE_KEYS.POLICY_SERVICE, policyRuntimeEngine);
platformContainer.registerInstance(SERVICE_KEYS.WORKFLOW_SERVICE, workflowRuntimeEngine);
platformContainer.registerInstance('commandRuntimeEngine', commandRuntimeEngine);
platformContainer.registerInstance(SERVICE_KEYS.DIGITAL_TWIN_SERVICE, simulationRuntimeEngine);
platformContainer.registerInstance(SERVICE_KEYS.REASONING_SERVICE, cognitiveAIRuntimeEngine);
platformContainer.registerInstance('domainPackRuntimeEngine', domainPackRuntimeEngine);
platformContainer.registerInstance('permissionRuntimeEngine', permissionRuntimeEngine);
platformContainer.registerInstance('pluginRuntimeEngine', pluginRuntimeEngine);
platformContainer.registerInstance('manifestManager', manifestManager);
platformContainer.registerInstance('runtimeDependencyGraph', runtimeDependencyGraph);
platformContainer.registerInstance('universalConfigEngine', universalConfigEngine);
platformContainer.registerInstance('civilizationMarketplace', civilizationMarketplace);
platformContainer.registerInstance('domainSDK', domainSDK);
platformContainer.registerInstance('organizationSDK', organizationSDK);
platformContainer.registerInstance('federationRuntime', federationRuntime);
platformContainer.registerInstance('infrastructureContainer', infrastructureContainer);
platformContainer.registerInstance('executionFabric', executionFabric);
platformContainer.registerInstance('observabilityPlatform', observabilityPlatform);
platformContainer.registerInstance('institutionalMemoryFabric', institutionalMemoryFabric);
platformContainer.registerInstance('governanceFabric', governanceFabric);
platformContainer.registerInstance('securityFabric', securityFabric);
platformContainer.registerInstance('developerPlatform', developerPlatform);
platformContainer.registerInstance('multiModelAIOrchestrator', multiModelAIOrchestrator);
platformContainer.registerInstance('controlPlane', controlPlane);
platformContainer.registerInstance('runtimeMetaModelEngine', runtimeMetaModelEngine);
platformContainer.registerInstance('universalAgentFabric', universalAgentFabric);
platformContainer.registerInstance('institutionalDigitalTwinFabric', institutionalDigitalTwinFabric);
platformContainer.registerInstance('universalMemoryArchitecture', universalMemoryArchitecture);
platformContainer.registerInstance('selfEvolutionEngine', selfEvolutionEngine);
platformContainer.registerInstance('organizationComposer', organizationComposer);
platformContainer.registerInstance('universalAPIFabric', universalAPIFabric);
platformContainer.registerInstance('runtimeLifecycleManager', runtimeLifecycleManager);
platformContainer.registerInstance('runtimeUpgradeManager', runtimeUpgradeManager);
platformContainer.registerInstance('runtimeRecoveryEngine', runtimeRecoveryEngine);
platformContainer.registerInstance('aiGovernanceRuntime', aiGovernanceRuntime);
platformContainer.registerInstance('universalConnectorFramework', universalConnectorFramework);
platformContainer.registerInstance('unifiedKnowledgeFabric', unifiedKnowledgeFabric);
platformContainer.registerInstance('executionProvenanceEngine', executionProvenanceEngine);
platformContainer.registerInstance('sovereigntyManager', sovereigntyManager);
platformContainer.registerInstance('autonomousPlannerEngine', autonomousPlannerEngine);
platformContainer.registerInstance('continuousValidationEngine', continuousValidationEngine);
platformContainer.registerInstance('platformSDK', platformSDK);

// Register Core Intelligence Engine Factories into Service Container
platformContainer.registerFactory(SERVICE_KEYS.KERNEL_GATEWAY, () => new KernelEngine(new KernelDatabase()));
platformContainer.registerFactory(SERVICE_KEYS.GRAPH_SERVICE, () => new KnowledgeGraphEngine());
platformContainer.registerFactory(SERVICE_KEYS.DECISION_SERVICE, () => new DecisionIntelligenceEngine());
platformContainer.registerFactory(SERVICE_KEYS.MEMORY_SERVICE, () => new OrganizationalMemoryEngine());
platformContainer.registerFactory(SERVICE_KEYS.LEARNING_SERVICE, () => new OrganizationalLearningEngine());
platformContainer.registerFactory(SERVICE_KEYS.PLANNING_SERVICE, () => new PlanningEngine());
platformContainer.registerFactory('autonomousReasoningEngine', () => new ExecutiveReasoningEngine());
platformContainer.registerFactory('executiveExecutionLayer', () => new ExecutiveExecutionLayer());
platformContainer.registerFactory('executiveOperatingCycle', () => new ExecutiveOperatingCycle());

export {
  platformContainer,
  SERVICE_KEYS,
  eventBus,
  moduleRuntimeEngine,
  policyRuntimeEngine,
  workflowRuntimeEngine,
  commandRuntimeEngine,
  simulationRuntimeEngine,
  cognitiveAIRuntimeEngine,
  domainPackRuntimeEngine,
  permissionRuntimeEngine,
  pluginRuntimeEngine,
  manifestManager,
  runtimeDependencyGraph,
  universalConfigEngine,
  civilizationMarketplace,
  domainSDK,
  organizationSDK,
  federationRuntime,
  infrastructureContainer,
  executionFabric,
  observabilityPlatform,
  institutionalMemoryFabric,
  governanceFabric,
  securityFabric,
  developerPlatform,
  multiModelAIOrchestrator,
  controlPlane,
  runtimeMetaModelEngine,
  universalAgentFabric,
  CognitiveExecutionGraph,
  institutionalDigitalTwinFabric,
  universalMemoryArchitecture,
  selfEvolutionEngine,
  organizationComposer,
  universalAPIFabric
};

export async function initializeCivilizationOSPlatform(): Promise<void> {
  // Initialize module runtime objects
  await moduleRuntimeEngine.initializeAll();

  // Publish Platform Boot Event
  await eventBus.publish('CivilizationOSPlatformBooted', 'PlatformRuntime', {
    timestamp: new Date().toISOString(),
    status: 'OPERATIONAL',
    activeModulesCount: moduleRuntimeEngine.getAllActiveModules().length,
    registeredDomainPacksCount: domainPackRuntimeEngine.getAllDomainPacks().length
  }, { priority: 'CRITICAL' });
}
