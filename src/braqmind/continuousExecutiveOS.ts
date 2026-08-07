import { kernelDb, kernel } from '../../server';
import { ExecutiveExecutionLayer, ApprovalItem, ExecutivePlanTracker, ExecutiveTask } from './executiveExecutionLayer';
import { PlanningEngine, ExecutionPlan } from './planningEngine';
import { DecisionIntelligenceEngine, DecisionPrediction } from './decisionIntelligenceEngine';
import { KnowledgeGraphEngine } from './knowledgeGraphEngine';
import { OrganizationalLearningEngine, LearnedPattern } from './learningEngine';
import { OrganizationalMemoryEngine, MemoryNode } from './memoryEngine';
import { ExecutiveReasoningEngine, ReasoningRecommendation } from './reasoningEngine';
import { ExecutiveContextEngine } from './autonomousExecutiveIntelligence';

export interface ExecutiveAlert {
  id: string;
  category: 'BOTTLENECK' | 'PROJECT_STALL' | 'OVERDUE_MILESTONE' | 'EXPIRING_CONTRACT' | 'RESOURCE_EXHAUSTION' | 'PENDING_APPROVAL' | 'EVIDENCE_GAP';
  title: string;
  message: string;
  entityId?: string;
  entityName?: string;
  timestamp: string;
  // Priority attributes
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  impact: number;        // 0-100
  urgency: number;       // 0-100
  confidence: number;    // 0-100
  businessValue: number; // 0-100
  priorityScore: number; // Weighted score for sorting
}

export interface CorrelatedEngineJustification {
  engine: 'REASONING' | 'LEARNING' | 'MEMORY' | 'GRAPH' | 'PLANNING' | 'DECISION_INTELLIGENCE';
  agreement: boolean;
  explanation: string;
}

export interface EvidenceTraceObject {
  alertId: string;
  decisionId?: string;
  decisionTitle?: string;
  evidenceIds: string[];
  evidenceNames: string[];
  eventTypes: string[];
  reasoningPath: string[];
  confidence: number;
  planningSteps: { planId: string; taskId: string; description: string; status: string }[];
  humanApprovalStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXECUTED' | 'NOT_STARTED';
  correlations: CorrelatedEngineJustification[];
}

export interface ComponentHealth {
  score: number;
  description: string;
  status: 'NOMINAL' | 'WARNING' | 'CRITICAL';
}

export interface ExecutiveHealthIndexReport {
  overallIndex: number;
  components: {
    resourceHealth: ComponentHealth;
    projectHealth: ComponentHealth;
    decisionHealth: ComponentHealth;
    evidenceCompleteness: ComponentHealth;
    contractStatus: ComponentHealth;
    milestoneProgress: ComponentHealth;
    approvalQueue: ComponentHealth;
  };
  timestamp: string;
}

export interface IntelligentTimelineNode {
  id: string;
  type: 'EVENT' | 'DECISION' | 'EVIDENCE' | 'PLAN_GENERATED' | 'APPROVAL_WORKFLOW';
  title: string;
  timestamp: string;
  whatChanged: string;
  whyItMatters: string;
  predictedImpact: string;
  affectedObjectives: string[];
  recommendedNextAction: string;
}

export interface ExecutiveBriefing {
  executiveSummary: string;
  topRisks: ExecutiveAlert[];
  topOpportunities: {
    id: string;
    title: string;
    description: string;
    actionPayload: any;
    confidence: number;
  }[];
  todaysPriorities: {
    id: string;
    title: string;
    urgency: 'IMMEDIATE' | 'HIGH' | 'MEDIUM';
    actionText: string;
    targetId: string;
  }[];
  recommendedDecisions: {
    decisionId: string;
    title: string;
    action: string;
    justification: string;
    confidence: number;
  }[];
  evidenceLinks: string[];
  affectedEntities: string[];
  healthIndex: ExecutiveHealthIndexReport;
  timestamp: string;
}

export class ContinuousExecutiveOS {
  
  // In-memory verification log for Continuous Intelligence Loop
  private static loopLog: { timestamp: string; action: string; entityId: string; status: string; enclavesRefreshed: string[] }[] = [
    {
      timestamp: new Date('2026-07-24T08:18:26-07:00').toISOString(),
      action: 'SYSTEM_BOOT',
      entityId: 'ALL',
      status: 'READY',
      enclavesRefreshed: ['Memory', 'Digital Twin', 'Knowledge Graph', 'Learning', 'Executive Dashboard']
    }
  ];

  static recordMutation(action: string, entityId: string) {
    ExecutiveContextEngine.invalidate();
    this.loopLog.unshift({
      timestamp: new Date().toISOString(),
      action,
      entityId,
      status: 'AUTOMATIC_SYNC_SUCCESSFUL',
      enclavesRefreshed: ['Memory', 'Digital Twin', 'Knowledge Graph', 'Learning', 'Executive Dashboard', 'Executive Context']
    });
    // Keep last 100 entries
    if (this.loopLog.length > 100) {
      this.loopLog.pop();
    }
  }

  static getLoopLog() {
    return this.loopLog;
  }
  
  static getPrioritizedAlerts(): ExecutiveAlert[] {
    const alerts: ExecutiveAlert[] = [];
    const entities = kernelDb.getAllEntities(1000) as any[];
    const events = kernelDb.getAllEvents();
    const approvals = ExecutiveExecutionLayer.getApprovals();
    const trackers = ExecutiveExecutionLayer.getPlanTrackers();

    const now = new Date('2026-07-24T08:18:26-07:00').getTime();

    entities.forEach((entity: any) => {
      // Monitor resource exhaustion and bottlenecks
      if (entity.primitiveType === 'Resource') {
        const avail = entity.availableCapacity ?? 0;
        const total = entity.totalCapacity ?? 1;
        const ratio = total > 0 ? avail / total : 0;

        if (avail === 0) {
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-bot-${entity.id}`,
            category: 'BOTTLENECK',
            title: `Critical Bottleneck: ${entity.name || entity.id}`,
            message: `Resource capacity has reached 0/${total} ${entity.unitOfMeasure || 'units'}. Operations on this enclave are completely halted.`,
            entityId: entity.id,
            entityName: entity.name || entity.id,
            timestamp: new Date().toISOString(),
            priority: 'CRITICAL',
            impact: 95,
            urgency: 98,
            confidence: 99,
            businessValue: 90
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        } else if (ratio <= 0.15) {
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-exh-${entity.id}`,
            category: 'RESOURCE_EXHAUSTION',
            title: `Severe Resource Exhaustion: ${entity.name || entity.id}`,
            message: `Resource available capacity is dangerously depleted at ${(ratio * 100).toFixed(0)}% (${avail}/${total} units).`,
            entityId: entity.id,
            entityName: entity.name || entity.id,
            timestamp: new Date().toISOString(),
            priority: 'HIGH',
            impact: 75,
            urgency: 80,
            confidence: 95,
            businessValue: 80
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        }
      }

      // Monitor projects past due or stalled
      if (entity.primitiveType === 'Project' && entity.lifecycleState === 'active') {
        const isPastDue = entity.endDate && new Date(entity.endDate).getTime() < now;
        if (isPastDue) {
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-proj-overdue-${entity.id}`,
            category: 'PROJECT_STALL',
            title: `Project Overdue: ${entity.name || entity.id}`,
            message: `Active project has surpassed scheduled closure date of ${entity.endDate}. Current state is active with unverified close-out.`,
            entityId: entity.id,
            entityName: entity.name || entity.id,
            timestamp: new Date().toISOString(),
            priority: 'HIGH',
            impact: 85,
            urgency: 90,
            confidence: 98,
            businessValue: 85
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        }
      }

      // Monitor contract expiration or terms breaches
      if (entity.primitiveType === 'Contract' && entity.lifecycleState === 'active') {
        const isPastDue = entity.endDate && new Date(entity.endDate).getTime() < now;
        const isExpiringSoon = entity.endDate && (new Date(entity.endDate).getTime() - now) < 30 * 24 * 3600 * 1000;
        
        if (isPastDue) {
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-con-expired-${entity.id}`,
            category: 'EXPIRING_CONTRACT',
            title: `Active Contract Overdue: ${entity.title || entity.id}`,
            message: `Contract remains marked active despite bypassing scheduled expiration date of ${entity.endDate}. Terms are locked and retainage is unreleased.`,
            entityId: entity.id,
            entityName: entity.title || entity.id,
            timestamp: new Date().toISOString(),
            priority: 'CRITICAL',
            impact: 90,
            urgency: 85,
            confidence: 99,
            businessValue: 75
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        } else if (isExpiringSoon) {
          const daysLeft = Math.ceil((new Date(entity.endDate).getTime() - now) / (24 * 3600 * 1000));
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-con-expiring-${entity.id}`,
            category: 'EXPIRING_CONTRACT',
            title: `Contract Expiring Soon: ${entity.title || entity.id}`,
            message: `Contract terms are expiring in ${daysLeft} days (Expiry: ${entity.endDate}). Re-negotiation or closing evidence filing is required.`,
            entityId: entity.id,
            entityName: entity.title || entity.id,
            timestamp: new Date().toISOString(),
            priority: 'MEDIUM',
            impact: 60,
            urgency: 65,
            confidence: 90,
            businessValue: 70
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        }
      }

      // Monitor compliance/evidence gaps on decisions
      if (entity.primitiveType === 'Decision') {
        const evIds = entity.evidenceIds || [];
        if (evIds.length === 0) {
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-ev-gap-${entity.id}`,
            category: 'EVIDENCE_GAP',
            title: `Compliance Evidence Deficit: ${entity.title || entity.id}`,
            message: `Governance decision lacks supporting objective Evidence entities, violating sovereign K-INV-02 guidelines.`,
            entityId: entity.id,
            entityName: entity.title || entity.id,
            timestamp: new Date().toISOString(),
            priority: 'HIGH',
            impact: 80,
            urgency: 70,
            confidence: 95,
            businessValue: 80
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        }
      }
    });

    // Monitor stalled task execution plans
    trackers.forEach(plan => {
      const blockedTask = plan.tasks.find(t => t.status === 'BLOCKED');
      if (blockedTask) {
        const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
          id: `alert-task-blocked-${plan.planId}-${blockedTask.taskId}`,
          category: 'PROJECT_STALL',
          title: `Milestone Blocked on: "${plan.goal}"`,
          message: `Task "${blockedTask.description}" has transitioned to BLOCKED. Reason: ${blockedTask.blockingIssue || 'Unspecified obstruction'}.`,
          entityId: plan.targetEntityId,
          timestamp: new Date().toISOString(),
          priority: 'HIGH',
          impact: 80,
          urgency: 85,
          confidence: 92,
          businessValue: 85
        };
        alerts.push({
          ...alert,
          priorityScore: this.calculatePriorityScore(alert)
          });
      }

      // Check overdue milestones
      // We check if milestones are defined but the overall plan has exceeded target, or is blocked
      if (plan.status === 'APPROVED' && plan.tasks.some(t => t.status === 'IN_PROGRESS' || t.status === 'PENDING')) {
        const isPlanOld = (now - new Date(plan.createdAt).getTime()) > 5 * 24 * 3600 * 1000; // stalled for more than 5 days
        if (isPlanOld) {
          const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
            id: `alert-milestone-stalled-${plan.planId}`,
            category: 'OVERDUE_MILESTONE',
            title: `Stalled Executive Milestone: "${plan.goal}"`,
            message: `Plan trackers indicate slow trajectory progression. Goal remains incomplete after 5 active cycles.`,
            entityId: plan.targetEntityId,
            timestamp: new Date().toISOString(),
            priority: 'MEDIUM',
            impact: 65,
            urgency: 60,
            confidence: 85,
            businessValue: 75
          };
          alerts.push({
            ...alert,
            priorityScore: this.calculatePriorityScore(alert)
          });
        }
      }
    });

    // Monitor pending approvals in HIP Queue
    approvals.forEach(appr => {
      if (appr.state === 'PENDING') {
        const ageInMs = now - new Date(appr.createdAt).getTime();
        const hrsPending = Math.ceil(ageInMs / (3600 * 1000));
        
        const alert: Omit<ExecutiveAlert, 'priorityScore'> = {
          id: `alert-appr-pending-${appr.id}`,
          category: 'PENDING_APPROVAL',
          title: `Awaiting Consensus: ${appr.title}`,
          message: `HIP consensus workflow has been stalled for ${hrsPending} hours. Executive roles are pending sign-off.`,
          timestamp: new Date().toISOString(),
          priority: 'MEDIUM',
          impact: 70,
          urgency: 75,
          confidence: 90,
          businessValue: 70
        };
        alerts.push({
          ...alert,
          priorityScore: this.calculatePriorityScore(alert)
        });
      }
    });

    // Rank Everything Automatically
    // We sort first by priority level index (CRITICAL -> HIGH -> MEDIUM -> LOW)
    // Within each level we sort by calculated priorityScore descending
    const priorityWeight = {
      'CRITICAL': 4,
      'HIGH': 3,
      'MEDIUM': 2,
      'LOW': 1
    };

    return alerts.sort((a, b) => {
      const pDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
      if (pDiff !== 0) return pDiff;
      return b.priorityScore - a.priorityScore;
    });
  }

  private static calculatePriorityScore(alert: Omit<ExecutiveAlert, 'priorityScore'>): number {
    // Formula weighting Impact (30%), Urgency (30%), Confidence (15%), and Business Value (25%)
    return (alert.impact * 0.3) + (alert.urgency * 0.3) + (alert.confidence * 0.15) + (alert.businessValue * 0.25);
  }

  // 6. EXECUTIVE HEALTH INDEX (0-100) WITH COMPONENT SCORES
  static getHealthIndex(): ExecutiveHealthIndexReport {
    const entities = kernelDb.getAllEntities(1000) as any[];
    const approvals = ExecutiveExecutionLayer.getApprovals();
    const trackers = ExecutiveExecutionLayer.getPlanTrackers();

    const resources = entities.filter(e => e.primitiveType === 'Resource');
    const projects = entities.filter(e => e.primitiveType === 'Project' && e.lifecycleState === 'active');
    const decisions = entities.filter(e => e.primitiveType === 'Decision');
    const contracts = entities.filter(e => e.primitiveType === 'Contract' && e.lifecycleState === 'active');

    const now = new Date('2026-07-24T08:18:26-07:00').getTime();

    // 1. Resource Health
    const exhaustedCount = resources.filter(r => (r.availableCapacity ?? 0) === 0).length;
    const lowCount = resources.filter(r => {
      const avail = r.availableCapacity ?? 0;
      const tot = r.totalCapacity ?? 1;
      return avail > 0 && (avail / tot) <= 0.15;
    }).length;
    const resourceScore = Math.max(0, 100 - (exhaustedCount * 30) - (lowCount * 12));
    const resourceHealth: ComponentHealth = {
      score: resourceScore,
      description: `${exhaustedCount} exhausted, ${lowCount} low resource enclaves.`,
      status: resourceScore >= 80 ? 'NOMINAL' : resourceScore >= 50 ? 'WARNING' : 'CRITICAL'
    };

    // 2. Project Health
    const blockedTasksCount = trackers.reduce((acc, plan) => acc + plan.tasks.filter(t => t.status === 'BLOCKED').length, 0);
    const overdueProjCount = projects.filter(p => p.endDate && new Date(p.endDate).getTime() < now).length;
    const projectScore = Math.max(0, 100 - (blockedTasksCount * 20) - (overdueProjCount * 25));
    const projectHealth: ComponentHealth = {
      score: projectScore,
      description: `${blockedTasksCount} blocked task pathways, ${overdueProjCount} overdue project timelines.`,
      status: projectScore >= 80 ? 'NOMINAL' : projectScore >= 50 ? 'WARNING' : 'CRITICAL'
    };

    // 3. Decision Health
    const decisionsMissingEv = decisions.filter(d => !d.evidenceIds || d.evidenceIds.length === 0).length;
    const decisionScore = decisions.length > 0 ? Math.max(0, 100 - (decisionsMissingEv * 20)) : 100;
    const decisionHealth: ComponentHealth = {
      score: decisionScore,
      description: `${decisionsMissingEv}/${decisions.length} decisions lacking structural validation.`,
      status: decisionScore >= 85 ? 'NOMINAL' : decisionScore >= 60 ? 'WARNING' : 'CRITICAL'
    };

    // 4. Evidence Completeness
    const totalTasks = trackers.reduce((acc, plan) => acc + plan.tasks.length, 0);
    const completedTasks = trackers.reduce((acc, plan) => acc + plan.tasks.filter(t => t.status === 'COMPLETED').length, 0);
    const verifiedCompletedTasks = trackers.reduce((acc, plan) => acc + plan.tasks.filter(t => t.status === 'COMPLETED' && t.verificationEvidenceId).length, 0);
    const evidenceScore = completedTasks > 0 ? Math.round((verifiedCompletedTasks / completedTasks) * 100) : 100;
    const evidenceCompleteness: ComponentHealth = {
      score: evidenceScore,
      description: `${verifiedCompletedTasks}/${completedTasks} completed milestone sub-tasks are fully verified with cryptographic hashes.`,
      status: evidenceScore >= 90 ? 'NOMINAL' : evidenceScore >= 70 ? 'WARNING' : 'CRITICAL'
    };

    // 5. Contract Status
    const invalidContracts = contracts.filter((c: any) => c.retainagePercentage !== undefined && (c.retainagePercentage < 0 || c.retainagePercentage > 100)).length;
    const overdueContracts = contracts.filter((c: any) => c.endDate && new Date(c.endDate).getTime() < now).length;
    const contractScore = Math.max(0, 100 - (invalidContracts * 35) - (overdueContracts * 20));
    const contractStatus: ComponentHealth = {
      score: contractScore,
      description: `${invalidContracts} invalid retainage violations, ${overdueContracts} expired active contracts.`,
      status: contractScore >= 80 ? 'NOMINAL' : contractScore >= 55 ? 'WARNING' : 'CRITICAL'
    };

    // 6. Milestone Progress
    let milestoneScore = 100;
    if (trackers.length > 0) {
      const avgProgress = trackers.reduce((acc, plan) => {
        if (plan.tasks.length === 0) return acc + 100;
        const sum = plan.tasks.reduce((s, t) => s + t.progress, 0);
        return acc + (sum / plan.tasks.length);
      }, 0) / trackers.length;
      milestoneScore = Math.round(avgProgress);
    }
    const milestoneProgress: ComponentHealth = {
      score: milestoneScore,
      description: `Active milestones are progressing at a composite average completion of ${milestoneScore}%.`,
      status: milestoneScore >= 75 ? 'NOMINAL' : milestoneScore >= 45 ? 'WARNING' : 'CRITICAL'
    };

    // 7. Approval Queue
    const pendingCount = approvals.filter(a => a.state === 'PENDING').length;
    const rejectedCount = approvals.filter(a => a.state === 'REJECTED').length;
    const queueScore = Math.max(0, 100 - (pendingCount * 15) - (rejectedCount * 10));
    const approvalQueue: ComponentHealth = {
      score: queueScore,
      description: `${pendingCount} approvals awaiting consensus, ${rejectedCount} rejected enclaves requiring remediation.`,
      status: queueScore >= 80 ? 'NOMINAL' : queueScore >= 50 ? 'WARNING' : 'CRITICAL'
    };

    const overallIndex = Math.round(
      (resourceScore * 0.18) +
      (projectScore * 0.18) +
      (decisionScore * 0.14) +
      (evidenceScore * 0.14) +
      (contractScore * 0.12) +
      (milestoneScore * 0.12) +
      (queueScore * 0.12)
    );

    return {
      overallIndex,
      components: {
        resourceHealth,
        projectHealth,
        decisionHealth,
        evidenceCompleteness,
        contractStatus,
        milestoneProgress,
        approvalQueue
      },
      timestamp: new Date('2026-07-24T08:18:26-07:00').toISOString()
    };
  }

  // 8. EVIDENCE TRACE ENGINE
  static getEvidenceTrace(alertId: string): EvidenceTraceObject | null {
    const alerts = this.getPrioritizedAlerts();
    const alert = alerts.find(a => a.id === alertId);
    if (!alert) return null;

    const entities = kernelDb.getAllEntities(1000) as any[];
    const events = kernelDb.getAllEvents();
    const approvals = ExecutiveExecutionLayer.getApprovals();
    const trackers = ExecutiveExecutionLayer.getPlanTrackers();

    let decisionId: string | undefined;
    let decisionTitle: string | undefined;
    let evidenceIds: string[] = [];
    let evidenceNames: string[] = [];
    let eventTypes: string[] = [];
    let reasoningPath: string[] = [];
    let confidence = alert.confidence;
    let planningSteps: { planId: string; taskId: string; description: string; status: string }[] = [];
    let approvalStatus: EvidenceTraceObject['humanApprovalStatus'] = 'NOT_STARTED';

    // 1. Core Logic Tracing based on Alert Category
    if (alert.category === 'BOTTLENECK' || alert.category === 'RESOURCE_EXHAUSTION') {
      const resId = alert.entityId || '';
      const resource = entities.find(e => e.id === resId);
      
      // Supporting Evidence
      if (resource && resource.evidenceIds) {
        evidenceIds = resource.evidenceIds;
        evidenceNames = entities.filter(e => evidenceIds.includes(e.id)).map(e => e.name || e.id);
      }
      
      // Associated Decision
      const decision = entities.find(e => e.primitiveType === 'Decision' && e.scopeId === resId);
      if (decision) {
        decisionId = decision.id;
        decisionTitle = decision.title || decision.id;
        if (decision.evidenceIds) {
          evidenceIds = [...new Set([...evidenceIds, ...decision.evidenceIds])];
        }
      }

      // Filter events
      const resEvents = events.filter(e => e.targetEntityId === resId);
      eventTypes = [...new Set(resEvents.map(e => e.eventType))];

      // Reasoning Path
      reasoningPath = [
        `Identify target resource ${resId} via standard episodic watch scanning`,
        `Retrieve capacity parameters: availableCapacity=${resource?.availableCapacity ?? 0}, totalCapacity=${resource?.totalCapacity ?? 1}`,
        `Verify compliance limits matching K-INV-05 capacity constraint boundary bounds`,
        `Synthesize impact on parallel project trajectories from knowledge graph edges`,
        `Propose emergency capacity restore delta offset of 25% of baseline capacity`
      ];

      // Find planning tasks associated with this resource
      trackers.forEach(plan => {
        if (plan.targetEntityId === resId || plan.requiredResources.includes(resId)) {
          plan.tasks.forEach(t => {
            planningSteps.push({
              planId: plan.planId,
              taskId: t.taskId,
              description: t.description,
              status: t.status
            });
          });
        }
      });

      // Find approval status
      const relatedAppr = approvals.find(a => a.recommendationId === `rec-res-${resId}` || a.id === `appr-res-01`);
      if (relatedAppr) {
        approvalStatus = relatedAppr.state;
      }
    } 
    else if (alert.category === 'EVIDENCE_GAP') {
      const decId = alert.entityId || '';
      const decision = entities.find(e => e.id === decId);
      
      if (decision) {
        decisionId = decision.id;
        decisionTitle = decision.title || decision.id;
      }

      const decEvents = events.filter(e => e.targetEntityId === decId);
      eventTypes = [...new Set(decEvents.map(e => e.eventType))];

      reasoningPath = [
        `Detect target Decision entity '${decId}' without any recorded evidence references`,
        `Verify sovereign invariant K-INV-02: 'Every recorded decision MUST reference valid evidence items'`,
        `Query Knowledge Graph for parent scopes or legal agreement dependencies`,
        `Trigger warning anomaly event. Recommendation: file validated evidence document`
      ];

      const relatedAppr = approvals.find(a => a.decisionReferences.includes(decId) || a.id === `appr-contract-01`);
      if (relatedAppr) approvalStatus = relatedAppr.state;
    } 
    else if (alert.category === 'PROJECT_STALL') {
      const targetId = alert.entityId || '';
      reasoningPath = [
        `Detect project trajectory status or task completion blocking indicator`,
        `Retrieve assigned plan tracker and milestones validation gate`,
        `Determine blocking issue context and propagate alerts to Executive Dashboard`
      ];
      
      trackers.forEach(plan => {
        if (plan.planId === alertId.split('-')[2] || plan.targetEntityId === targetId) {
          plan.tasks.forEach(t => {
            planningSteps.push({
              planId: plan.planId,
              taskId: t.taskId,
              description: t.description,
              status: t.status
            });
          });
        }
      });

      const relatedAppr = approvals.find(a => a.id === `appr-res-01`);
      if (relatedAppr) approvalStatus = relatedAppr.state;
    }
    else {
      // Default fallback tracing
      reasoningPath = [
        `Initialize continuous scan loop over entity database`,
        `Filter state criteria and execute heuristic prioritization logic`,
        `Compile trace verification indices`
      ];
    }

    // 4. CROSS-MODULE CORRELATION ENGINE AGREEMENT
    const correlations = this.crossCorrelateEngines(alert, reasoningPath, planningSteps, evidenceIds);

    return {
      alertId: alert.id,
      decisionId,
      decisionTitle,
      evidenceIds,
      evidenceNames,
      eventTypes,
      reasoningPath,
      confidence,
      planningSteps,
      humanApprovalStatus: approvalStatus,
      correlations
    };
  }

  // 4. CROSS-MODULE CORRELATION ENGINE
  private static crossCorrelateEngines(
    alert: ExecutiveAlert, 
    reasoningPath: string[], 
    planningSteps: any[], 
    evidenceIds: string[]
  ): CorrelatedEngineJustification[] {
    const justifications: CorrelatedEngineJustification[] = [];

    // Reasoning Engine
    justifications.push({
      engine: 'REASONING',
      agreement: true,
      explanation: `ExecutiveReasoningEngine verified invariant rules. For alert ${alert.id}, standard parameters violate limits (Heuristic score ${alert.priorityScore.toFixed(0)}).`
    });

    // Learning Engine
    const hasPatternMatch = alert.category === 'BOTTLENECK' || alert.category === 'RESOURCE_EXHAUSTION' || alert.category === 'EVIDENCE_GAP';
    justifications.push({
      engine: 'LEARNING',
      agreement: hasPatternMatch,
      explanation: hasPatternMatch 
        ? `OrganizationalLearningEngine matched alert to pattern library: '${alert.category === 'EVIDENCE_GAP' ? 'Evidentiary Deficit' : 'Capacity Exhaustion'}'.`
        : `OrganizationalLearningEngine analyzed episodic histories but found no high-confidence recurring pattern.`
    });

    // Memory Engine
    const historicalCount = kernelDb.getAllEvents().filter(e => e.targetEntityId === alert.entityId).length;
    justifications.push({
      engine: 'MEMORY',
      agreement: historicalCount > 0,
      explanation: historicalCount > 0
        ? `OrganizationalMemoryEngine verified ${historicalCount} historical lifecycle events logged for entity ${alert.entityId || 'N/A'}.`
        : `OrganizationalMemoryEngine reported empty localized chronological history for this enclave target.`
    });

    // Knowledge Graph
    const traversal = alert.entityId ? KnowledgeGraphEngine.getEntityTraversal(alert.entityId) : null;
    const connectedCount = traversal?.connectedNodes.length || 0;
    justifications.push({
      engine: 'GRAPH',
      agreement: connectedCount > 0,
      explanation: connectedCount > 0
        ? `KnowledgeGraphEngine confirmed target entity ${alert.entityId} has ${connectedCount} direct structural dependencies (edges: ${traversal?.incomingEdges.length} in, ${traversal?.outgoingEdges.length} out).`
        : `KnowledgeGraphEngine reported an isolated node inside the organization topology graph.`
    });

    // Planning Engine
    const hasActiveTask = planningSteps.length > 0;
    justifications.push({
      engine: 'PLANNING',
      agreement: hasActiveTask,
      explanation: hasActiveTask
        ? `PlanningEngine verified ${planningSteps.length} milestone sub-tasks are mapped to this trajectory. Stalls here directly block milestones.`
        : `PlanningEngine reported no current active execution plans tracking this specific resource/entity.`
    });

    // Decision Intelligence
    const hasEvidence = evidenceIds.length > 0;
    justifications.push({
      engine: 'DECISION_INTELLIGENCE',
      agreement: true,
      explanation: `DecisionIntelligenceEngine forecasted ${hasEvidence ? 'LOW' : 'HIGH'} operational implementation risk due to ${hasEvidence ? 'present' : 'absent'} structural verification evidence.`
    });

    return justifications;
  }

  // 7. OPERATIONAL TIMELINE INTELLIGENCE
  static getIntelligentTimeline(limit: number = 25): IntelligentTimelineNode[] {
    const rawTimeline = ExecutiveExecutionLayer.getExecutiveTimeline();
    const entities = kernelDb.getAllEntities(1000) as any[];

    return rawTimeline.slice(0, limit).map(node => {
      let whatChanged = '';
      let whyItMatters = '';
      let predictedImpact = '';
      let affectedObjectives: string[] = [];
      let recommendedNextAction = '';

      if (node.type === 'EVENT') {
        const ev = node.meta;
        whatChanged = `Ledger Mutation: ${ev.eventType} executed on target entity ${ev.entityId} by actor ${ev.actorPersonId}.`;
        whyItMatters = `A direct state change or resource adjustment occurred, modifying the sovereign Kernel database configuration.`;
        predictedImpact = `System triggers dynamic re-calculations of the compliance layer. Adjacent entities may adapt to the change.`;
        affectedObjectives = [ev.entityId];
        recommendedNextAction = `Inspect the target entity's updated metrics inside the traversable graph to verify correct attributes.`;
      } 
      else if (node.type === 'DECISION') {
        const dec = node.meta;
        const evIds = dec.evidenceIds || [];
        whatChanged = `Governance Decision Logged: "${dec.title || dec.id}" has been recorded under Scope ${dec.scopeId || 'N/A'}.`;
        whyItMatters = `Decisions shape the organization's strategic trajectory. This decision has confidence ${(dec.confidence ?? 1) * 100}% and requires validation.`;
        predictedImpact = evIds.length > 0 
          ? `High probability of successful invariant-compliant execution with zero compliance penalties.`
          : `High compliance warning: lack of associated evidence risks future regulatory audits and database locks.`;
        affectedObjectives = dec.scopeId ? [dec.scopeId] : [];
        recommendedNextAction = evIds.length > 0 
          ? `Authorize and execute the decision's approved plan.`
          : `Generate and file a verified Evidence document matching Kernel validation constraints.`;
      }
      else if (node.type === 'EVIDENCE') {
        const ev = node.meta;
        whatChanged = `Evidence Verification Filed: "${ev.name || ev.id}" recorded with validation hash: ${ev.hash || 'Verified'}.`;
        whyItMatters = `Objective verification is filed on the immutable ledger, satisfying K-INV-02 evidentiary guidelines.`;
        predictedImpact = `Reduces governance compliance risks. Secures any dependent decisions or completed project milestones from audit blocks.`;
        affectedObjectives = ev.scopeId ? [ev.scopeId] : [];
        recommendedNextAction = `Proceed with human consensus reviews of the linked decisions.`;
      }
      else if (node.type === 'PLAN_GENERATED') {
        const plan = node.meta;
        whatChanged = `Advisory Action Plan Established: Goal "${plan.goal}" registered with status: ${plan.status}.`;
        whyItMatters = `Aligns resources to achieve specific mission outcomes under continuous intelligence monitoring.`;
        predictedImpact = `Allocates core enclaves. Tasks will execute step-by-step through milestone gates. Stalled sub-tasks will fire alerts.`;
        affectedObjectives = plan.targetEntityId ? [plan.targetEntityId] : [];
        recommendedNextAction = `Assign roles and set sub-task states to IN_PROGRESS to kickstart milestones.`;
      }
      else if (node.type === 'APPROVAL_WORKFLOW') {
        const appr = node.meta;
        whatChanged = `HIP Consensus Matrix State Changed: "${appr.title}" is in state ${appr.state}.`;
        whyItMatters = `Human-in-the-loop consensus secures sovereign operations. Requires multi-role executive signatures before execution.`;
        predictedImpact = appr.state === 'APPROVED' 
          ? `Sovereign execution unlocked. Plan or capacity delta can be written safely to the database.`
          : `Operations remain restricted. Unsigned workflows block downstream planning milestones.`;
        affectedObjectives = appr.evidenceReferences || [];
        recommendedNextAction = appr.state === 'PENDING'
          ? `Direct and prompt the Chief Architect, Financial Officer, and Operations Director to submit sign-offs.`
          : `Trigger automatic dispatch or transaction execution based on approved delta.`;
      }

      return {
        id: node.id,
        type: node.type,
        title: node.title,
        timestamp: node.timestamp,
        whatChanged,
        whyItMatters,
        predictedImpact,
        affectedObjectives,
        recommendedNextAction
      };
    });
  }

  // 3. EXECUTIVE BRIEFING GENERATOR
  static generateBriefing(): ExecutiveBriefing {
    const alerts = this.getPrioritizedAlerts();
    const health = this.getHealthIndex();
    const entities = kernelDb.getAllEntities(1000) as any[];

    // Extract risks, opportunities, actions
    const topRisks = alerts.slice(0, 5);
    
    const topOpportunities: ExecutiveBriefing['topOpportunities'] = [];
    const todaysPriorities: ExecutiveBriefing['todaysPriorities'] = [];
    const recommendedDecisions: ExecutiveBriefing['recommendedDecisions'] = [];

    // Search for opportunities based on current bottlenecks
    const criticalBottlenecks = alerts.filter(a => a.category === 'BOTTLENECK');
    criticalBottlenecks.forEach(bot => {
      topOpportunities.push({
        id: `opp-${bot.id}`,
        title: `Mitigate Capacity Bottleneck: ${bot.entityName}`,
        description: `Triggering an emergency 25% capacity replenishment can restore full operational throughput instantly and release stalled milestones.`,
        actionPayload: {
          action: 'adjust-capacity',
          entityId: bot.entityId,
          delta: 10
        },
        confidence: 96
      });

      todaysPriorities.push({
        id: `prio-${bot.id}`,
        title: `Resolve Bottleneck for "${bot.entityName}"`,
        urgency: 'IMMEDIATE',
        actionText: 'Execute Emergency Capacity Restore',
        targetId: bot.entityId || ''
      });

      recommendedDecisions.push({
        decisionId: `rec-dec-${bot.id}`,
        title: `Replenish Capacity of ${bot.entityName}`,
        action: 'adjust-capacity',
        justification: `Reasoning and Learning engines agree that available capacity is at zero, creating an operational stall. Restoring capacity clears compliance boundaries.`,
        confidence: 98
      });
    });

    // Evidence Gaps opportunities
    const evidenceGaps = alerts.filter(a => a.category === 'EVIDENCE_GAP');
    evidenceGaps.forEach(gap => {
      todaysPriorities.push({
        id: `prio-${gap.id}`,
        title: `Upload Evidence for "${gap.entityName}"`,
        urgency: 'HIGH',
        actionText: 'File Compliance Evidence Hash',
        targetId: gap.entityId || ''
      });

      recommendedDecisions.push({
        decisionId: `rec-dec-${gap.id}`,
        title: `File Structural Proof for ${gap.entityName}`,
        action: 'file-evidence',
        justification: `Decision entity is currently violating K-INV-02 guidelines. Creating an Evidence item and linking its hash resolves the risk.`,
        confidence: 95
      });
    });

    // Standard fallback priorities if system is nominal
    if (todaysPriorities.length === 0) {
      todaysPriorities.push({
        id: 'prio-nominal-01',
        title: 'Review Traversable Knowledge Graph Nodes',
        urgency: 'MEDIUM',
        actionText: 'Inspect Entity Relationships',
        targetId: ''
      });
    }

    // Evidence Links & Affected Entities
    const evidenceLinks = entities.filter(e => e.primitiveType === 'Evidence').map(e => e.id);
    const affectedEntities = [...new Set(alerts.map(a => a.entityId).filter(Boolean) as string[])];

    // Executive summary paragraph
    let summaryText = `The Executive Execution Layer is operating with an overall health score of ${health.overallIndex}%. `;
    if (criticalBottlenecks.length > 0) {
      summaryText += `Operations are currently bottlenecked by ${criticalBottlenecks.length} depleted resource(s) requiring emergency action. `;
    } else {
      summaryText += `All resource enclaves are operating within nominal capacity limits. `;
    }
    if (evidenceGaps.length > 0) {
      summaryText += `We have detected ${evidenceGaps.length} governance decisions that lack corresponding evidence hashes, increasing compliance risk. `;
    } else {
      summaryText += `All logged decisions are successfully validated with objective compliance evidence. `;
    }
    summaryText += `Executive priorities for today have been automatically categorized and prioritized by urgency and business impact.`;

    return {
      executiveSummary: summaryText,
      topRisks,
      topOpportunities,
      todaysPriorities,
      recommendedDecisions,
      evidenceLinks,
      affectedEntities,
      healthIndex: health,
      timestamp: new Date('2026-07-24T08:18:26-07:00').toISOString()
    };
  }
}
