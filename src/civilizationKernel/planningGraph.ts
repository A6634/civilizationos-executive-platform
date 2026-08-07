/**
 * CIVILIZATION PLANNING GRAPH
 * 
 * Graph-based planning system connecting Long-term Goals, Programs, Projects,
 * Tasks, Resources, Budgets, Policies, Dependencies, and Milestones.
 */

export type PlanNodeType =
  | 'GOAL'
  | 'PROGRAM'
  | 'PROJECT'
  | 'TASK'
  | 'RESOURCE'
  | 'BUDGET'
  | 'POLICY'
  | 'MILESTONE';

export interface PlanGraphNode {
  id: string;
  type: PlanNodeType;
  title: string;
  description: string;
  status: 'PROPOSED' | 'APPROVED' | 'IN_PROGRESS' | 'COMPLETED' | 'BLOCKED' | 'CANCELLED';
  ownerRole?: string;
  budgetUsd?: number;
  targetDate?: string;
  progressPercent: number;
  parentIds: string[];
  childIds: string[];
  dependencyIds: string[];
}

export class CivilizationPlanningGraph {
  private nodes = new Map<string, PlanGraphNode>();

  public createNode(node: Omit<PlanGraphNode, 'childIds' | 'progressPercent'>): PlanGraphNode {
    const fullNode: PlanGraphNode = {
      ...node,
      progressPercent: node.status === 'COMPLETED' ? 100 : 0,
      childIds: []
    };

    this.nodes.set(fullNode.id, fullNode);

    // Update parents' child references
    for (const parentId of fullNode.parentIds) {
      const parent = this.nodes.get(parentId);
      if (parent && !parent.childIds.includes(fullNode.id)) {
        parent.childIds.push(fullNode.id);
      }
    }

    return fullNode;
  }

  public getNode(id: string): PlanGraphNode | undefined {
    return this.nodes.get(id);
  }

  public updateProgress(id: string, progressPercent: number, status?: PlanGraphNode['status']): void {
    const node = this.nodes.get(id);
    if (node) {
      node.progressPercent = Math.min(100, Math.max(0, progressPercent));
      if (status) node.status = status;
      if (node.progressPercent === 100) node.status = 'COMPLETED';

      // Propagate roll-up progress to parents
      for (const parentId of node.parentIds) {
        this.recalculateParentProgress(parentId);
      }
    }
  }

  private recalculateParentProgress(parentId: string): void {
    const parent = this.nodes.get(parentId);
    if (!parent || parent.childIds.length === 0) return;

    const total = parent.childIds.reduce((sum, cid) => {
      const child = this.nodes.get(cid);
      return sum + (child ? child.progressPercent : 0);
    }, 0);

    parent.progressPercent = Math.round(total / parent.childIds.length);
    if (parent.progressPercent === 100) parent.status = 'COMPLETED';
    else if (parent.progressPercent > 0 && parent.status === 'PROPOSED') parent.status = 'IN_PROGRESS';
  }

  public getPlanHierarchy(rootId: string): PlanGraphNode[] {
    const root = this.nodes.get(rootId);
    if (!root) return [];

    const result: PlanGraphNode[] = [root];
    const queue = [...root.childIds];

    while (queue.length > 0) {
      const cid = queue.shift()!;
      const child = this.nodes.get(cid);
      if (child) {
        result.push(child);
        queue.push(...child.childIds);
      }
    }

    return result;
  }

  public getAllNodes(): PlanGraphNode[] {
    return Array.from(this.nodes.values());
  }
}

export const civilizationPlanningGraph = new CivilizationPlanningGraph();
