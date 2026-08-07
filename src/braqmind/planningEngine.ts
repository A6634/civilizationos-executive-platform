import { kernelDb } from '../../server';
import { ExecutiveReasoningEngine } from './reasoningEngine';

export interface ExecutionPlan {
  planId: string;
  goal: string;
  targetEntityId?: string;
  status: 'ADVISORY' | 'APPROVED' | 'EXECUTING' | 'COMPLETED' | 'REJECTED';
  tasks: {
    taskId: string;
    description: string;
    dependencyTaskId?: string;
    requiredRole?: string;
  }[];
  requiredResources: string[];
  requiredEvidence: string[];
  milestones: string[];
  expectedOutcome: string;
  createdAt: string;
}

export class PlanningEngine {
  private static plans: Map<string, ExecutionPlan> = new Map();

  static generatePlan(goal: string, targetEntityId?: string): ExecutionPlan {
    const planId = `plan-${Date.now()}`;
    const entities = kernelDb.getAllEntities(1000) as any[];
    const targetEntity = targetEntityId ? entities.find((e: any) => e.id === targetEntityId) : null;

    // Cross-query Reasoning Engine for existing recommendations on target entity
    const dashboard = ExecutiveReasoningEngine.getExecutiveDashboard();
    const matchingRec = targetEntityId ? dashboard.recommendations.find(r => r.entityId === targetEntityId) : null;

    let tasks: any[] = [];
    let requiredResources: string[] = [];
    let requiredEvidence: string[] = ['ev-baseline-audit-01'];
    let milestones: string[] = ['Phase 1: Validation', 'Phase 2: Execution', 'Phase 3: Verification'];
    let expectedOutcome = `Successful execution of goal: "${goal}" with full invariant preservation.`;

    if (matchingRec) {
      // Use Reasoning Engine output to construct plan tasks and requirements
      tasks = matchingRec.alternativeActions.map((actionText, index) => ({
        taskId: `t${index + 1}`,
        description: actionText,
        dependencyTaskId: index > 0 ? `t${index}` : undefined
      }));
      requiredResources = [matchingRec.entityId];
      if (matchingRec.supportingEvidence && matchingRec.supportingEvidence.length > 0) {
        requiredEvidence = matchingRec.supportingEvidence.map(ev => ev.id || ev);
      }
      expectedOutcome = `Remediate ${matchingRec.title}: ${matchingRec.risksIfIgnored}`;
    } else if (targetEntity) {
      if (targetEntity.primitiveType === 'Resource') {
        tasks = [
          { taskId: 't1', description: `Audit current capacity for resource ${targetEntity.name || targetEntity.id}` },
          { taskId: 't2', description: `Execute capacity adjustment via Kernel API`, dependencyTaskId: 't1' },
          { taskId: 't3', description: `Verify invariant bounds [0, totalCapacity]`, dependencyTaskId: 't2' }
        ];
        requiredResources = [targetEntity.id];
      } else if (targetEntity.primitiveType === 'Contract') {
        tasks = [
          { taskId: 't1', description: `Review contract terms and retainage limits for ${targetEntity.title || targetEntity.id}` },
          { taskId: 't2', description: `Mutate contract fields via Kernel mutation API`, dependencyTaskId: 't1' },
          { taskId: 't3', description: `Record verification event in event ledger`, dependencyTaskId: 't2' }
        ];
      } else {
        tasks = [
          { taskId: 't1', description: `Analyze entity state and dependencies` },
          { taskId: 't2', description: `Apply corrective mutation`, dependencyTaskId: 't1' }
        ];
      }
    } else {
      tasks = [
        { taskId: 't1', description: `Scan global organizational ledger for anomalies` },
        { taskId: 't2', description: `Execute prioritized mitigation actions`, dependencyTaskId: 't1' }
      ];
    }

    const plan: ExecutionPlan = {
      planId,
      goal,
      targetEntityId,
      status: 'ADVISORY',
      tasks,
      requiredResources,
      requiredEvidence,
      milestones,
      expectedOutcome,
      createdAt: new Date().toISOString()
    };

    this.plans.set(planId, plan);
    return plan;
  }

  static getPlan(planId: string): ExecutionPlan | undefined {
    return this.plans.get(planId);
  }

  static getAllPlans(): ExecutionPlan[] {
    return Array.from(this.plans.values());
  }

  static updatePlanStatus(planId: string, status: ExecutionPlan['status']): ExecutionPlan | null {
    const plan = this.plans.get(planId);
    if (!plan) return null;
    plan.status = status;
    this.plans.set(planId, plan);
    return plan;
  }
}
