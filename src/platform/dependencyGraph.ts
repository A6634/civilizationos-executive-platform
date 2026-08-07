/**
 * RUNTIME DEPENDENCY GRAPH
 * 
 * Maps platform runtime objects (Modules, Workflows, Services, Policies, Capabilities)
 * to maintain explicit dependency topology, lifecycle states, health, and compatibility.
 */

export interface DependencyNode {
  id: string;
  type: 'module' | 'service' | 'workflow' | 'policy' | 'capability' | 'domain_pack';
  consumes: string[];
  produces: string[];
  dependencies: string[];
  health: 'HEALTHY' | 'DEGRADED' | 'FAILED' | 'UNINITIALIZED';
  criticality: 'LOW' | 'MEDIUM' | 'HIGH' | 'MISSION_CRITICAL';
  version: string;
}

export class RuntimeDependencyGraph {
  private nodes: Map<string, DependencyNode> = new Map();

  public registerNode(node: DependencyNode): void {
    this.nodes.set(node.id, node);
  }

  public getNode(id: string): DependencyNode | undefined {
    return this.nodes.get(id);
  }

  public getAllNodes(): DependencyNode[] {
    return Array.from(this.nodes.values());
  }

  public setHealth(id: string, health: DependencyNode['health']): void {
    const node = this.nodes.get(id);
    if (node) {
      node.health = health;
    }
  }

  public findDependents(id: string): DependencyNode[] {
    return Array.from(this.nodes.values()).filter(n => n.dependencies.includes(id));
  }

  public validateTopology(): { valid: boolean; missingDependencies: string[] } {
    const missing: string[] = [];
    for (const node of this.nodes.values()) {
      for (const depId of node.dependencies) {
        if (!this.nodes.has(depId) && !missing.includes(depId)) {
          missing.push(depId);
        }
      }
    }
    return {
      valid: missing.length === 0,
      missingDependencies: missing
    };
  }
}

export const runtimeDependencyGraph = new RuntimeDependencyGraph();
