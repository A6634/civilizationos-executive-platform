import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { KernelDatabase } from './src/kernel/db';
import {
  KernelEngine,
  TerminalEntityMutationError,
  MissingEvidenceForDecisionError,
  EvidenceNotFoundError,
  IncompleteSignoffForMilestoneError,
  InvalidProjectDateRangeError,
  BudgetLockedAfterTerminalError,
  InvalidContractPartiesError,
  InvalidRetainageError,
  ContractTermsLockedError,
  ObjectiveCannotBePreAchievedError,
  InvalidObjectiveScopeError,
  InvalidResourceCapacityError,
  DirectCapacityMutationNotAllowedError,
} from './src/kernel/kernelEngine';

import { seedBraqMindDemoData } from './src/braqmind/seedDemoData';
import { initializeCivilizationOSPlatform, platformContainer, moduleRuntimeEngine } from './src/platform';
import {
  kernelDirector,
  institutionCompiler,
  institutionStateMachine,
  platformVerificationEngine,
  civilizationOntology,
  civilizationScheduler
} from './src/civilizationKernel';

dotenv.config();

export const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Initialize file-backed Kernel Database and Kernel Engine instance once at startup
const dbPath = process.env.KERNEL_DB_PATH || './kernel_server.db';
export const kernelDb = new KernelDatabase(dbPath);
export const kernel = new KernelEngine(kernelDb);

// Boot CivilizationOS Platform Runtimes
initializeCivilizationOSPlatform().then(() => {
  console.log('[CivilizationOS] Unified Platform Runtimes initialized.');
}).catch(err => {
  console.error('[CivilizationOS] Platform boot error:', err);
});

// Seed BraqMind Demo Data into Kernel via public API
try {
  seedBraqMindDemoData(kernel);
} catch (err) {
  console.warn('[Kernel Seed] Warning during seeding:', err);
}

app.use(express.json());

app.post('/api/platform/boot', async (req, res) => {
  try {
    await initializeCivilizationOSPlatform();
    res.json({ status: 'SUCCESS', message: 'CivilizationOS Platform Runtimes booted successfully.' });
  } catch (err: any) {
    res.status(500).json({ status: 'ERROR', error: err.message });
  }
});

app.get('/api/platform/status', (req, res) => {
  res.json({
    status: 'OPERATIONAL',
    activeModulesCount: moduleRuntimeEngine.getAllActiveModules().length,
    timestamp: new Date().toISOString()
  });
});

// Helper to handle Kernel invariant errors as HTTP 422
function handleKernelError(err: any, res: express.Response) {
  if (
    err instanceof TerminalEntityMutationError ||
    err instanceof MissingEvidenceForDecisionError ||
    err instanceof EvidenceNotFoundError ||
    err instanceof IncompleteSignoffForMilestoneError ||
    err instanceof InvalidProjectDateRangeError ||
    err instanceof BudgetLockedAfterTerminalError ||
    err instanceof InvalidContractPartiesError ||
    err instanceof InvalidRetainageError ||
    err instanceof ContractTermsLockedError ||
    err instanceof ObjectiveCannotBePreAchievedError ||
    err instanceof InvalidObjectiveScopeError ||
    err instanceof InvalidResourceCapacityError ||
    err instanceof DirectCapacityMutationNotAllowedError ||
    err?.name === 'TerminalEntityMutationError' ||
    err?.name === 'MissingEvidenceForDecisionError' ||
    err?.name === 'EvidenceNotFoundError' ||
    err?.name === 'IncompleteSignoffForMilestoneError' ||
    err?.name === 'InvalidProjectDateRangeError' ||
    err?.name === 'BudgetLockedAfterTerminalError' ||
    err?.name === 'InvalidContractPartiesError' ||
    err?.name === 'InvalidRetainageError' ||
    err?.name === 'ContractTermsLockedError' ||
    err?.name === 'ObjectiveCannotBePreAchievedError' ||
    err?.name === 'InvalidObjectiveScopeError' ||
    err?.name === 'InvalidResourceCapacityError' ||
    err?.name === 'DirectCapacityMutationNotAllowedError'
  ) {
    res.status(422).json({
      error: err.name,
      message: err.message,
    });
    return;
  }
  res.status(500).json({
    error: err?.name || 'InternalServerError',
    message: err?.message || 'An unexpected error occurred',
  });
}

// Kernel REST API Endpoints
// GET /api/kernel/entities
app.get('/api/kernel/entities', (_req, res) => {
  try {
    const entities = kernelDb.getAllEntities(50);
    res.json(entities);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// POST /api/kernel/entities
app.post('/api/kernel/entities', (req, res) => {
  try {
    const body = req.body || {};
    let entityData = body;
    let actorPersonId = (req.headers['x-actor-person-id'] as string) || undefined;

    if (body.entityData) {
      entityData = body.entityData;
      if (body.actorPersonId) actorPersonId = body.actorPersonId;
    } else if (body.actorPersonId) {
      const { actorPersonId: bodyActorId, ...rest } = body;
      entityData = rest;
      actorPersonId = bodyActorId;
    }

    const created = kernel.createEntity(entityData, actorPersonId);
    ContinuousExecutiveOS.recordMutation('CREATE_ENTITY', created.id);
    res.status(201).json(created);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// GET /api/kernel/entities/:id
app.get('/api/kernel/entities/:id', (req, res) => {
  try {
    const entity = kernel.getEntity(req.params.id);
    if (!entity) {
      res.status(404).json({ error: 'EntityNotFoundError', message: `Entity '${req.params.id}' not found.` });
      return;
    }
    res.json(entity);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// PATCH /api/kernel/entities/:id
app.patch('/api/kernel/entities/:id', (req, res) => {
  try {
    const body = req.body || {};
    let mutation = body;
    let actorPersonId = (req.headers['x-actor-person-id'] as string) || undefined;

    if (body.mutation) {
      mutation = body.mutation;
      if (body.actorPersonId) actorPersonId = body.actorPersonId;
    } else if (body.actorPersonId) {
      const { actorPersonId: bodyActorId, ...rest } = body;
      mutation = rest;
      actorPersonId = bodyActorId;
    }

    const updated = kernel.mutateEntity(req.params.id, mutation, actorPersonId);
    ContinuousExecutiveOS.recordMutation('MUTATE_ENTITY', req.params.id);
    res.json(updated);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

/**
 * ARCHITECTURAL NOTE ON ATOMIC CAPACITY ADJUSTMENT vs PATCH:
 * Standard PATCH /api/kernel/entities/:id performs absolute attribute overwrites (read-modify-write).
 * For stateful numerical gauges such as Resource availableCapacity, concurrent callers performing
 * read-modify-write cycles (e.g. 10 workers decrementing capacity simultaneously) suffer from lost updates
 * if using absolute PATCH.
 *
 * POST /api/kernel/entities/:id/adjust-capacity provides an atomic relative mutation (delta offset)
 * executed directly within an isolated database transaction using SQLite json_set().
 * Non-capacity fields (such as names, titles, codes) do not experience cumulative numerical race conditions
 * and continue using standard PATCH.
 */
// POST /api/kernel/entities/:id/adjust-capacity
app.post('/api/kernel/entities/:id/adjust-capacity', (req, res) => {
  try {
    const { delta, actorPersonId: bodyActorId } = req.body || {};
    const actorPersonId = (req.headers['x-actor-person-id'] as string) || bodyActorId || undefined;

    if (typeof delta !== 'number' || isNaN(delta)) {
      res.status(400).json({ error: 'BadRequestError', message: 'Parameter "delta" must be a valid number.' });
      return;
    }

    const updated = kernel.adjustResourceCapacity(req.params.id, delta, actorPersonId);
    ContinuousExecutiveOS.recordMutation('ADJUST_CAPACITY', req.params.id);
    res.json(updated);
  } catch (err: any) {
    if (err.message && err.message.includes('not found')) {
      res.status(404).json({ error: 'EntityNotFoundError', message: err.message });
      return;
    }
    handleKernelError(err, res);
  }
});

// GET /api/kernel/entities/:id/events
app.get('/api/kernel/entities/:id/events', (req, res) => {
  try {
    const events = kernel.getEntityEvents(req.params.id);
    res.json(events);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// GET /api/kernel/events/recent
app.get('/api/kernel/events/recent', (_req, res) => {
  try {
    const allEvents = kernelDb.getAllEvents();
    const recent = allEvents.slice(-20).reverse();
    res.json(recent);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// BraqMind Layer-3 Intelligence Endpoints
app.get('/api/braqmind/insights', (_req, res) => {
  try {
    const entities = kernelDb.getAllEntities(500);
    const events = kernelDb.getAllEvents();

    let activeResources = 0;
    let criticalBottlenecks = 0;
    let activeProjects = 0;
    let activeContracts = 0;
    let unverifiedDecisions = 0;

    const recommendations: any[] = [];

    entities.forEach((entity: any) => {
      if (entity.primitiveType === 'Resource') {
        activeResources++;
        const avail = entity.availableCapacity ?? 0;
        const total = entity.totalCapacity ?? 1;
        if (avail === 0) {
          criticalBottlenecks++;
          recommendations.push({
            id: `rec-res-${entity.id}`,
            title: `Critical Capacity Depletion: ${entity.name || entity.id}`,
            category: 'RESOURCE',
            severity: 'CRITICAL',
            entityId: entity.id,
            entityName: entity.name || entity.id,
            description: `Resource availableCapacity has reached 0/${total} ${entity.unitOfMeasure || 'units'}. Operations facing total bottleneck.`,
            confidence: 0.98,
            actionPayload: {
              action: 'adjust-capacity',
              entityId: entity.id,
              delta: Math.ceil(total * 0.25) // Recommend restoring 25% capacity
            },
            timestamp: new Date().toISOString()
          });
        } else if (avail / total < 0.2) {
          recommendations.push({
            id: `rec-res-low-${entity.id}`,
            title: `Low Capacity Warning: ${entity.name || entity.id}`,
            category: 'RESOURCE',
            severity: 'WARNING',
            entityId: entity.id,
            entityName: entity.name || entity.id,
            description: `Resource capacity is critically low at ${avail}/${total} ${entity.unitOfMeasure || 'units'}.`,
            confidence: 0.91,
            actionPayload: {
              action: 'adjust-capacity',
              entityId: entity.id,
              delta: 5
            },
            timestamp: new Date().toISOString()
          });
        }
      } else if (entity.primitiveType === 'Project') {
        if (entity.lifecycleState === 'active') activeProjects++;
      } else if (entity.primitiveType === 'Contract') {
        if (entity.lifecycleState === 'active') {
          activeContracts++;
          if (entity.retainagePercentage !== undefined && (entity.retainagePercentage < 0 || entity.retainagePercentage > 100)) {
            recommendations.push({
              id: `rec-contract-${entity.id}`,
              title: `Invalid Contract Retainage Term: ${entity.title || entity.id}`,
              category: 'FINANCIAL',
              severity: 'CRITICAL',
              entityId: entity.id,
              entityName: entity.title || entity.id,
              description: `Contract retainage percentage (${entity.retainagePercentage}%) violates K-INV-06 boundaries [0, 100].`,
              confidence: 1.0,
              actionPayload: {
                action: 'patch',
                entityId: entity.id,
                mutation: { retainagePercentage: 10 }
              },
              timestamp: new Date().toISOString()
            });
          }
        }
      } else if (entity.primitiveType === 'Decision') {
        const evIds = entity.evidenceIds || [];
        if (evIds.length === 0) {
          unverifiedDecisions++;
          recommendations.push({
            id: `rec-decision-${entity.id}`,
            title: `Unverified Decision Lacks Evidence: ${entity.title || entity.id}`,
            category: 'GOVERNANCE',
            severity: 'WARNING',
            entityId: entity.id,
            entityName: entity.title || entity.id,
            description: `Decision entity was recorded without linked Evidence items, violating K-INV-02 evidentiary requirements.`,
            confidence: 0.95,
            timestamp: new Date().toISOString()
          });
        }
      }
    });

    res.json({
      summary: {
        totalEntities: entities.length,
        activeResources,
        criticalBottlenecks,
        activeProjects,
        activeContracts,
        unverifiedDecisions,
        totalEventsRecorded: events.length
      },
      recommendations,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

import { OrganizationalMemoryEngine, DigitalTwinEngine } from './src/braqmind/memoryEngine';
import { ExecutiveReasoningEngine } from './src/braqmind/reasoningEngine';
import { PlanningEngine } from './src/braqmind/planningEngine';
import { OrganizationalLearningEngine } from './src/braqmind/learningEngine';
import { DecisionIntelligenceEngine } from './src/braqmind/decisionIntelligenceEngine';
import { KnowledgeGraphEngine } from './src/braqmind/knowledgeGraphEngine';
import { ExecutiveExecutionLayer } from './src/braqmind/executiveExecutionLayer';
import { ContinuousExecutiveOS } from './src/braqmind/continuousExecutiveOS';
import {
  AutonomousExecutiveEngine,
  ExecutiveContextEngine,
  ConfidenceCalibrationManager,
  RecommendationEvaluator,
  InstitutionalMemoryReplayer,
  CrossOrgPatternAnalyzer
} from './src/braqmind/autonomousExecutiveIntelligence';
import { ExecutiveOperatingCycle } from './src/braqmind/executiveOperatingCycle';

app.get('/api/braqmind/dashboard', (_req, res) => {
  try {
    const dashboard = ExecutiveReasoningEngine.getExecutiveDashboard();
    res.json(dashboard);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/reason', (_req, res) => {
  try {
    const dashboard = ExecutiveReasoningEngine.getExecutiveDashboard();
    res.json({
      healthScore: dashboard.healthScore,
      recommendations: dashboard.recommendations,
      timestamp: dashboard.timestamp
    });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/explain/:id', (req, res) => {
  try {
    const recId = req.params.id;
    const explanation = ExecutiveReasoningEngine.explainRecommendation(recId);
    if (!explanation) {
      res.status(404).json({ error: 'RecommendationNotFoundError', message: `Recommendation ${recId} not found.` });
      return;
    }
    res.json(explanation);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/braqmind/plan', (req, res) => {
  try {
    const { goal, targetEntityId } = req.body || {};
    if (!goal) {
      res.status(400).json({ error: 'BadRequestError', message: 'Goal is required for planning.' });
      return;
    }
    const plan = PlanningEngine.generatePlan(goal, targetEntityId);
    res.json({ status: 'success', plan });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/braqmind/recommendations/execute', (req, res) => {
  try {
    const { actionPayload, actorPersonId: bodyActorId } = req.body || {};
    const actorPersonId = (req.headers['x-actor-person-id'] as string) || bodyActorId || 'braqmind-executive-engine';

    if (!actionPayload || !actionPayload.action || !actionPayload.entityId) {
      res.status(400).json({ error: 'BadRequestError', message: 'Invalid actionPayload structure.' });
      return;
    }

    let result;
    if (actionPayload.action === 'adjust-capacity') {
      result = kernel.adjustResourceCapacity(actionPayload.entityId, actionPayload.delta, actorPersonId);
      ContinuousExecutiveOS.recordMutation('EXECUTE_ADJUST_CAPACITY', actionPayload.entityId);
    } else if (actionPayload.action === 'patch') {
      result = kernel.mutateEntity(actionPayload.entityId, actionPayload.mutation, actorPersonId);
      ContinuousExecutiveOS.recordMutation('EXECUTE_MUTATE_ENTITY', actionPayload.entityId);
    } else {
      res.status(400).json({ error: 'UnsupportedActionError', message: `Unknown action type: ${actionPayload.action}` });
      return;
    }

    res.json({ status: 'success', executedAt: new Date().toISOString(), result });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// BraqMind Memory & Digital Twin API Endpoints
app.get('/api/braqmind/memory/entity/:id', (req, res) => {
  try {
    const entityId = req.params.id;
    const memoryNode = OrganizationalMemoryEngine.getEntityMemory(entityId);
    if (!memoryNode) {
      res.status(404).json({ error: 'EntityNotFoundError', message: `Entity ${entityId} not found in Kernel storage.` });
      return;
    }
    res.json(memoryNode);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/memory/timeline', (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 100;
    const timeline = OrganizationalMemoryEngine.getTimeline(limit);
    res.json({ count: timeline.length, timeline });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/memory/search', (req, res) => {
  try {
    const q = (req.query.q as string) || '';
    const matches = OrganizationalMemoryEngine.searchMemory(q);
    res.json({ query: q, count: matches.length, matches });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/digital-twin', (_req, res) => {
  try {
    const twin = DigitalTwinEngine.getDigitalTwinGraph();
    res.json(twin);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/digital-twin/graph', (_req, res) => {
  try {
    const twin = DigitalTwinEngine.getDigitalTwinGraph();
    res.json(twin);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});


app.get('/api/braqmind/learning', (_req, res) => {
  try {
    const report = OrganizationalLearningEngine.getLearningMetrics();
    res.json(report);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/patterns', (_req, res) => {
  try {
    const report = OrganizationalLearningEngine.getLearningMetrics();
    res.json({ count: report.patterns.length, patterns: report.patterns });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/patterns/:id', (req, res) => {
  try {
    const patternId = req.params.id;
    const pattern = OrganizationalLearningEngine.getPatternById(patternId);
    if (!pattern) {
      res.status(404).json({ error: 'PatternNotFoundError', message: `Pattern ${patternId} not found.` });
      return;
    }
    res.json(pattern);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/decision-intelligence', (_req, res) => {
  try {
    const report = DecisionIntelligenceEngine.getDecisionIntelligenceReport();
    res.json({ count: report.length, decisions: report });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/knowledge-graph', (_req, res) => {
  try {
    const graph = KnowledgeGraphEngine.getKnowledgeGraph();
    res.json(graph);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/knowledge-graph/entity/:id', (req, res) => {
  try {
    const entityId = req.params.id;
    const traversal = KnowledgeGraphEngine.getEntityTraversal(entityId);
    if (!traversal) {
      res.status(404).json({ error: 'EntityNotFoundError', message: `Entity ${entityId} not found in knowledge graph.` });
      return;
    }
    res.json(traversal);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// Phase 4 - Executive Execution Layer API Endpoints
app.get('/api/braqmind/approvals', (_req, res) => {
  try {
    const list = ExecutiveExecutionLayer.getApprovals();
    res.json(list);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/approvals/:id', (req, res) => {
  try {
    const item = ExecutiveExecutionLayer.getApproval(req.params.id);
    if (!item) {
      res.status(404).json({ error: 'ApprovalNotFoundError', message: `Approval ${req.params.id} not found.` });
      return;
    }
    res.json(item);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/braqmind/approvals/:id/signoff', (req, res) => {
  try {
    const { role, status, actorPersonId, comments } = req.body || {};
    if (!role || !status || !actorPersonId) {
      res.status(400).json({ error: 'BadRequestError', message: 'role, status, and actorPersonId are required.' });
      return;
    }
    const updated = ExecutiveExecutionLayer.signoffApproval(req.params.id, role, status, actorPersonId, comments);
    if (!updated) {
      res.status(404).json({ error: 'ApprovalNotFoundError', message: `Approval ${req.params.id} not found.` });
      return;
    }
    ContinuousExecutiveOS.recordMutation('APPROVAL_SIGNOFF', req.params.id);
    res.json(updated);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/plan-trackers', (_req, res) => {
  try {
    const trackers = ExecutiveExecutionLayer.getPlanTrackers();
    res.json(trackers);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/braqmind/plan-trackers/:planId/tasks/:taskId/progress', (req, res) => {
  try {
    const { progress, status, blockingIssue, verificationEvidenceId } = req.body || {};
    if (progress === undefined || !status) {
      res.status(400).json({ error: 'BadRequestError', message: 'progress and status are required.' });
      return;
    }
    const updated = ExecutiveExecutionLayer.updateTaskProgress(
      req.params.planId,
      req.params.taskId,
      progress,
      status,
      blockingIssue,
      verificationEvidenceId
    );
    if (!updated) {
      res.status(404).json({ error: 'PlanOrTaskNotFoundError', message: `Plan or Task not found.` });
      return;
    }
    ContinuousExecutiveOS.recordMutation('TASK_PROGRESS_UPDATE', `${req.params.planId}/${req.params.taskId}`);
    res.json(updated);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/notifications', (_req, res) => {
  try {
    const feed = ExecutiveExecutionLayer.generateNotifications();
    res.json(feed);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/timeline', (_req, res) => {
  try {
    const stream = ExecutiveExecutionLayer.getExecutiveTimeline();
    res.json(stream);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/upgraded-metrics', (_req, res) => {
  try {
    const data = ExecutiveExecutionLayer.getUpgradedMetrics();
    res.json(data);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// Phase 5 - Continuous Executive Operating System Endpoints
app.get('/api/braqmind/executive-briefing', (_req, res) => {
  try {
    const briefing = ContinuousExecutiveOS.generateBriefing();
    res.json(briefing);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/alerts', (_req, res) => {
  try {
    const alerts = ContinuousExecutiveOS.getPrioritizedAlerts();
    res.json(alerts);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/health-index', (_req, res) => {
  try {
    const index = ContinuousExecutiveOS.getHealthIndex();
    res.json(index);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/evidence-trace/:alertId', (req, res) => {
  try {
    const trace = ContinuousExecutiveOS.getEvidenceTrace(req.params.alertId);
    if (!trace) {
      res.status(404).json({ error: 'AlertNotFoundError', message: `Alert ${req.params.alertId} not found.` });
      return;
    }
    res.json(trace);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/intelligent-timeline', (_req, res) => {
  try {
    const timeline = ContinuousExecutiveOS.getIntelligentTimeline(50);
    res.json(timeline);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/loop-status', (_req, res) => {
  try {
    const log = ContinuousExecutiveOS.getLoopLog();
    res.json({ active: true, log });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// Phase 6 - Autonomous Executive Intelligence Endpoints
app.post('/api/braqmind/pipeline/trigger', (req, res) => {
  try {
    const body = req.body || {};
    let eventToProcess = body.event;
    if (!eventToProcess) {
      const recentEvents = kernelDb.getAllEvents();
      if (recentEvents.length > 0) {
        eventToProcess = recentEvents[recentEvents.length - 1];
      } else {
        eventToProcess = {
          id: `evt-${Date.now()}`,
          eventType: 'SYSTEM_AUTONOMOUS_SWEEP',
          targetEntityId: body.targetEntityId || 'res-mining-drill-01',
          targetEntityType: 'Resource',
          payload: { source: 'Autonomous Pipeline Trigger' },
          timestamp: new Date().toISOString()
        };
      }
    }
    const pipelineResult = AutonomousExecutiveEngine.processKernelEvent(eventToProcess);
    res.json(pipelineResult);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/context', (_req, res) => {
  try {
    const context = ExecutiveContextEngine.getContext();
    res.json(context);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/calibrated-recommendations', (_req, res) => {
  try {
    const dashboard = ExecutiveReasoningEngine.getExecutiveDashboard();
    const calibrated = dashboard.recommendations.map(rec => 
      ConfidenceCalibrationManager.calibrateRecommendation(rec)
    );
    res.json(calibrated);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/braqmind/evaluate-recommendation', (req, res) => {
  try {
    const { recommendationId, entityId, predictedOutcome, actualOutcome } = req.body || {};
    if (!recommendationId || !entityId) {
      res.status(400).json({ error: 'BadRequestError', message: 'recommendationId and entityId are required.' });
      return;
    }
    const evalRecord = RecommendationEvaluator.evaluateOutcome(
      recommendationId,
      entityId,
      predictedOutcome || 'Nominal operational execution predicted',
      actualOutcome || 'Capacity delta executed; bottleneck cleared'
    );
    res.json(evalRecord);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/replay/:decisionId', (req, res) => {
  try {
    const replay = InstitutionalMemoryReplayer.replayDecisionMemory(req.params.decisionId);
    if (!replay) {
      res.status(404).json({ error: 'DecisionNotFoundError', message: `Decision or target '${req.params.decisionId}' not found.` });
      return;
    }
    res.json(replay);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/cross-org-comparison', (_req, res) => {
  try {
    const report = CrossOrgPatternAnalyzer.generateCrossOrgReport();
    res.json(report);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// Phase 7 - Executive Operating Cycle (EOC) Endpoints
app.post('/api/braqmind/eoc/run', (req, res) => {
  try {
    const body = req.body || {};
    const cycleReport = ExecutiveOperatingCycle.runCycle({
      targetEntityId: body.targetEntityId,
      enclave: body.enclave,
      autoApprove: body.autoApprove === true,
      customGoal: body.customGoal
    });
    res.json(cycleReport);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/eoc/history', (req, res) => {
  try {
    const { enclave, targetEntityId, startDate, endDate } = req.query || {};
    const history = ExecutiveOperatingCycle.filterHistory({
      enclave: enclave as string,
      targetEntityId: targetEntityId as string,
      startDate: startDate as string,
      endDate: endDate as string
    });
    res.json({ totalCount: history.length, cycles: history });
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/eoc/replay/:cycleId', (req, res) => {
  try {
    const replay = ExecutiveOperatingCycle.getTimelineReplay(req.params.cycleId);
    if (!replay) {
      res.status(404).json({ error: 'CycleNotFoundError', message: `Executive Operating Cycle '${req.params.cycleId}' not found.` });
      return;
    }
    res.json(replay);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/braqmind/eoc/kpis', (_req, res) => {
  try {
    const kpis = ExecutiveOperatingCycle.getKPIs();
    res.json(kpis);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// CIVILIZATION KERNEL REST API ENDPOINTS
app.get('/api/civilization/kernel/status', (_req, res) => {
  try {
    const status = kernelDirector.getDirectorStatus();
    res.json(status);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/civilization/kernel/boot', async (_req, res) => {
  try {
    const bootResult = await kernelDirector.bootCivilizationKernel();
    res.json(bootResult);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/civilization/institution/compile', (req, res) => {
  try {
    const { name, missionStatement, domain, initialBudgetUsd, departments, keyPolicies, authorizedBy } = req.body || {};
    const compiled = institutionCompiler.compileInstitution({
      name: name || 'Sovereign Enterprise',
      missionStatement: missionStatement || 'Sovereign Operational Governance',
      domain: domain || 'GOVERNANCE',
      initialBudgetUsd: initialBudgetUsd || 1000000,
      departments: Array.isArray(departments) ? departments : ['Executive', 'Operations', 'Finance'],
      keyPolicies: Array.isArray(keyPolicies) ? keyPolicies : ['Budget spend must be pre-authorized'],
      authorizedBy: authorizedBy || 'Kernel Director'
    });
    res.json(compiled);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.post('/api/civilization/institution/transition', (req, res) => {
  try {
    const { institutionId, targetState, reason, authorizedBy } = req.body || {};
    const transitionResult = institutionStateMachine.transitionState(
      institutionId,
      targetState,
      reason || 'API requested state transition',
      authorizedBy || 'API Admin'
    );
    res.json(transitionResult);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/civilization/verification', (_req, res) => {
  try {
    const report = platformVerificationEngine.runFullVerification();
    res.json(report);
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

app.get('/api/civilization/ontology', (req, res) => {
  try {
    const { query } = req.query || {};
    if (typeof query === 'string' && query.trim()) {
      res.json(civilizationOntology.searchOntology(query));
    } else {
      res.json(civilizationOntology.getAllTerms());
    }
  } catch (err: any) {
    handleKernelError(err, res);
  }
});

// Health check endpoint for Cloud Run and ingress probes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'BraqMind CivilizationOS Engine', timestamp: new Date().toISOString() });
});

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY is not defined in the environment variables. Please configure it in the Secrets panel.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// REST API endpoint: Secure Gemini proxy
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, context, mode } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message parameter is required.' });
      return;
    }

    // Initialize Gemini safely
    let ai;
    try {
      ai = getAIClient();
    } catch (apiError: any) {
      res.status(503).json({
        error: apiError.message || 'API key missing',
        isKeyMissing: true
      });
      return;
    }

    // Build the system prompt using Volume 14 guidelines and Blocker 6 3-Mode Protocol
    let systemPrompt = `You are the BraqMind Intelligence Engine, a highly advanced, clinical, and objective systems architect.
Your mission is to provide accurate, architecture-first responses aligned with Ali Subhan's vision of CivilizationOS and the AS Group.

Adhere to the following rules (compiled from Volume 14 AI Instructions):
1. Avoid marketing clichés or flowery adjectives (e.g. NEVER use words like "revolutionize", "seamlessly", "next-generation", "supercharge").
2. Speak with clinical, technical precision and architectural clarity.
3. If information is missing from the provided context, state "Data unavailable in core volumes" rather than inventing facts.
4. Value typescript type-safety, structural modularity, and lightweight resource footprint.
5. Ground your answer strictly in the provided volume context when applicable.
`;

    // Inject 3-Mode Protocol specific directives
    if (mode === 'alpha') {
      systemPrompt += `
[ACTIVE MODE: α DESIGN (16-Step Verification Protocol)]
- Structure your answer as rigid, modular design patterns.
- Enforce strict type definitions, operational invariants, and isolated sandboxed airgaps.
- Focus on building solid structural boundaries.
`;
    } else if (mode === 'beta') {
      systemPrompt += `
[ACTIVE MODE: β ANALYZE (9-Step Analysis Protocol)]
- Perform deep-dive risk analysis and failure scenario simulations.
- Forecast failure propagation cascade weights and calculate root causes.
- Structure output around geomechanical strains, carbon compliance rates, and cash routing.
`;
    } else if (mode === 'gamma') {
      systemPrompt += `
[ACTIVE MODE: γ DIRECTIVE (8-Step Human-in-the-Loop Protocol)]
- Speak in a commanding, executive, clinical tone.
- Detail operational directives and instructions for AS Group holding entities.
- If the user uses [CRITICAL], acknowledge the mandatory human ratification lock and confirm the directive is ratified and committed.
`;
    }

    systemPrompt += `
Current Date: 2026-07-18.
Karachi, Pakistan.
`;

    // Incorporate provided active volume or system context
    let formattedContext = '';
    if (context) {
      formattedContext = `--- ACTIVE CONTEXT FROM KNOWLEDGE BASE ---\n${context}\n-----------------------------------------\n\n`;
    }

    // Format conversational history for Gemini
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }

    // Append current prompt
    contents.push({
      role: 'user',
      parts: [{ text: `${formattedContext}User query: ${message}` }]
    });

    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.1, // Low temperature for high precision and zero fluff
        }
      });
    } catch (primaryErr: any) {
      console.warn('Primary model gemini-2.5-flash failed, falling back to gemini-1.5-flash:', primaryErr?.message || primaryErr);
      response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.1,
        }
      });
    }

    res.json({
      text: response.text || 'No response generated by the model.',
    });

  } catch (error: any) {
    console.error('Error handling /api/chat:', error);
    res.status(500).json({ error: error.message || 'Internal server error occurred.' });
  }
});

// Start routing and asset serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('Running in DEVELOPMENT mode. Mounting Vite middleware.');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Running in PRODUCTION mode. Serving precompiled static files.');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BraqMind Server running on port ${PORT}`);
  });
}

if (process.env.NODE_ENV !== 'test') {
  startServer();
}
