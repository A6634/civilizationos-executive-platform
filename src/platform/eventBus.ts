/**
 * CIVILIZATIONOS UNIVERSAL EVENT BUS RUNTIME
 * 
 * Decentralized event backbone supporting correlation IDs, causation IDs, trace IDs,
 * event priorities, replay, dead-letter processing, and execution audit history.
 */

export type EventPriority = 'CRITICAL' | 'HIGH' | 'NORMAL' | 'LOW';

export interface CivilizationOSEvent<T = Record<string, unknown>> {
  id: string;
  eventType: string;
  sourceModuleId: string;
  timestamp: string;
  priority: EventPriority;
  traceId: string;
  correlationId?: string;
  causationId?: string;
  payload: T;
  meta?: Record<string, unknown>;
}

export type EventListener<T = Record<string, unknown>> = (event: CivilizationOSEvent<T>) => void | Promise<void>;

export interface SubscriptionOptions {
  priorityFilter?: EventPriority[];
  sourceModuleFilter?: string;
}

export class UniversalEventBusRuntime {
  private listeners = new Map<string, Array<{ listener: EventListener; options?: SubscriptionOptions }>>();
  private eventHistory: CivilizationOSEvent[] = [];
  private deadLetterQueue: Array<{ event: CivilizationOSEvent; error: string; timestamp: string }> = [];
  private maxHistorySize = 2000;

  /**
   * Publish an event to all subscribers with tracing metadata.
   */
  public async publish<T = Record<string, unknown>>(
    eventType: string,
    sourceModuleId: string,
    payload: T,
    options?: {
      priority?: EventPriority;
      traceId?: string;
      correlationId?: string;
      causationId?: string;
      meta?: Record<string, unknown>;
    }
  ): Promise<CivilizationOSEvent<T>> {
    const event: CivilizationOSEvent<T> = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      eventType,
      sourceModuleId,
      timestamp: new Date().toISOString(),
      priority: options?.priority || 'NORMAL',
      traceId: options?.traceId || `trace-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      correlationId: options?.correlationId,
      causationId: options?.causationId,
      payload,
      meta: options?.meta
    };

    // Record in history
    this.eventHistory.push(event as CivilizationOSEvent);
    if (this.eventHistory.length > this.maxHistorySize) {
      this.eventHistory.shift();
    }

    // Notify listeners
    const subscribers = this.listeners.get(eventType) || [];
    const wildcardSubscribers = this.listeners.get('*') || [];
    const allSubscribers = [...subscribers, ...wildcardSubscribers];

    for (const sub of allSubscribers) {
      if (sub.options?.priorityFilter && !sub.options.priorityFilter.includes(event.priority)) {
        continue;
      }
      if (sub.options?.sourceModuleFilter && sub.options.sourceModuleFilter !== event.sourceModuleId) {
        continue;
      }

      try {
        await sub.listener(event as any);
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        this.deadLetterQueue.push({
          event: event as CivilizationOSEvent,
          error: errorMsg,
          timestamp: new Date().toISOString()
        });
      }
    }

    return event;
  }

  /**
   * Subscribe to a specific event type or wildcard '*'.
   */
  public subscribe<T = Record<string, unknown>>(
    eventType: string,
    listener: EventListener<T>,
    options?: SubscriptionOptions
  ): () => void {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, []);
    }
    const handlers = this.listeners.get(eventType)!;
    const entry = { listener: listener as EventListener, options };
    handlers.push(entry);

    return () => {
      const idx = handlers.indexOf(entry);
      if (idx !== -1) {
        handlers.splice(idx, 1);
      }
    };
  }

  /**
   * Replay historical events matching a filter.
   */
  public async replay(
    filter: { eventType?: string; sourceModuleId?: string; fromTimestamp?: string },
    targetListener: EventListener
  ): Promise<number> {
    const matching = this.eventHistory.filter(evt => {
      if (filter.eventType && evt.eventType !== filter.eventType) return false;
      if (filter.sourceModuleId && evt.sourceModuleId !== filter.sourceModuleId) return false;
      if (filter.fromTimestamp && new Date(evt.timestamp) < new Date(filter.fromTimestamp)) return false;
      return true;
    });

    for (const evt of matching) {
      await targetListener(evt);
    }
    return matching.length;
  }

  public getEventHistory(): ReadonlyArray<CivilizationOSEvent> {
    return this.eventHistory;
  }

  public getDeadLetterQueue(): ReadonlyArray<{ event: CivilizationOSEvent; error: string; timestamp: string }> {
    return this.deadLetterQueue;
  }

  public clearDeadLetterQueue(): void {
    this.deadLetterQueue = [];
  }
}

export const eventBus = new UniversalEventBusRuntime();
