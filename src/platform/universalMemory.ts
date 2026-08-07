/**
 * UNIVERSAL MEMORY ARCHITECTURE
 * 
 * Expands memory into Semantic, Procedural, Institutional, Operational,
 * Policy, Conversation, Learning, Simulation, Decision, and Historical memory
 * with versioning, diff, lineage, importance, TTL, confidence, source, and provenance.
 */

import { institutionalMemoryFabric, MemoryRecord } from './memoryFabric';

export interface UniversalMemoryEntry {
  id: string;
  type: 'semantic' | 'procedural' | 'institutional' | 'operational' | 
        'policy' | 'conversation' | 'learning' | 'simulation' | 'decision' | 'historical';
  topic: string;
  summary: string;
  content: string;
  importance: number; // 0.0 to 1.0
  confidence: number; // 0.0 to 1.0
  provenance: {
    sourceModule: string;
    sourceAgent?: string;
    correlationId?: string;
  };
  version: number;
  ttlSeconds?: number;
  createdAt: string;
}

export class UniversalMemoryArchitecture {
  public recordMemory(entry: Omit<UniversalMemoryEntry, 'version' | 'createdAt'>): UniversalMemoryEntry {
    const memType = entry.type === 'procedural' || entry.type === 'learning' || entry.type === 'simulation' || entry.type === 'historical'
      ? 'operational'
      : entry.type;

    const saved = institutionalMemoryFabric.saveMemory({
      id: entry.id,
      entityId: entry.topic,
      type: memType as MemoryRecord['type'],
      title: entry.summary,
      content: entry.content,
      tags: [entry.type, entry.provenance.sourceModule],
      metadata: {
        importance: entry.importance,
        confidence: entry.confidence,
        provenance: entry.provenance,
        ttlSeconds: entry.ttlSeconds
      }
    });

    return {
      id: saved.id,
      type: entry.type,
      topic: saved.entityId,
      summary: saved.title,
      content: saved.content,
      importance: entry.importance,
      confidence: entry.confidence,
      provenance: entry.provenance,
      version: saved.version,
      ttlSeconds: entry.ttlSeconds,
      createdAt: saved.createdAt
    };
  }

  public queryMemory(topic: string, limit: number = 10): UniversalMemoryEntry[] {
    const history = institutionalMemoryFabric.getMemoryHistory(topic);
    return history.slice(-limit).map(mem => ({
      id: mem.id,
      type: (mem.metadata.type || 'institutional') as UniversalMemoryEntry['type'],
      topic: mem.entityId,
      summary: mem.title,
      content: mem.content,
      importance: mem.metadata.importance || 0.8,
      confidence: mem.metadata.confidence || 0.9,
      provenance: mem.metadata.provenance || { sourceModule: 'InstitutionalMemory' },
      version: mem.version,
      createdAt: mem.createdAt
    }));
  }

  public getMemoryByTypes(types: Array<UniversalMemoryEntry['type']>): UniversalMemoryEntry[] {
    const all = institutionalMemoryFabric.getAllMemories();
    return all.map(mem => ({
      id: mem.id,
      type: (mem.tags[0] || 'institutional') as UniversalMemoryEntry['type'],
      topic: mem.entityId,
      summary: mem.title,
      content: mem.content,
      importance: mem.metadata?.importance || 0.8,
      confidence: mem.metadata?.confidence || 0.9,
      provenance: mem.metadata?.provenance || { sourceModule: 'InstitutionalMemory' },
      version: mem.version,
      createdAt: mem.createdAt
    })).filter(e => types.includes(e.type));
  }
}

export const universalMemoryArchitecture = new UniversalMemoryArchitecture();

