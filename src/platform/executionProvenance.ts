/**
 * EXECUTION PROVENANCE
 * 
 * Captures end-to-end audit lineage across origin, reason, actor, agent,
 * workflow, simulation, approval, execution, result, learning, and rollback.
 */

export interface ProvenanceLineageRecord {
  lineageId: string;
  originModule: string;
  actorId: string;
  agentId?: string;
  reason: string;
  workflowId?: string;
  simulationId?: string;
  approvalGateId?: string;
  executionStatus: 'SUCCESS' | 'FAILED' | 'ROLLED_BACK';
  resultSummary: string;
  timestamp: string;
}

export class ExecutionProvenanceEngine {
  private records: ProvenanceLineageRecord[] = [];

  public recordLineage(record: Omit<ProvenanceLineageRecord, 'lineageId' | 'timestamp'>): ProvenanceLineageRecord {
    const fullRecord: ProvenanceLineageRecord = {
      ...record,
      lineageId: `lin-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString()
    };
    this.records.push(fullRecord);
    return fullRecord;
  }

  public getLineageHistory(limit: number = 100): ProvenanceLineageRecord[] {
    return this.records.slice(-limit);
  }

  public getLineageById(lineageId: string): ProvenanceLineageRecord | undefined {
    return this.records.find(r => r.lineageId === lineageId);
  }
}

export const executionProvenanceEngine = new ExecutionProvenanceEngine();
