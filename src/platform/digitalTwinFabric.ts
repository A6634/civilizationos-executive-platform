/**
 * INSTITUTIONAL DIGITAL TWIN FABRIC
 * 
 * Synchronized live virtual model of the enterprise containing People, Resources,
 * Projects, Programs, Capabilities, Processes, Policies, Knowledge, Contracts,
 * Assets, Budgets, Events, Objectives, Risks, Opportunities, and Relationships.
 */

export interface DigitalTwinEntity {
  id: string;
  category: 'PERSON' | 'RESOURCE' | 'PROJECT' | 'PROGRAM' | 'CAPABILITY' | 
            'PROCESS' | 'POLICY' | 'KNOWLEDGE' | 'CONTRACT' | 'ASSET' | 
            'BUDGET' | 'OBJECTIVE' | 'RISK' | 'OPPORTUNITY';
  name: string;
  status: 'OPTIMAL' | 'STRESSED' | 'AT_RISK' | 'CRITICAL';
  attributes: Record<string, any>;
  relationships: Array<{
    targetId: string;
    relationType: string;
    weight: number;
  }>;
  lastSyncAt: string;
}

export class InstitutionalDigitalTwinFabric {
  private entities = new Map<string, DigitalTwinEntity>();

  constructor() {
    this.seedDigitalTwin();
  }

  private seedDigitalTwin(): void {
    const defaultEntities: DigitalTwinEntity[] = [
      {
        id: 'twin-proj-sovereign-core',
        category: 'PROJECT',
        name: 'CivilizationOS Phase Ω Runtime Engine',
        status: 'OPTIMAL',
        attributes: { completionPct: 98, budgetAllocatedUsd: 1200000 },
        relationships: [
          { targetId: 'twin-asset-kernel-engine', relationType: 'DEPENDS_ON', weight: 1.0 }
        ],
        lastSyncAt: new Date().toISOString()
      },
      {
        id: 'twin-asset-kernel-engine',
        category: 'ASSET',
        name: 'CivilizationOS Immutable Kernel Gateway',
        status: 'OPTIMAL',
        attributes: { uptimePct: 100, invariantViolations: 0 },
        relationships: [],
        lastSyncAt: new Date().toISOString()
      }
    ];

    defaultEntities.forEach(e => this.entities.set(e.id, e));
  }

  public upsertEntity(entity: DigitalTwinEntity): void {
    this.entities.set(entity.id, { ...entity, lastSyncAt: new Date().toISOString() });
  }

  public getEntity(id: string): DigitalTwinEntity | undefined {
    return this.entities.get(id);
  }

  public getEntitiesByCategory(category: DigitalTwinEntity['category']): DigitalTwinEntity[] {
    return Array.from(this.entities.values()).filter(e => e.category === category);
  }

  public getAllEntities(): DigitalTwinEntity[] {
    return Array.from(this.entities.values());
  }

  public simulateImpact(targetId: string, deltaAttributes: Record<string, any>): { affectedEntitiesCount: number; predictedSystemRisk: number } {
    const entity = this.entities.get(targetId);
    if (!entity) {
      return { affectedEntitiesCount: 0, predictedSystemRisk: 0 };
    }
    const rels = entity.relationships.length;
    return {
      affectedEntitiesCount: rels + 1,
      predictedSystemRisk: rels > 3 ? 0.45 : 0.08
    };
  }
}

export const institutionalDigitalTwinFabric = new InstitutionalDigitalTwinFabric();
