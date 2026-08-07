/**
 * CIVILIZATION SCHEDULER
 * 
 * High-precision orchestrator scheduling all background and recurring operations
 * across CivilizationOS: Commands, Policies, AI Invocations, Simulations, Workflows,
 * Learning Loops, Twin Syncs, Health Audits, and Federation Syncs.
 */

import { eventBus } from '../platform/eventBus';

export type ScheduleTaskType =
  | 'COMMAND'
  | 'POLICY_EVAL'
  | 'AI_INVOCATION'
  | 'SIMULATION'
  | 'WORKFLOW_STEP'
  | 'LEARNING_LOOP'
  | 'DIGITAL_TWIN_REFRESH'
  | 'FEDERATION_SYNC'
  | 'HEALTH_SCAN';

export type TriggerMode = 'CRON' | 'EVENT_DRIVEN' | 'MANUAL' | 'WINDOW' | 'DEPENDENCY';

export interface ScheduledTask {
  taskId: string;
  name: string;
  type: ScheduleTaskType;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  triggerMode: TriggerMode;
  cronExpression?: string;
  dependencies: string[]; // required completed taskId List
  executionWindow?: { startIso: string; endIso: string };
  payload: Record<string, any>;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'SKIPPED';
  lastRunAt?: string;
  nextRunAt?: string;
  executorFn?: () => Promise<any>;
}

export class CivilizationScheduler {
  private tasks = new Map<string, ScheduledTask>();

  public scheduleTask(task: Omit<ScheduledTask, 'status'>): ScheduledTask {
    const fullTask: ScheduledTask = {
      ...task,
      status: 'PENDING',
      nextRunAt: new Date().toISOString()
    };
    this.tasks.set(fullTask.taskId, fullTask);
    eventBus.publish('CIVILIZATION_TASK_SCHEDULED', 'Scheduler', { taskId: fullTask.taskId, name: fullTask.name });
    return fullTask;
  }

  public getTask(taskId: string): ScheduledTask | undefined {
    return this.tasks.get(taskId);
  }

  public getAllTasks(): ScheduledTask[] {
    return Array.from(this.tasks.values());
  }

  public async executeTask(taskId: string): Promise<{ success: boolean; result?: any; error?: string }> {
    const task = this.tasks.get(taskId);
    if (!task) return { success: false, error: `Task ${taskId} not found` };

    // Check dependency satisfaction
    for (const depId of task.dependencies) {
      const dep = this.tasks.get(depId);
      if (!dep || dep.status !== 'COMPLETED') {
        return { success: false, error: `Dependency task ${depId} is not completed (status: ${dep?.status || 'missing'}).` };
      }
    }

    // Check execution window
    if (task.executionWindow) {
      const now = new Date().getTime();
      const start = new Date(task.executionWindow.startIso).getTime();
      const end = new Date(task.executionWindow.endIso).getTime();
      if (now < start || now > end) {
        return { success: false, error: `Execution window constraint violated [${task.executionWindow.startIso} - ${task.executionWindow.endIso}].` };
      }
    }

    task.status = 'RUNNING';
    task.lastRunAt = new Date().toISOString();

    try {
      let result: any = { executedAt: task.lastRunAt };
      if (task.executorFn) {
        result = await task.executorFn();
      }
      task.status = 'COMPLETED';
      eventBus.publish('CIVILIZATION_TASK_COMPLETED', 'Scheduler', { taskId, type: task.type });
      return { success: true, result };
    } catch (err: any) {
      task.status = 'FAILED';
      eventBus.publish('CIVILIZATION_TASK_FAILED', 'Scheduler', { taskId, error: err.message });
      return { success: false, error: err.message };
    }
  }

  public async runSchedulerCycle(): Promise<{ executedCount: number; pendingCount: number }> {
    let executedCount = 0;
    const pending = Array.from(this.tasks.values())
      .filter(t => t.status === 'PENDING')
      .sort((a, b) => {
        const priorityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });

    for (const task of pending) {
      const res = await this.executeTask(task.taskId);
      if (res.success) executedCount++;
    }

    const remainingPending = Array.from(this.tasks.values()).filter(t => t.status === 'PENDING').length;
    return { executedCount, pendingCount: remainingPending };
  }
}

export const civilizationScheduler = new CivilizationScheduler();
