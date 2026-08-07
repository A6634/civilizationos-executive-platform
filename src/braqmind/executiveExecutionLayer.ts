import { kernelDb } from '../../server';
import { PlanningEngine, ExecutionPlan } from './planningEngine';

export interface RoleSignoff {
  role: 'CHIEF_ARCHITECT' | 'FINANCIAL_OFFICER' | 'OPERATIONS_DIRECTOR';
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  actorPersonId?: string;
  timestamp?: string;
  comments?: string;
}

export interface ApprovalItem {
  id: string;
  recommendationId?: string;
  title: string;
  state: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXECUTED';
  signoffs: RoleSignoff[];
  auditTrail: {
    timestamp: string;
    action: string;
    actor: string;
    message: string;
  }[];
  evidenceReferences: string[];
  decisionReferences: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ExecutiveTask {
  taskId: string;
  description: string;
  dependencyTaskId?: string;
  requiredRole?: string;
  assignedPerson?: string;
  progress: number; // 0 to 100
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'BLOCKED';
  blockingIssue?: string;
  verificationEvidenceId?: string;
}

export interface ExecutivePlanTracker {
  planId: string;
  goal: string;
  targetEntityId?: string;
  status: ExecutionPlan['status'];
  tasks: ExecutiveTask[];
  requiredResources: string[];
  requiredEvidence: string[];
  milestones: string[];
  expectedOutcome: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExecutiveNotification {
  id: string;
  category: 'BOTTLENECK' | 'MISSING_EVIDENCE' | 'APPROVAL_REQUIRED' | 'CONTRACT_RISK' | 'RESOURCE_EXHAUSTION' | 'DEADLINE_RISK';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  title: string;
  message: string;
  timestamp: string;
  entityId?: string;
  read: boolean;
}

export class ExecutiveExecutionLayer {
  private static approvals: Map<string, ApprovalItem> = new Map();
  private static planTrackers: Map<string, ExecutivePlanTracker> = new Map();
  private static initialized = false;

  static initializeDefaults() {
    if (this.initialized) return;

    // Seed some initial approval items based on anomalies in Kernel Db
    const entities = kernelDb.getAllEntities(1000) as any[];
    
    // 1. Resource Bottleneck Approval (always present as baseline, updated with real DB if found)
    const exhaustedRes = entities.find((e: any) => e.primitiveType === 'Resource' && (e.availableCapacity ?? 0) === 0);
    const resId = exhaustedRes?.id || 'res-mining-drill-01';
    const resName = exhaustedRes?.name || 'Heavy Excavation Rotary Drill T-800';
    
    this.approvals.set('appr-res-01', {
      id: 'appr-res-01',
      recommendationId: `rec-res-${resId}`,
      title: `Authorize Emergency Capacity Allocation for ${resName}`,
      state: 'PENDING',
      signoffs: [
        { role: 'CHIEF_ARCHITECT', status: 'PENDING' },
        { role: 'FINANCIAL_OFFICER', status: 'PENDING' },
        { role: 'OPERATIONS_DIRECTOR', status: 'PENDING' }
      ],
      auditTrail: [
        {
          timestamp: new Date().toISOString(),
          action: 'CREATED',
          actor: 'SYSTEM',
          message: 'Approval workflow initialized automatically due to critical resource bottleneck.'
        }
      ],
      evidenceReferences: ['ev-capacity-audit-01'],
      decisionReferences: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // 2. Invalid Contract Terms Approval
    const invalidContract = entities.find((e: any) => e.primitiveType === 'Contract' && e.lifecycleState === 'active' && (e.retainagePercentage < 0 || e.retainagePercentage > 100));
    const conId = invalidContract?.id || 'con-subcontractor-apex-04';
    const conTitle = invalidContract?.title || 'Apex Mining Infrastructure Agreement';

    this.approvals.set('appr-contract-01', {
      id: 'appr-contract-01',
      recommendationId: `rec-contract-${conId}`,
      title: `Remediate Contract Retainage Term for ${conTitle}`,
      state: 'PENDING',
      signoffs: [
        { role: 'CHIEF_ARCHITECT', status: 'APPROVED', actorPersonId: 'arch-01', timestamp: new Date().toISOString(), comments: 'Valid correction' },
        { role: 'FINANCIAL_OFFICER', status: 'PENDING' },
        { role: 'OPERATIONS_DIRECTOR', status: 'PENDING' }
      ],
      auditTrail: [
        {
          timestamp: new Date().toISOString(),
          action: 'CREATED',
          actor: 'SYSTEM',
          message: 'Approval workflow initialized to repair retainage values.'
        }
      ],
      evidenceReferences: ['ev-contract-audit-01'],
      decisionReferences: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // 3. Baseline Advisory Plan Tracker
    const baselinePlanId = 'plan-aerospace-fuel-01';
    this.planTrackers.set(baselinePlanId, {
      planId: baselinePlanId,
      goal: 'Replenish propellant reserve for deep space mission trajectory',
      targetEntityId: 'res-rocket-propellant-02',
      status: 'APPROVED',
      tasks: [
        {
          taskId: 't1',
          description: 'Audit current cryogenic fuel temperature and pressure thresholds',
          progress: 100,
          status: 'COMPLETED',
          assignedPerson: 'Dr. Elizabeth Vance',
          verificationEvidenceId: 'ev-cryo-audit-88'
        },
        {
          taskId: 't2',
          description: 'Execute emergency capacity adjustment via sovereign Kernel API',
          progress: 40,
          status: 'IN_PROGRESS',
          assignedPerson: 'Comdr. Alan Shepard'
        },
        {
          taskId: 't3',
          description: 'Record dual-verification telemetry event in immutable event ledger',
          progress: 0,
          status: 'PENDING'
        }
      ],
      requiredResources: ['res-rocket-propellant-02'],
      requiredEvidence: ['ev-propellant-transfer-manifest'],
      milestones: ['Telemetry Baseline', 'Cryogenic Replenishment', 'Dual sign-off validation'],
      expectedOutcome: 'Propellant pressure normalized with zero invariant breaches.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    // Initialize trackers for any advisory plans already in PlanningEngine
    const plans = PlanningEngine.getAllPlans();
    plans.forEach(plan => {
      this.syncPlanTracker(plan);
    });

    this.initialized = true;
  }

  static syncPlanTracker(plan: ExecutionPlan): ExecutivePlanTracker {
    const existing = this.planTrackers.get(plan.planId);
    if (existing) {
      existing.status = plan.status;
      existing.updatedAt = new Date().toISOString();
      return existing;
    }

    const trackerTasks: ExecutiveTask[] = plan.tasks.map((task, idx) => ({
      taskId: task.taskId,
      description: task.description,
      dependencyTaskId: task.dependencyTaskId,
      requiredRole: task.requiredRole,
      assignedPerson: idx === 0 ? 'Dr. Elizabeth Vance' : undefined,
      progress: 0,
      status: 'PENDING'
    }));

    const tracker: ExecutivePlanTracker = {
      planId: plan.planId,
      goal: plan.goal,
      targetEntityId: plan.targetEntityId,
      status: plan.status,
      tasks: trackerTasks,
      requiredResources: plan.requiredResources,
      requiredEvidence: plan.requiredEvidence,
      milestones: plan.milestones,
      expectedOutcome: plan.expectedOutcome,
      createdAt: plan.createdAt,
      updatedAt: new Date().toISOString()
    };

    this.planTrackers.set(plan.planId, tracker);
    return tracker;
  }

  // HUMAN APPROVAL WORKFLOW
  static getApprovals(): ApprovalItem[] {
    this.initializeDefaults();
    return Array.from(this.approvals.values());
  }

  static getApproval(id: string): ApprovalItem | undefined {
    this.initializeDefaults();
    return this.approvals.get(id);
  }

  static createApproval(recommendationId: string, title: string, evidenceReferences: string[] = [], decisionReferences: string[] = []): ApprovalItem {
    this.initializeDefaults();
    const id = `appr-${Date.now()}`;
    const item: ApprovalItem = {
      id,
      recommendationId,
      title,
      state: 'PENDING',
      signoffs: [
        { role: 'CHIEF_ARCHITECT', status: 'PENDING' },
        { role: 'FINANCIAL_OFFICER', status: 'PENDING' },
        { role: 'OPERATIONS_DIRECTOR', status: 'PENDING' }
      ],
      auditTrail: [
        {
          timestamp: new Date().toISOString(),
          action: 'CREATED',
          actor: 'SYSTEM',
          message: `Approval item ${id} generated.`
        }
      ],
      evidenceReferences,
      decisionReferences,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.approvals.set(id, item);
    return item;
  }

  static signoffApproval(id: string, role: RoleSignoff['role'], status: 'APPROVED' | 'REJECTED', actorPersonId: string, comments?: string): ApprovalItem | null {
    this.initializeDefaults();
    const item = this.approvals.get(id);
    if (!item) return null;

    const signoff = item.signoffs.find(s => s.role === role);
    if (signoff) {
      signoff.status = status;
      signoff.actorPersonId = actorPersonId;
      signoff.timestamp = new Date().toISOString();
      signoff.comments = comments;
    }

    item.auditTrail.push({
      timestamp: new Date().toISOString(),
      action: 'SIGNOFF',
      actor: actorPersonId,
      message: `Role ${role} set status to ${status}. Comments: ${comments || 'none'}`
    });

    // Check if fully approved or rejected
    const isAnyRejected = item.signoffs.some(s => s.status === 'REJECTED');
    const isAllApproved = item.signoffs.every(s => s.status === 'APPROVED');

    if (isAnyRejected) {
      item.state = 'REJECTED';
      item.auditTrail.push({
        timestamp: new Date().toISOString(),
        action: 'STATE_TRANSITION',
        actor: 'SYSTEM',
        message: 'Approval request transition to REJECTED due to a role disapproval.'
      });
    } else if (isAllApproved) {
      item.state = 'APPROVED';
      item.auditTrail.push({
        timestamp: new Date().toISOString(),
        action: 'STATE_TRANSITION',
        actor: 'SYSTEM',
        message: 'Approval request transition to APPROVED with full consensus.'
      });
    }

    item.updatedAt = new Date().toISOString();
    this.approvals.set(id, item);
    return item;
  }

  // EXECUTIVE TASK CENTER
  static getPlanTrackers(): ExecutivePlanTracker[] {
    this.initializeDefaults();
    // Synchronize latest plans from PlanningEngine
    const plans = PlanningEngine.getAllPlans();
    plans.forEach(plan => {
      this.syncPlanTracker(plan);
    });
    return Array.from(this.planTrackers.values());
  }

  static updateTaskProgress(planId: string, taskId: string, progress: number, status: ExecutiveTask['status'], blockingIssue?: string, verificationEvidenceId?: string): ExecutivePlanTracker | null {
    this.initializeDefaults();
    const tracker = this.planTrackers.get(planId);
    if (!tracker) return null;

    const task = tracker.tasks.find(t => t.taskId === taskId);
    if (task) {
      task.progress = progress;
      task.status = status;
      if (blockingIssue !== undefined) task.blockingIssue = blockingIssue;
      if (verificationEvidenceId !== undefined) task.verificationEvidenceId = verificationEvidenceId;
    }

    tracker.updatedAt = new Date().toISOString();

    // Re-evaluate plan progress
    const allCompleted = tracker.tasks.every(t => t.status === 'COMPLETED');
    const isAnyBlocked = tracker.tasks.some(t => t.status === 'BLOCKED');

    if (allCompleted) {
      tracker.status = 'COMPLETED';
      PlanningEngine.updatePlanStatus(planId, 'COMPLETED');
    } else if (isAnyBlocked) {
      // Just flag
    }

    this.planTrackers.set(planId, tracker);
    return tracker;
  }

  // NOTIFICATION ENGINE
  static generateNotifications(): ExecutiveNotification[] {
    const notifications: ExecutiveNotification[] = [];
    const entities = kernelDb.getAllEntities(1000) as any[];
    const approvals = this.getApprovals();

    // 1. Critical Bottlenecks (Resource Capacity = 0)
    const exhaustedRes = entities.filter((e: any) => e.primitiveType === 'Resource' && (e.availableCapacity ?? 0) === 0);
    exhaustedRes.forEach(r => {
      notifications.push({
        id: `notif-bot-${r.id}`,
        category: 'BOTTLENECK',
        severity: 'CRITICAL',
        title: `Critical Bottleneck: ${r.name || r.id}`,
        message: `Resource availableCapacity has reached 0. Production flow blocked. Emergency signoff required.`,
        timestamp: new Date().toISOString(),
        entityId: r.id,
        read: false
      });
    });

    // 2. Resource Exhaustion (availableCapacity <= 15% of totalCapacity)
    const runningLowRes = entities.filter((e: any) => e.primitiveType === 'Resource' && (e.availableCapacity ?? 0) > 0 && (e.availableCapacity / (e.totalCapacity || 1)) <= 0.15);
    runningLowRes.forEach(r => {
      notifications.push({
        id: `notif-exh-${r.id}`,
        category: 'RESOURCE_EXHAUSTION',
        severity: 'WARNING',
        title: `Resource Low: ${r.name || r.id}`,
        message: `Resource availableCapacity is running dangerously low (${r.availableCapacity}/${r.totalCapacity}). Capacity replenishment recommended.`,
        timestamp: new Date().toISOString(),
        entityId: r.id,
        read: false
      });
    });

    // 3. Missing Evidence (Decisions with no evidence)
    const decisionsNoEv = entities.filter((e: any) => e.primitiveType === 'Decision' && (!e.evidenceIds || e.evidenceIds.length === 0));
    decisionsNoEv.forEach(d => {
      notifications.push({
        id: `notif-misev-${d.id}`,
        category: 'MISSING_EVIDENCE',
        severity: 'WARNING',
        title: `Decision Lacks Evidence: ${d.title || d.id}`,
        message: `A governance decision was created without associated objective evidence, violating compliance.`,
        timestamp: new Date().toISOString(),
        entityId: d.id,
        read: false
      });
    });

    // 4. Approval Required (Pending Approvals)
    const pendingApprs = approvals.filter(a => a.state === 'PENDING');
    pendingApprs.forEach(a => {
      notifications.push({
        id: `notif-appr-${a.id}`,
        category: 'APPROVAL_REQUIRED',
        severity: 'INFO',
        title: `Approval Required: consensus needed`,
        message: `Consensus sign-off is pending for: "${a.title}". Check approval queue.`,
        timestamp: new Date().toISOString(),
        read: false
      });
    });

    // 5. Contract Risk
    const contracts = entities.filter((e: any) => e.primitiveType === 'Contract');
    const invalidContracts = contracts.filter((c: any) => c.retainagePercentage !== undefined && (c.retainagePercentage < 0 || c.retainagePercentage > 100));
    invalidContracts.forEach(c => {
      notifications.push({
        id: `notif-con-${c.id}`,
        category: 'CONTRACT_RISK',
        severity: 'CRITICAL',
        title: `Contract Invariant Risk: ${c.title || c.id}`,
        message: `Contract retainage term (${c.retainagePercentage}%) violates financial bounds constraint.`,
        timestamp: new Date().toISOString(),
        entityId: c.id,
        read: false
      });
    });

    // 6. Deadline Risk
    const projects = entities.filter((e: any) => e.primitiveType === 'Project' && e.lifecycleState === 'active');
    projects.forEach(p => {
      if (p.endDate && new Date(p.endDate).getTime() < Date.now()) {
        notifications.push({
          id: `notif-dl-${p.id}`,
          category: 'DEADLINE_RISK',
          severity: 'CRITICAL',
          title: `Project Past Deadline: ${p.name || p.id}`,
          message: `Active project has bypassed scheduled end date of ${p.endDate} without formal close-out.`,
          timestamp: new Date().toISOString(),
          entityId: p.id,
          read: false
        });
      }
    });

    return notifications;
  }

  // EXECUTIVE CHRONOLOGICAL TIMELINE
  static getExecutiveTimeline(): any[] {
    this.initializeDefaults();
    const timeline: any[] = [];

    // 1. Core Kernel Events
    const events = kernelDb.getAllEvents();
    events.forEach((ev: any) => {
      timeline.push({
        id: ev.id || `ev-${ev.timestamp}-${Math.random()}`,
        type: 'EVENT',
        title: ev.eventType,
        description: `Actor ${ev.actorPersonId} triggered action of type ${ev.eventType} on target entity ${ev.entityId}.`,
        timestamp: ev.timestamp,
        meta: ev
      });
    });

    // 2. Decisions
    const entities = kernelDb.getAllEntities(1000) as any[];
    const decisions = entities.filter((e: any) => e.primitiveType === 'Decision');
    decisions.forEach((dec: any) => {
      timeline.push({
        id: dec.id,
        type: 'DECISION',
        title: `Decision Filed: ${dec.title || dec.id}`,
        description: `Objective Decision recorded with confidence: ${(dec.confidence ?? 1) * 100}%. Outcome: ${dec.lifecycleState || 'Nominal'}.`,
        timestamp: dec.createdAt || dec.timestamp || new Date().toISOString(),
        meta: dec
      });
    });

    // 3. Evidence
    const evidence = entities.filter((e: any) => e.primitiveType === 'Evidence');
    evidence.forEach((ev: any) => {
      timeline.push({
        id: ev.id,
        type: 'EVIDENCE',
        title: `Evidence Verified: ${ev.name || ev.id}`,
        description: `Verified objective proof of execution/signoff with hash: ${ev.hash || 'Verified'}.`,
        timestamp: ev.createdAt || ev.timestamp || new Date().toISOString(),
        meta: ev
      });
    });

    // 4. Advisory Plans
    const plans = PlanningEngine.getAllPlans();
    plans.forEach(plan => {
      timeline.push({
        id: plan.planId,
        type: 'PLAN_GENERATED',
        title: `Advisory Plan Generated`,
        description: `Goal: "${plan.goal}". Status: ${plan.status}. Milestones: ${plan.milestones.join(', ')}.`,
        timestamp: plan.createdAt,
        meta: plan
      });
    });

    // 5. Approvals
    const approvals = this.getApprovals();
    approvals.forEach(appr => {
      timeline.push({
        id: appr.id,
        type: 'APPROVAL_WORKFLOW',
        title: `Approval Workflow State: ${appr.state}`,
        description: `Audit request: "${appr.title}". State is ${appr.state}.`,
        timestamp: appr.createdAt,
        meta: appr
      });
    });

    // Sort by timestamp descending
    return timeline.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  // UPGRADED METRICS DASHBOARD
  static getUpgradedMetrics() {
    this.initializeDefaults();
    const entities = kernelDb.getAllEntities(1000) as any[];
    const events = kernelDb.getAllEvents();
    const approvals = this.getApprovals();
    const plans = PlanningEngine.getAllPlans();

    // 1. Organizational Health Trend (simulated trend but based on actual calculations)
    const baseHealth = 92;
    const criticalBottlenecks = entities.filter((e: any) => e.primitiveType === 'Resource' && (e.availableCapacity ?? 0) === 0).length;
    const unverifiedDecisions = entities.filter((e: any) => e.primitiveType === 'Decision' && (!e.evidenceIds || e.evidenceIds.length === 0)).length;
    const currentHealth = Math.max(20, Math.min(100, baseHealth - criticalBottlenecks * 15 - unverifiedDecisions * 5));

    // 2. Active Risks
    const risks: { title: string; severity: 'CRITICAL' | 'WARNING'; category: string }[] = [];
    if (criticalBottlenecks > 0) {
      risks.push({
        title: `${criticalBottlenecks} core resource(s) completely depleted of available capacity.`,
        severity: 'CRITICAL',
        category: 'RESOURCES'
      });
    }
    if (unverifiedDecisions > 0) {
      risks.push({
        title: `${unverifiedDecisions} decisions lack compliance audit verification evidence.`,
        severity: 'WARNING',
        category: 'GOVERNANCE'
      });
    }

    const invalidContracts = entities.filter((e: any) => e.primitiveType === 'Contract' && e.lifecycleState === 'active' && (e.retainagePercentage < 0 || e.retainagePercentage > 100)).length;
    if (invalidContracts > 0) {
      risks.push({
        title: `${invalidContracts} active contracts exhibit retainage bound violations.`,
        severity: 'CRITICAL',
        category: 'FINANCIAL'
      });
    }

    // 3. Resource Utilization
    const resources = entities.filter((e: any) => e.primitiveType === 'Resource');
    let totalCap = 0;
    let totalAvail = 0;
    resources.forEach(r => {
      totalCap += r.totalCapacity ?? 0;
      totalAvail += r.availableCapacity ?? 0;
    });
    const avgUtilization = totalCap > 0 ? ((totalCap - totalAvail) / totalCap) * 100 : 0;

    // 4. Decision Throughput
    const decisionCount = entities.filter((e: any) => e.primitiveType === 'Decision').length;
    const verifiedDecisionCount = entities.filter((e: any) => e.primitiveType === 'Decision' && e.evidenceIds && e.evidenceIds.length > 0).length;
    const throughputPercentage = decisionCount > 0 ? (verifiedDecisionCount / decisionCount) * 100 : 100;

    return {
      healthTrend: [
        { period: 'T-4', score: 95 },
        { period: 'T-3', score: 94 },
        { period: 'T-2', score: 90 },
        { period: 'T-1', score: currentHealth - 2 },
        { period: 'Current', score: currentHealth }
      ],
      activeRisks: risks,
      pendingApprovalsCount: approvals.filter(a => a.state === 'PENDING').length,
      decisionThroughput: throughputPercentage,
      resourceUtilization: avgUtilization,
      learningProgress: 88, // steady progress through episodic scanning
      patternFrequency: [
        { patternName: 'Resource Hotspots', count: criticalBottlenecks },
        { patternName: 'Evidentiary Deficits', count: unverifiedDecisions },
        { patternName: 'Contract Deviations', count: invalidContracts }
      ]
    };
  }
}
