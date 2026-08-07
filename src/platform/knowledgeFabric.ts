/**
 * KNOWLEDGE FABRIC
 * 
 * Merges Knowledge Graph, Memory, Events, Policies, Decisions, and Evidence
 * into one interconnected, queryable Knowledge Fabric where everything references everything.
 */

export interface KnowledgeNodeRef {
  id: string;
  kind: 'GRAPH_NODE' | 'MEMORY_RECORD' | 'EVENT' | 'POLICY' | 'DECISION' | 'EVIDENCE' | 'TWIN_ENTITY';
  title: string;
  summary: string;
  crossReferences: string[]; // Related KnowledgeNodeRef IDs
}

export class UnifiedKnowledgeFabric {
  private nodes = new Map<string, KnowledgeNodeRef>();

  public registerKnowledgeNode(node: KnowledgeNodeRef): void {
    this.nodes.set(node.id, node);
  }

  public getKnowledgeNode(id: string): KnowledgeNodeRef | undefined {
    return this.nodes.get(id);
  }

  public linkNodes(sourceId: string, targetId: string): void {
    const source = this.nodes.get(sourceId);
    const target = this.nodes.get(targetId);
    if (source && target) {
      if (!source.crossReferences.includes(targetId)) source.crossReferences.push(targetId);
      if (!target.crossReferences.includes(sourceId)) target.crossReferences.push(sourceId);
    }
  }

  public queryFabric(queryText: string): KnowledgeNodeRef[] {
    const q = queryText.toLowerCase();
    return Array.from(this.nodes.values()).filter(n => 
      n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)
    );
  }

  public getAllNodes(): KnowledgeNodeRef[] {
    return Array.from(this.nodes.values());
  }
}

export const unifiedKnowledgeFabric = new UnifiedKnowledgeFabric();
