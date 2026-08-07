import { kernelDb, kernel } from '../../server';

export interface MemoryNode {
  id: string;
  primitiveType: string;
  name: string;
  lifecycleState: string;
  createdAt: string;
  updatedAt: string;
  attributes: Record<string, any>;
  events: any[];
  decisions: any[];
  evidence: any[];
  connectedEntities: MemoryNode[];
}

export class OrganizationalMemoryEngine {
  /**
   * Retrieves the comprehensive episodic and relational history of a specific entity.
   */
  static getEntityMemory(entityId: string): MemoryNode | null {
    const rawEntity = kernelDb.getEntity(entityId);
    if (!rawEntity) return null;
    const entity = rawEntity as any;

    const allEvents = kernelDb.getAllEvents();
    const entityEvents = allEvents.filter((ev: any) => ev.targetEntityId === entityId || ev.entityId === entityId);

    // Find decisions and evidence associated with this entity or referencing it
    const allEntities = kernelDb.getAllEntities(1000) as any[];
    const decisions = allEntities.filter((e: any) => e.primitiveType === 'Decision' && (e.scopeId === entityId || (e.evidenceIds && e.evidenceIds.includes(entityId))));
    const evidence = allEntities.filter((e: any) => e.primitiveType === 'Evidence' && (e.id === entityId || (entity.evidenceIds && entity.evidenceIds.includes(e.id))));

    // Find connected entities (e.g. contracts referencing organization, projects scoping objectives, etc.)
    const connected: MemoryNode[] = [];
    allEntities.forEach((other: any) => {
      if (other.id === entityId) return;
      let isConnected = false;
      if (other.partyIds && Array.isArray(other.partyIds) && other.partyIds.includes(entityId)) isConnected = true;
      if (other.scopeId === entityId) isConnected = true;
      if (entity.scopeId === other.id) isConnected = true;
      if (entity.partyIds && Array.isArray(entity.partyIds) && entity.partyIds.includes(other.id)) isConnected = true;

      if (isConnected) {
        connected.push({
          id: other.id,
          primitiveType: other.primitiveType,
          name: other.name || other.title || other.fullName || other.id,
          lifecycleState: other.lifecycleState,
          createdAt: other.createdAt,
          updatedAt: other.updatedAt,
          attributes: other,
          events: [],
          decisions: [],
          evidence: [],
          connectedEntities: []
        });
      }
    });

    return {
      id: entity.id,
      primitiveType: entity.primitiveType,
      name: entity.name || entity.title || entity.fullName || entity.id,
      lifecycleState: entity.lifecycleState,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      attributes: entity,
      events: entityEvents,
      decisions,
      evidence,
      connectedEntities: connected
    };
  }

  /**
   * Retrieves global chronological event timeline across all entities.
   */
  static getTimeline(limit: number = 100): any[] {
    const events = kernelDb.getAllEvents();
    // Sort descending by timestamp
    return events
      .sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  /**
   * Searches entity names, titles, and IDs across the organization.
   */
  static searchMemory(query: string): any[] {
    if (!query || query.trim() === '') return [];
    const q = query.toLowerCase();
    const entities = kernelDb.getAllEntities(1000) as any[];
    return entities.filter((e: any) => {
      const name = (e.name || e.title || e.fullName || '').toLowerCase();
      const id = e.id.toLowerCase();
      const type = e.primitiveType.toLowerCase();
      return name.includes(q) || id.includes(q) || type.includes(q);
    });
  }
}

export class DigitalTwinEngine {
  /**
   * Constructs the live topological graph of the organization from Kernel v1.0 state.
   */
  static getDigitalTwinGraph() {
    const entities = kernelDb.getAllEntities(1000) as any[];
    const nodes: any[] = [];
    const edges: any[] = [];

    entities.forEach((entity: any) => {
      nodes.push({
        id: entity.id,
        label: entity.name || entity.title || entity.id,
        type: entity.primitiveType,
        state: entity.lifecycleState,
        attributes: {
          totalCapacity: entity.totalCapacity,
          availableCapacity: entity.availableCapacity,
          budgetAmount: entity.budgetAmount,
          contractValue: entity.contractValue,
          actualValue: entity.actualValue
        }
      });

      // Build edges based on relationships
      if (entity.scopeId) {
        edges.push({
          source: entity.id,
          target: entity.scopeId,
          relation: 'SCOPES_TO'
        });
      }

      if (entity.partyIds && Array.isArray(entity.partyIds)) {
        entity.partyIds.forEach((partyId: string) => {
          edges.push({
            source: entity.id,
            target: partyId,
            relation: 'PARTY_TO'
          });
        });
      }

      if (entity.evidenceIds && Array.isArray(entity.evidenceIds)) {
        entity.evidenceIds.forEach((evId: string) => {
          edges.push({
            source: entity.id,
            target: evId,
            relation: 'BACKED_BY'
          });
        });
      }
    });

    return {
      timestamp: new Date().toISOString(),
      nodeCount: nodes.length,
      edgeCount: edges.length,
      nodes,
      edges
    };
  }
}
