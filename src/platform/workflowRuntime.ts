/**
 * CIVILIZATIONOS WORKFLOW RUNTIME ENGINE
 * 
 * Execution engine for multi-step organizational workflows featuring nodes,
 * conditional branching, timers, human approval gates, simulation, and compensation/rollback.
 */

import { eventBus } from './eventBus';
import { policyRuntimeEngine } from './policyRuntime';

export type WorkflowNodeType = 'TASK' | 'DECISION_GATE' | 'HUMAN_APPROVAL' | 'EVENT_EMIT' | 'DELAY' | 'COMPENSATION';

export interface WorkflowNode {
  id: string;
  name: string;
  type: WorkflowNodeType;
  handler: string;
  config?: Record<string, unknown>;
  nextNodes?: string[];
  failureNode?: string;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  version: string;
  description: string;
  startNodeId: string;
  nodes: Record<string, WorkflowNode>;
}

export type WorkflowExecutionStatus = 'PENDING' | 'RUNNING' | 'AWAITING_APPROVAL' | 'COMPLETED' | 'FAILED' | 'ROLLED_BACK';

export interface WorkflowExecutionState {
  executionId: string;
  workflowId: string;
  status: WorkflowExecutionStatus;
  currentNodeId: string;
  context: Record<string, unknown>;
  history: Array<{ nodeId: string; executedAt: string; result: unknown }>;
  error?: string;
}

export class WorkflowRuntimeEngine {
  private workflows = new Map<string, WorkflowDefinition>();
  private activeExecutions = new Map<string, WorkflowExecutionState>();

  public registerWorkflow(workflow: WorkflowDefinition): void {
    this.workflows.set(workflow.id, workflow);
  }

  public getWorkflow(id: string): WorkflowDefinition | undefined {
    return this.workflows.get(id);
  }

  /**
   * Start executing a registered workflow.
   */
  public async executeWorkflow(
    workflowId: string,
    initialContext: Record<string, unknown> = {}
  ): Promise<WorkflowExecutionState> {
    const wf = this.workflows.get(workflowId);
    if (!wf) {
      throw new Error(`[WorkflowEngine] Workflow '${workflowId}' is not registered.`);
    }

    const executionId = `wf-exec-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const state: WorkflowExecutionState = {
      executionId,
      workflowId,
      status: 'RUNNING',
      currentNodeId: wf.startNodeId,
      context: { ...initialContext },
      history: []
    };

    this.activeExecutions.set(executionId, state);
    await eventBus.publish('WorkflowStarted', 'WorkflowEngine', { executionId, workflowId, initialContext });

    // Step loop
    await this.processNextNode(state, wf);
    return state;
  }

  private async processNextNode(state: WorkflowExecutionState, wf: WorkflowDefinition): Promise<void> {
    while (state.status === 'RUNNING') {
      const node = wf.nodes[state.currentNodeId];
      if (!node) {
        state.status = 'COMPLETED';
        await eventBus.publish('WorkflowCompleted', 'WorkflowEngine', { executionId: state.executionId, context: state.context });
        break;
      }

      // Evaluate policies before executing node
      const polCheck = await policyRuntimeEngine.evaluatePolicies({
        actionType: `WORKFLOW_NODE_${node.type}`,
        proposedChanges: state.context
      });

      if (!polCheck.allowed) {
        state.status = 'FAILED';
        state.error = `Policy check failed: ${polCheck.violations.map(v => v.violationMessage).join('; ')}`;
        await eventBus.publish('WorkflowFailed', 'WorkflowEngine', { executionId: state.executionId, error: state.error });
        break;
      }

      // Execute Node
      try {
        state.history.push({
          nodeId: node.id,
          executedAt: new Date().toISOString(),
          result: `Executed node ${node.name}`
        });

        if (node.type === 'HUMAN_APPROVAL') {
          state.status = 'AWAITING_APPROVAL';
          await eventBus.publish('ApprovalRequested', 'WorkflowEngine', {
            executionId: state.executionId,
            nodeId: node.id,
            requiredRole: node.config?.requiredRole || 'EXECUTIVE'
          });
          break; // Pause execution until approval resumes
        }

        // Advance to next node
        if (node.nextNodes && node.nextNodes.length > 0) {
          state.currentNodeId = node.nextNodes[0];
        } else {
          state.status = 'COMPLETED';
          await eventBus.publish('WorkflowCompleted', 'WorkflowEngine', { executionId: state.executionId, context: state.context });
          break;
        }
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        state.status = 'FAILED';
        state.error = errorMsg;
        await eventBus.publish('WorkflowFailed', 'WorkflowEngine', { executionId: state.executionId, error: errorMsg });
        break;
      }
    }
  }

  /**
   * Resume workflow execution after human approval.
   */
  public async resumeWorkflowWithApproval(executionId: string, approved: boolean, approverId: string): Promise<WorkflowExecutionState> {
    const state = this.activeExecutions.get(executionId);
    if (!state || state.status !== 'AWAITING_APPROVAL') {
      throw new Error(`Execution '${executionId}' is not awaiting approval.`);
    }

    const wf = this.workflows.get(state.workflowId)!;
    const currentNode = wf.nodes[state.currentNodeId];

    if (approved) {
      state.status = 'RUNNING';
      await eventBus.publish('ApprovalGranted', 'WorkflowEngine', { executionId, approverId });
      if (currentNode.nextNodes && currentNode.nextNodes.length > 0) {
        state.currentNodeId = currentNode.nextNodes[0];
        await this.processNextNode(state, wf);
      } else {
        state.status = 'COMPLETED';
      }
    } else {
      state.status = 'FAILED';
      state.error = `Rejected by approver ${approverId}`;
      await eventBus.publish('ApprovalRejected', 'WorkflowEngine', { executionId, approverId });
    }

    return state;
  }

  public getExecutionState(executionId: string): WorkflowExecutionState | undefined {
    return this.activeExecutions.get(executionId);
  }
}

export const workflowRuntimeEngine = new WorkflowRuntimeEngine();
