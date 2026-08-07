import fs from 'node:fs';
import { AnyKernelEntity, Event } from './primitives';

// Safely attempt to load node:sqlite
let DatabaseSyncClass: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const sqlite = require('node:sqlite');
  DatabaseSyncClass = sqlite.DatabaseSync;
} catch {
  DatabaseSyncClass = null;
}

export class KernelDatabase {
  private db: any = null;
  private isFallback: boolean = false;

  // In-memory fallback stores
  private entitiesMap = new Map<string, AnyKernelEntity>();
  private eventLedger: Event[] = [];
  private fallbackFilePath: string | null = null;

  constructor(dbPath: string = ':memory:') {
    if (DatabaseSyncClass) {
      try {
        this.db = new DatabaseSyncClass(dbPath);
        if (dbPath !== ':memory:') {
          try {
            this.db.exec('PRAGMA journal_mode = WAL;');
            this.db.exec('PRAGMA synchronous = NORMAL;');
          } catch {
            // Safe fallback if WAL mode is unsupported on container filesystem
          }
        }
        this.initTables();
        return;
      } catch (e) {
        console.warn('[KernelDatabase] Failed to initialize node:sqlite at', dbPath, ':', e);
        if (this.db) {
          try { this.db.close(); } catch {}
          this.db = null;
        }
      }

      // Try in-memory SQLite if file SQLite failed
      if (dbPath !== ':memory:') {
        try {
          console.warn('[KernelDatabase] Attempting in-memory node:sqlite fallback...');
          this.db = new DatabaseSyncClass(':memory:');
          this.initTables();
          return;
        } catch (e) {
          console.warn('[KernelDatabase] In-memory node:sqlite fallback failed:', e);
          if (this.db) {
            try { this.db.close(); } catch {}
            this.db = null;
          }
        }
      }
    }

    // Pure memory / JSON store fallback mode when node:sqlite is unavailable or failed
    this.isFallback = true;
    this.db = null;
    if (dbPath !== ':memory:') {
      this.fallbackFilePath = dbPath.endsWith('.json') ? dbPath : `${dbPath}.json`;
      this.loadFallbackFile();
    }
  }

  private initTables(): void {
    if (!this.db) return;
    // Table 1: Entity Storage
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS entities (
        id TEXT PRIMARY KEY,
        primitive_type TEXT NOT NULL,
        lifecycle_state TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        data TEXT NOT NULL
      );
    `);

    // Table 2: Append-Only Event Ledger (P09 Event log)
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS event_ledger (
        sequence_number INTEGER PRIMARY KEY AUTOINCREMENT,
        id TEXT UNIQUE NOT NULL,
        event_type TEXT NOT NULL,
        target_entity_id TEXT NOT NULL,
        target_entity_type TEXT NOT NULL,
        actor_person_id TEXT,
        payload TEXT NOT NULL,
        timestamp TEXT NOT NULL
      );
    `);
  }

  private loadFallbackFile(): void {
    if (!this.fallbackFilePath) return;
    try {
      if (fs.existsSync(this.fallbackFilePath)) {
        const raw = fs.readFileSync(this.fallbackFilePath, 'utf8');
        const data = JSON.parse(raw);
        if (data.entities && Array.isArray(data.entities)) {
          for (const ent of data.entities) {
            this.entitiesMap.set(ent.id, ent);
          }
        }
        if (data.events && Array.isArray(data.events)) {
          this.eventLedger = data.events;
        }
      }
    } catch (e) {
      console.warn('[KernelDatabase] Error loading fallback file:', e);
    }
  }

  private saveFallbackFile(): void {
    if (!this.fallbackFilePath) return;
    try {
      const data = {
        entities: Array.from(this.entitiesMap.values()),
        events: this.eventLedger
      };
      fs.writeFileSync(this.fallbackFilePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (e) {
      console.warn('[KernelDatabase] Error saving fallback file:', e);
    }
  }

  public getRawDb(): any {
    return this.db;
  }

  public getEntity<T extends AnyKernelEntity = AnyKernelEntity>(id: string): T | null {
    if (!this.isFallback && this.db) {
      const stmt = this.db.prepare('SELECT data FROM entities WHERE id = ?');
      const result = stmt.get(id) as { data: string } | undefined;
      if (!result) return null;
      return JSON.parse(result.data) as T;
    }

    const ent = this.entitiesMap.get(id);
    return ent ? (JSON.parse(JSON.stringify(ent)) as T) : null;
  }

  public getAllEntities(limit: number = 50): AnyKernelEntity[] {
    if (!this.isFallback && this.db) {
      const stmt = this.db.prepare('SELECT data FROM entities ORDER BY created_at DESC LIMIT ?');
      const rows = stmt.all(limit) as Array<{ data: string }>;
      return rows.map((r) => JSON.parse(r.data));
    }

    const all = Array.from(this.entitiesMap.values());
    all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return all.slice(0, limit).map((ent) => JSON.parse(JSON.stringify(ent)));
  }

  public saveEntity(entity: AnyKernelEntity): void {
    if (!this.isFallback && this.db) {
      const stmt = this.db.prepare(`
        INSERT INTO entities (id, primitive_type, lifecycle_state, created_at, updated_at, data)
        VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          lifecycle_state = excluded.lifecycle_state,
          updated_at = excluded.updated_at,
          data = excluded.data
      `);
      stmt.run(
        entity.id,
        entity.primitiveType,
        entity.lifecycleState,
        entity.createdAt,
        entity.updatedAt,
        JSON.stringify(entity)
      );
      return;
    }

    this.entitiesMap.set(entity.id, JSON.parse(JSON.stringify(entity)));
    this.saveFallbackFile();
  }

  public appendEvent(event: Event): void {
    if (!this.isFallback && this.db) {
      const stmt = this.db.prepare(`
        INSERT INTO event_ledger (id, event_type, target_entity_id, target_entity_type, actor_person_id, payload, timestamp)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      stmt.run(
        event.id,
        event.eventType,
        event.targetEntityId,
        event.targetEntityType,
        event.actorPersonId ?? null,
        JSON.stringify(event.payload),
        event.timestamp
      );
      return;
    }

    this.eventLedger.push(JSON.parse(JSON.stringify(event)));
    this.saveFallbackFile();
  }

  public getEventsForEntity(targetEntityId: string): Event[] {
    if (!this.isFallback && this.db) {
      const stmt = this.db.prepare(`
        SELECT id, event_type, target_entity_id, target_entity_type, actor_person_id, payload, timestamp
        FROM event_ledger
        WHERE target_entity_id = ?
        ORDER BY sequence_number ASC
      `);
      const rows = stmt.all(targetEntityId) as Array<{
        id: string;
        event_type: string;
        target_entity_id: string;
        target_entity_type: string;
        actor_person_id: string | null;
        payload: string;
        timestamp: string;
      }>;

      return rows.map((row) => ({
        id: row.id,
        primitiveType: 'Event',
        lifecycleState: 'active',
        createdAt: row.timestamp,
        updatedAt: row.timestamp,
        eventType: row.event_type,
        targetEntityId: row.target_entity_id,
        targetEntityType: row.target_entity_type as any,
        actorPersonId: row.actor_person_id ?? undefined,
        payload: JSON.parse(row.payload),
        timestamp: row.timestamp,
      }));
    }

    return this.eventLedger
      .filter((e) => e.targetEntityId === targetEntityId)
      .map((e) => JSON.parse(JSON.stringify(e)));
  }

  public getAllEvents(): Event[] {
    if (!this.isFallback && this.db) {
      const stmt = this.db.prepare(`
        SELECT id, event_type, target_entity_id, target_entity_type, actor_person_id, payload, timestamp
        FROM event_ledger
        ORDER BY sequence_number ASC
      `);
      const rows = stmt.all() as Array<{
        id: string;
        event_type: string;
        target_entity_id: string;
        target_entity_type: string;
        actor_person_id: string | null;
        payload: string;
        timestamp: string;
      }>;

      return rows.map((row) => ({
        id: row.id,
        primitiveType: 'Event',
        lifecycleState: 'active',
        createdAt: row.timestamp,
        updatedAt: row.timestamp,
        eventType: row.event_type,
        targetEntityId: row.target_entity_id,
        targetEntityType: row.target_entity_type as any,
        actorPersonId: row.actor_person_id ?? undefined,
        payload: JSON.parse(row.payload),
        timestamp: row.timestamp,
      }));
    }

    return this.eventLedger.map((e) => JSON.parse(JSON.stringify(e)));
  }

  public runInTransaction<T>(fn: () => T): T {
    if (!this.isFallback && this.db) {
      this.db.exec('BEGIN TRANSACTION');
      try {
        const result = fn();
        this.db.exec('COMMIT');
        return result;
      } catch (err) {
        this.db.exec('ROLLBACK');
        throw err;
      }
    }

    return fn();
  }

  public close(): void {
    if (!this.isFallback && this.db) {
      this.db.close();
    }
  }
}
