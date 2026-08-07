/**
 * CIVILIZATIONOS RUNTIME META-MODEL
 * 
 * Unified declarative metadata representation for Organizations, Modules,
 * Capabilities, Policies, Commands, Events, Permissions, Workflows, Services,
 * Menus, AI Agents, Models, Storage, Vector Stores, Graphs, Auth, and Telemetry.
 */

export interface MetaSchemaAttribute {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array' | 'reference';
  required: boolean;
  description: string;
  defaultValue?: any;
}

export interface MetaModelDefinition {
  id: string;
  kind: 'Organization' | 'Module' | 'Capability' | 'Policy' | 'Command' | 'Event' | 
        'Permission' | 'Workflow' | 'Service' | 'Menu' | 'Agent' | 'Model' | 
        'Storage' | 'VectorStore' | 'Graph' | 'Auth' | 'Telemetry';
  name: string;
  version: string;
  description: string;
  attributes: MetaSchemaAttribute[];
  relations: Array<{
    relationType: 'DEPENDS_ON' | 'CONTAINS' | 'EXECUTES' | 'ENFORCES' | 'PRODUCES' | 'CONSUMES';
    targetKind: string;
    targetId: string;
  }>;
  metadata: Record<string, any>;
}

export class RuntimeMetaModelEngine {
  private metaModels = new Map<string, MetaModelDefinition>();

  public registerMetaModel(def: MetaModelDefinition): void {
    this.metaModels.set(def.id, def);
  }

  public getMetaModel(id: string): MetaModelDefinition | undefined {
    return this.metaModels.get(id);
  }

  public getMetaModelsByKind(kind: MetaModelDefinition['kind']): MetaModelDefinition[] {
    return Array.from(this.metaModels.values()).filter(m => m.kind === kind);
  }

  public getAllMetaModels(): MetaModelDefinition[] {
    return Array.from(this.metaModels.values());
  }
}

export const runtimeMetaModelEngine = new RuntimeMetaModelEngine();
