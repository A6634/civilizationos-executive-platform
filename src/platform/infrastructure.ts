/**
 * INFRASTRUCTURE ABSTRACTION LAYER
 * 
 * Replaceable driver interfaces for Storage, Graph DB, Vector DB, Cache, Object Storage,
 * and AI Providers. Core business logic never imports raw databases directly.
 */

export interface StorageAdapter {
  query(sql: string, params?: any[]): Promise<any[]>;
  execute(sql: string, params?: any[]): Promise<{ rowsAffected: number }>;
}

export interface GraphDbAdapter {
  addNode(label: string, properties: Record<string, any>): Promise<string>;
  addEdge(sourceId: string, targetId: string, relation: string, properties?: Record<string, any>): Promise<void>;
  findNeighbors(nodeId: string): Promise<any[]>;
}

export interface VectorDbAdapter {
  upsertVector(id: string, vector: number[], metadata: Record<string, any>): Promise<void>;
  searchVector(vector: number[], limit?: number): Promise<Array<{ id: string; score: number; metadata: Record<string, any> }>>;
}

export interface CacheAdapter {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlSeconds?: number): Promise<void>;
  delete(key: string): Promise<void>;
}

export class DefaultInMemoryCache implements CacheAdapter {
  private store = new Map<string, { value: string; expiry?: number }>();

  public async get(key: string): Promise<string | null> {
    const item = this.store.get(key);
    if (!item) return null;
    if (item.expiry && Date.now() > item.expiry) {
      this.store.delete(key);
      return null;
    }
    return item.value;
  }

  public async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    const expiry = ttlSeconds ? Date.now() + ttlSeconds * 1000 : undefined;
    this.store.set(key, { value, expiry });
  }

  public async delete(key: string): Promise<void> {
    this.store.delete(key);
  }
}

export class InfrastructureContainer {
  private cache: CacheAdapter = new DefaultInMemoryCache();

  public setCacheAdapter(adapter: CacheAdapter): void {
    this.cache = adapter;
  }

  public getCacheAdapter(): CacheAdapter {
    return this.cache;
  }
}

export const infrastructureContainer = new InfrastructureContainer();
