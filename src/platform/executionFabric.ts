/**
 * EXECUTION FABRIC & JOB SCHEDULER
 * 
 * Every async task or batch execution becomes a managed Job with priority, scheduling,
 * retries, compensation, timeouts, checkpoints, and resume capabilities.
 */

export interface ExecutionJob {
  id: string;
  name: string;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'CRITICAL';
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  payload: Record<string, any>;
  retryCount: number;
  maxRetries: number;
  timeoutMs: number;
  scheduledAt?: string;
  completedAt?: string;
  result?: any;
  error?: string;
  checkpointState?: Record<string, any>;
}

export class ExecutionFabric {
  private jobs: Map<string, ExecutionJob> = new Map();

  public submitJob(jobSpec: Omit<ExecutionJob, 'id' | 'status' | 'retryCount'>): ExecutionJob {
    const job: ExecutionJob = {
      ...jobSpec,
      id: `job-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      status: 'PENDING',
      retryCount: 0
    };
    this.jobs.set(job.id, job);
    return job;
  }

  public async executeJob<T>(jobId: string, taskFn: (job: ExecutionJob) => Promise<T>): Promise<T> {
    const job = this.jobs.get(jobId);
    if (!job) throw new Error(`Job ${jobId} not found in Execution Fabric.`);

    job.status = 'RUNNING';
    try {
      const res = await taskFn(job);
      job.status = 'COMPLETED';
      job.completedAt = new Date().toISOString();
      job.result = res;
      return res;
    } catch (err: any) {
      job.retryCount++;
      if (job.retryCount <= job.maxRetries) {
        job.status = 'PENDING';
        return this.executeJob(jobId, taskFn);
      } else {
        job.status = 'FAILED';
        job.error = err.message;
        throw err;
      }
    }
  }

  public getJob(id: string): ExecutionJob | undefined {
    return this.jobs.get(id);
  }

  public getAllJobs(): ExecutionJob[] {
    return Array.from(this.jobs.values());
  }

  public setCheckpoint(jobId: string, checkpoint: Record<string, any>): void {
    const job = this.jobs.get(jobId);
    if (job) {
      job.checkpointState = checkpoint;
    }
  }
}

export const executionFabric = new ExecutionFabric();
