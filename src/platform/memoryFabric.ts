/**
 * INSTITUTIONAL MEMORY FABRIC
 * 
 * Provides universal institutional memory across Semantic, Operational, Policy, Decision,
 * Knowledge, Evidence, and Conversation memory with versioning, time travel, and memory diffs.
 */

export interface MemoryRecord {
  id: string;
  type: 'semantic' | 'operational' | 'policy' | 'decision' | 'knowledge' | 'evidence' | 'conversation';
  entityId: string;
  title: string;
  content: string;
  version: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  metadata: Record<string, any>;
}

export class InstitutionalMemoryFabric {
  private records: Map<string, MemoryRecord[]> = new Map(); // entityId -> MemoryRecord versions

  public saveMemory(record: Omit<MemoryRecord, 'version' | 'createdAt' | 'updatedAt'>): MemoryRecord {
    const versions = this.records.get(record.entityId) || [];
    const newVersion = versions.length + 1;
    const now = new Date().toISOString();

    const fullRecord: MemoryRecord = {
      ...record,
      version: newVersion,
      createdAt: versions[0]?.createdAt || now,
      updatedAt: now
    };

    versions.push(fullRecord);
    this.records.set(record.entityId, versions);
    return fullRecord;
  }

  public getMemoryAtVersion(entityId: string, version: number): MemoryRecord | undefined {
    const versions = this.records.get(entityId);
    if (!versions) return undefined;
    return versions.find(v => v.version === version);
  }

  public getLatestMemory(entityId: string): MemoryRecord | undefined {
    const versions = this.records.get(entityId);
    if (!versions || versions.length === 0) return undefined;
    return versions[versions.length - 1];
  }

  public getMemoryHistory(entityId: string): MemoryRecord[] {
    return this.records.get(entityId) || [];
  }

  public diffMemoryVersions(entityId: string, versionA: number, versionB: number): { titleDiff: boolean; contentDiff: boolean } {
    const a = this.getMemoryAtVersion(entityId, versionA);
    const b = this.getMemoryAtVersion(entityId, versionB);
    if (!a || !b) throw new Error('One or both versions not found for memory diff.');
    return {
      titleDiff: a.title !== b.title,
      contentDiff: a.content !== b.content
    };
  }

  public getAllMemories(): MemoryRecord[] {
    const all: MemoryRecord[] = [];
    this.records.forEach(versions => all.push(...versions));
    return all;
  }
}

export const institutionalMemoryFabric = new InstitutionalMemoryFabric();
