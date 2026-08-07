/**
 * COGNITIVE EXECUTION GRAPH
 * 
 * Graph-based pipeline replacing sequential execution. Nodes represent
 * Reasoning, Simulation, Memory Retrieval, Planning, Knowledge Lookup,
 * Policy Evaluation, Approval, Execution, and Learning with dependency edges.
 */

export interface CognitiveNode {
  id: string;
  type: 'REASONING' | 'SIMULATION' | 'MEMORY_RETRIEVAL' | 'PLANNING' | 
        'KNOWLEDGE_LOOKUP' | 'POLICY_EVALUATION' | 'APPROVAL' | 'EXECUTION' | 'LEARNING';
  label: string;
  dependencies: string[]; // Node IDs that must complete first
  payload: Record<string, any>;
  status: 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'SKIPPED';
  output?: any;
  error?: string;
}

export class CognitiveExecutionGraph {
  private nodes = new Map<string, CognitiveNode>();

  public addNode(node: CognitiveNode): void {
    this.nodes.set(node.id, node);
  }

  public getNode(id: string): CognitiveNode | undefined {
    return this.nodes.get(id);
  }

  public getAllNodes(): CognitiveNode[] {
    return Array.from(this.nodes.values());
  }

  public async executeGraph(onNodeExecute?: (node: CognitiveNode) => Promise<any>): Promise<{ status: 'SUCCESS' | 'FAILED'; executedCount: number }> {
    const unvisited = new Set(this.nodes.keys());
    let executedCount = 0;

    while (unvisited.size > 0) {
      let progressMade = false;

      for (const nodeId of Array.from(unvisited)) {
        const node = this.nodes.get(nodeId)!;
        const depsSatisfied = node.dependencies.every(depId => {
          const depNode = this.nodes.get(depId);
          return depNode && depNode.status === 'SUCCESS';
        });

        if (depsSatisfied) {
          node.status = 'RUNNING';
          try {
            if (onNodeExecute) {
              node.output = await onNodeExecute(node);
            } else {
              node.output = { processedAt: new Date().toISOString() };
            }
            node.status = 'SUCCESS';
          } catch (err: any) {
            node.status = 'FAILED';
            node.error = err.message;
            return { status: 'FAILED', executedCount };
          }
          unvisited.delete(nodeId);
          executedCount++;
          progressMade = true;
        }
      }

      if (!progressMade && unvisited.size > 0) {
        throw new Error('Cyclic or unresolvable dependency in CognitiveExecutionGraph.');
      }
    }

    return { status: 'SUCCESS', executedCount };
  }
}
