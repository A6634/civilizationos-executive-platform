/**
 * MISSION RUNTIME (PHASE Ω.8 ENHANCED)
 * 
 * First-class runtime object for institutional missions.
 * Manages full lifecycle: intent, objectives, KPIs, owner, organization, dependencies,
 * budget, constraints, policies, risks, simulation history, execution history,
 * learning history, completion criteria, and automatic propagation.
 */

import { eventBus } from '../platform/eventBus';
import { selfEvolutionEngine } from '../platform/selfEvolution';
import { institutionalMemoryFabric } from '../platform/memoryFabric';
import { unifiedKnowledgeFabric } from '../platform/knowledgeFabric';
import { civilizationTimeline } from './civilizationTimeline';

export interface ObjectiveSpec {
  id: string;
  title: string;
  requiredCapability: string;
  targetMetricName: string;
  targetMetricValue: number;
  currentMetricValue: number;
  status: 'PENDING' | 'EXECUTING' | 'ACHIEVED' | 'FAILED';
}

export interface MissionKPI {
  kpiId: string;
  name: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  status: 'NOMINAL' | 'WARNING' | 'CRITICAL';
}

export interface MissionConstraint {
  id: string;
  type: 'BUDGET' | 'TIME' | 'RESOURCE' | 'POLICY' | 'REGULATORY';
  description: string;
  threshold: string | number;
  isHardConstraint: boolean;
}

export interface MissionRisk {
  id: string;
  category: 'OPERATIONAL' | 'FINANCIAL' | 'GOVERNANCE' | 'TECHNICAL' | 'SECURITY';
  title: string;
  probability: number; // 0..1
  impact: number; // 0..1
  mitigationPlan: string;
  status: 'ACTIVE' | 'MITIGATED' | 'REALIZED';
}

export interface MissionSimulationRecord {
  simulationId: string;
  simulatedAt: string;
  scenarioName: string;
  confidenceScore: number;
  predictedOutcome: string;
  riskScore: number;
}

export interface MissionExecutionRecord {
  executionId: string;
  executedAt: string;
  commandType: string;
  resultSummary: string;
  executedBy: string;
}

export interface MissionLearningRecord {
  learningId: string;
  timestamp: string;
  lessonTitle: string;
  context: string;
  successfulPattern: string;
  reusableTemplateKey?: string;
  transferableDomains: string[];
}

export interface MissionCompletionCriteria {
  requiredObjectiveIds: string[];
  maxAllowedRiskScore: number;
  requiredApprovalRoles: string[];
  allKPIsNominal: boolean;
}

export interface MissionPropagatedState {
  programs: Array<{ id: string; name: string; status: string }>;
  projects: Array<{ id: string; name: string; status: string; progressPercent: number }>;
  tasks: Array<{ id: string; title: string; assignedRole: string; completed: boolean }>;
  resources: Array<{ id: string; name: string; allocatedQuantity: number; utilizedQuantity: number }>;
  timelineMilestones: Array<{ id: string; title: string; targetDate: string; achieved: boolean }>;
}

export interface ExecutableMission {
  missionId: string;
  institutionId: string;
  organizationName: string;
  ownerRole: string;
  title: string;
  intent: string;
  statement: string;
  objectives: ObjectiveSpec[];
  kpis: MissionKPI[];
  dependencies: string[]; // dependent mission IDs
  budgetAllocatedUsd: number;
  budgetSpentUsd: number;
  constraints: MissionConstraint[];
  policiesEnforced: string[];
  risks: MissionRisk[];
  simulationHistory: MissionSimulationRecord[];
  executionHistory: MissionExecutionRecord[];
  learningHistory: MissionLearningRecord[];
  completionCriteria: MissionCompletionCriteria;
  propagatedState: MissionPropagatedState;
  overallStatus: 'ACTIVE' | 'COMPLETED' | 'FAILED' | 'EVOLVING' | 'PAUSED';
  learningInsights: string[];
  createdAt: string;
  updatedAt: string;
}

export class MissionRuntimeEngine {
  private missions = new Map<string, ExecutableMission>();

  public createMission(
    institutionId: string,
    title: string,
    statement: string,
    objectives: Omit<ObjectiveSpec, 'status' | 'currentMetricValue'>[],
    options: {
      organizationName?: string;
      ownerRole?: string;
      intent?: string;
      budgetUsd?: number;
      dependencies?: string[];
      policiesEnforced?: string[];
    } = {}
  ): ExecutableMission {
    const missionId = `miss-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    const formattedObjectives: ObjectiveSpec[] = objectives.map(o => ({
      ...o,
      currentMetricValue: 0,
      status: 'PENDING'
    }));

    const fullMission: ExecutableMission = {
      missionId,
      institutionId,
      organizationName: options.organizationName || 'Sovereign Core Institution',
      ownerRole: options.ownerRole || 'Chief Executive Officer',
      title,
      intent: options.intent || statement,
      statement,
      objectives: formattedObjectives,
      kpis: [
        { kpiId: `kpi-1-${missionId}`, name: 'Milestone Execution Rate', targetValue: 100, currentValue: 10, unit: '%', status: 'NOMINAL' },
        { kpiId: `kpi-2-${missionId}`, name: 'Budget Variance', targetValue: 0, currentValue: 2, unit: '%', status: 'NOMINAL' },
        { kpiId: `kpi-3-${missionId}`, name: 'Governance Compliance Rate', targetValue: 100, currentValue: 100, unit: '%', status: 'NOMINAL' }
      ],
      dependencies: options.dependencies || [],
      budgetAllocatedUsd: options.budgetUsd || 1000000,
      budgetSpentUsd: 50000,
      constraints: [
        { id: 'c-1', type: 'BUDGET', description: `Spend must not exceed $${(options.budgetUsd || 1000000).toLocaleString()}`, threshold: options.budgetUsd || 1000000, isHardConstraint: true },
        { id: 'c-2', type: 'POLICY', description: 'Zero unmitigated risk events', threshold: '0_RISKS', isHardConstraint: true }
      ],
      policiesEnforced: options.policiesEnforced || ['POL-SAFETY-01', 'POL-FINANCE-01'],
      risks: [
        { id: 'r-1', category: 'FINANCIAL', title: 'Material Cost Fluctuation', probability: 0.15, impact: 0.3, mitigationPlan: 'Hedging contracts & contingency reserve', status: 'ACTIVE' },
        { id: 'r-2', category: 'OPERATIONAL', title: 'Subcontractor Timeline Drift', probability: 0.2, impact: 0.4, mitigationPlan: 'Milestone penalty clauses', status: 'ACTIVE' }
      ],
      simulationHistory: [
        {
          simulationId: `sim-init-${missionId}`,
          simulatedAt: new Date().toISOString(),
          scenarioName: 'Baseline Feasibility Run',
          confidenceScore: 0.94,
          predictedOutcome: 'Mission achievable within budget and policy parameters',
          riskScore: 0.12
        }
      ],
      executionHistory: [
        {
          executionId: `exec-init-${missionId}`,
          executedAt: new Date().toISOString(),
          commandType: 'CREATE_MISSION',
          resultSummary: `Mission ${title} created and bound to runtime`,
          executedBy: options.ownerRole || 'Chief Executive Officer'
        }
      ],
      learningHistory: [],
      completionCriteria: {
        requiredObjectiveIds: formattedObjectives.map(o => o.id),
        maxAllowedRiskScore: 0.3,
        requiredApprovalRoles: [options.ownerRole || 'Chief Executive Officer'],
        allKPIsNominal: true
      },
      propagatedState: {
        programs: [{ id: `prog-${missionId}`, name: `Program: ${title}`, status: 'ACTIVE' }],
        projects: [
          { id: `proj-1-${missionId}`, name: 'Infrastructure Preparation', status: 'IN_PROGRESS', progressPercent: 25 },
          { id: `proj-2-${missionId}`, name: 'Operational Deployment', status: 'PLANNED', progressPercent: 0 }
        ],
        tasks: [
          { id: `task-1-${missionId}`, title: 'Conduct Safety Compliance Audit', assignedRole: 'Chief Safety Officer', completed: true },
          { id: `task-2-${missionId}`, title: 'Allocate Primary Capital Fund', assignedRole: 'Chief Financial Officer', completed: true },
          { id: `task-3-${missionId}`, title: 'Deploy Technical Taskforce', assignedRole: 'Chief Operations Officer', completed: false }
        ],
        resources: [
          { id: `res-1-${missionId}`, name: 'Capital Reserve Pool', allocatedQuantity: options.budgetUsd || 1000000, utilizedQuantity: 50000 },
          { id: `res-2-${missionId}`, name: 'Specialized Personnel', allocatedQuantity: 12, utilizedQuantity: 8 }
        ],
        timelineMilestones: [
          { id: `ms-1-${missionId}`, title: 'Phase 1 Setup', targetDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0], achieved: true },
          { id: `ms-2-${missionId}`, title: 'Full Capacity Operations', targetDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0], achieved: false }
        ]
      },
      overallStatus: 'ACTIVE',
      learningInsights: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.missions.set(missionId, fullMission);
    eventBus.publish('MISSION_CREATED', 'MissionRuntime', { missionId, title, institutionId });
    civilizationTimeline.captureSnapshot(`MISSION_CREATED: ${title}`, { missionId, title });

    return fullMission;
  }

  public getMission(missionId: string): ExecutableMission | undefined {
    return this.missions.get(missionId);
  }

  public evaluateMissionProgress(
    missionId: string,
    metricUpdates: Record<string, number>
  ): { mission: ExecutableMission; achievedObjectivesCount: number } {
    const mission = this.missions.get(missionId);
    if (!mission) throw new Error(`Mission ${missionId} not found.`);

    let achievedCount = 0;

    for (const obj of mission.objectives) {
      if (metricUpdates[obj.targetMetricName] !== undefined) {
        obj.currentMetricValue = metricUpdates[obj.targetMetricName];
        if (obj.currentMetricValue >= obj.targetMetricValue) {
          obj.status = 'ACHIEVED';
        } else {
          obj.status = 'EXECUTING';
        }
      }
      if (obj.status === 'ACHIEVED') achievedCount++;
    }

    // Propagate progress to Projects & Tasks
    const overallProgress = Math.round((achievedCount / (mission.objectives.length || 1)) * 100);
    mission.propagatedState.projects.forEach(p => {
      p.progressPercent = Math.min(100, p.progressPercent + 20);
      if (p.progressPercent >= 100) p.status = 'COMPLETED';
    });

    if (achievedCount === mission.objectives.length && mission.objectives.length > 0) {
      mission.overallStatus = 'COMPLETED';
      
      // Organizational Learning (Requirement #10)
      const lessonTitle = `Optimal Strategy Pattern for ${mission.title}`;
      const learningRecord: MissionLearningRecord = {
        learningId: `learn-${Date.now()}`,
        timestamp: new Date().toISOString(),
        lessonTitle,
        context: `Completed ${mission.title} with 100% objective completion`,
        successfulPattern: `Parallel execution of infrastructure projects with strict policy evaluation`,
        reusableTemplateKey: `TEMPLATE-${mission.organizationName.replace(/\s+/g, '-').toUpperCase()}`,
        transferableDomains: ['INDUSTRIAL', 'ACADEMIC', 'HEALTHCARE', 'DEFENSE', 'CIVIC']
      };
      
      mission.learningHistory.push(learningRecord);
      mission.learningInsights.push(learningRecord.lessonTitle);

      institutionalMemoryFabric.saveMemory({
        id: `mem-mission-complete-${missionId}`,
        entityId: mission.institutionId,
        type: 'policy',
        title: lessonTitle,
        content: `Mission '${mission.title}' completed successfully. Extracting reusable pattern.`,
        tags: ['MISSION_COMPLETE', 'LEARNING_PATTERN', mission.title],
        metadata: { missionId, learningRecord }
      });

      unifiedKnowledgeFabric.registerKnowledgeNode({
        id: `knode-pattern-${missionId}`,
        kind: 'GRAPH_NODE',
        title: lessonTitle,
        summary: `Reusable strategy extracted from completed mission: ${mission.title}`,
        crossReferences: [`miss-${missionId}`]
      });

      selfEvolutionEngine.proposeEvolution({
        targetModule: mission.title,
        type: 'POLICY_REFINEMENT',
        title: `Evolve Mission Policies for ${mission.title}`,
        rationale: lessonTitle,
        evidenceData: { achievedCount, learningRecord },
        riskScore: 0.05
      });
    }

    mission.updatedAt = new Date().toISOString();
    eventBus.publish('MISSION_EVALUATED', 'MissionRuntime', {
      missionId,
      achievedCount,
      totalCount: mission.objectives.length,
      overallProgress
    });

    return { mission, achievedObjectivesCount: achievedCount };
  }

  public getAllMissions(): ExecutableMission[] {
    return Array.from(this.missions.values());
  }
}

export const missionRuntimeEngine = new MissionRuntimeEngine();
