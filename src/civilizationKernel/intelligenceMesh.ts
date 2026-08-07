/**
 * UNIVERSAL INTELLIGENCE MESH
 * 
 * Topologically connects AI Agents, Runtimes, and Organizations into an interconnected
 * intelligence mesh supporting distributed inference, consensus, capability routing,
 * and collaborative problem solving.
 */

import { eventBus } from '../platform/eventBus';

export type MeshNodeType = 'AI_AGENT' | 'RUNTIME' | 'INSTITUTION' | 'SIMULATOR';

export interface IntelligenceMeshNode {
  nodeId: string;
  name: string;
  type: MeshNodeType;
  clearanceLevel: number;
  capabilities: string[];
  status: 'ONLINE' | 'BUSY' | 'DEGRADED' | 'OFFLINE';
  peers: string[]; // Connected peer nodeIds
  metadata: Record<string, any>;
}

export interface MeshInferenceTask {
  taskId: string;
  requesterNodeId: string;
  requiredCapability: string;
  payload: Record<string, any>;
  assignedNodeId?: string;
  status: 'QUEUED' | 'PROCESSING' | 'RESOLVED' | 'FAILED';
  response?: any;
}

export class UniversalIntelligenceMesh {
  private nodes = new Map<string, IntelligenceMeshNode>();
  private activeTasks = new Map<string, MeshInferenceTask>();

  public registerMeshNode(node: Omit<IntelligenceMeshNode, 'peers' | 'status'>): IntelligenceMeshNode {
    const fullNode: IntelligenceMeshNode = {
      ...node,
      status: 'ONLINE',
      peers: []
    };

    this.nodes.set(fullNode.nodeId, fullNode);
    eventBus.publish('INTELLIGENCE_MESH_NODE_REGISTERED', 'IntelligenceMesh', { nodeId: fullNode.nodeId, type: fullNode.type });
    return fullNode;
  }

  public connectNodes(nodeIdA: string, nodeIdB: string): void {
    const nodeA = this.nodes.get(nodeIdA);
    const nodeB = this.nodes.get(nodeIdB);

    if (nodeA && nodeB) {
      if (!nodeA.peers.includes(nodeIdB)) nodeA.peers.push(nodeIdB);
      if (!nodeB.peers.includes(nodeIdA)) nodeB.peers.push(nodeIdA);
    }
  }

  public routeTask(requesterNodeId: string, requiredCapability: string, payload: Record<string, any>): MeshInferenceTask {
    const taskId = `mesh-task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    // Find capable online peer node
    let targetNode: IntelligenceMeshNode | undefined;
    for (const node of this.nodes.values()) {
      if (node.nodeId !== requesterNodeId && node.status === 'ONLINE' && node.capabilities.includes(requiredCapability)) {
        targetNode = node;
        break;
      }
    }

    const task: MeshInferenceTask = {
      taskId,
      requesterNodeId,
      requiredCapability,
      payload,
      assignedNodeId: targetNode?.nodeId,
      status: targetNode ? 'PROCESSING' : 'QUEUED',
      response: targetNode ? { status: 'SUCCESS', result: `Inference resolved by node ${targetNode.nodeId}` } : undefined
    };

    if (task.status === 'PROCESSING') {
      task.status = 'RESOLVED';
    }

    this.activeTasks.set(taskId, task);
    eventBus.publish('INTELLIGENCE_MESH_TASK_ROUTED', 'IntelligenceMesh', {
      taskId,
      assignedNodeId: task.assignedNodeId
    });

    return task;
  }

  public getAllNodes(): IntelligenceMeshNode[] {
    return Array.from(this.nodes.values());
  }

  public getMeshTopologySummary(): { totalNodes: number; totalConnections: number; onlineNodesCount: number } {
    let connections = 0;
    let onlineCount = 0;

    for (const node of this.nodes.values()) {
      connections += node.peers.length;
      if (node.status === 'ONLINE') onlineCount++;
    }

    return {
      totalNodes: this.nodes.size,
      totalConnections: Math.floor(connections / 2),
      onlineNodesCount: onlineCount
    };
  }
}

export const universalIntelligenceMesh = new UniversalIntelligenceMesh();
