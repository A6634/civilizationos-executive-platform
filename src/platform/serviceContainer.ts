/**
 * CIVILIZATIONOS UNIVERSAL SERVICE CONTAINER
 * 
 * Central dependency injection container decoupling services and enabling mock,
 * distributed, or local implementation swapping without touching downstream consumer code.
 */

export interface IPlatformService {
  serviceId: string;
  initialize?(): Promise<void>;
  dispose?(): Promise<void>;
}

export type ServiceFactory<T = unknown> = (container: PlatformServiceContainer) => T;

export class PlatformServiceContainer {
  private singletons = new Map<string, unknown>();
  private factories = new Map<string, ServiceFactory>();
  private serviceInstances = new Map<string, unknown>();

  /**
   * Register a singleton instance directly.
   */
  public registerInstance<T>(serviceId: string, instance: T): void {
    this.singletons.set(serviceId, instance);
  }

  /**
   * Register a factory function for lazy instantiation.
   */
  public registerFactory<T>(serviceId: string, factory: ServiceFactory<T>): void {
    this.factories.set(serviceId, factory);
  }

  /**
   * Resolve a service by its ID.
   */
  public resolve<T>(serviceId: string): T {
    if (this.singletons.has(serviceId)) {
      return this.singletons.get(serviceId) as T;
    }

    if (this.serviceInstances.has(serviceId)) {
      return this.serviceInstances.get(serviceId) as T;
    }

    if (this.factories.has(serviceId)) {
      const factory = this.factories.get(serviceId)!;
      const instance = factory(this);
      this.serviceInstances.set(serviceId, instance);
      return instance as T;
    }

    throw new Error(`[PlatformContainer] Service '${serviceId}' is not registered in the container.`);
  }

  /**
   * Check if a service is registered.
   */
  public hasService(serviceId: string): boolean {
    return this.singletons.has(serviceId) || this.serviceInstances.has(serviceId) || this.factories.has(serviceId);
  }

  /**
   * Reset container instances (useful for test environments).
   */
  public reset(): void {
    this.singletons.clear();
    this.factories.clear();
    this.serviceInstances.clear();
  }
}

export const platformContainer = new PlatformServiceContainer();

// Standard Service Names
export const SERVICE_KEYS = {
  KERNEL_GATEWAY: 'kernelGateway',
  GRAPH_SERVICE: 'graphService',
  MEMORY_SERVICE: 'memoryService',
  DECISION_SERVICE: 'decisionService',
  LEARNING_SERVICE: 'learningService',
  REASONING_SERVICE: 'reasoningService',
  PLANNING_SERVICE: 'planningService',
  APPROVAL_SERVICE: 'approvalService',
  TELEMETRY_SERVICE: 'telemetryService',
  ECONOMIC_SERVICE: 'economicService',
  DIGITAL_TWIN_SERVICE: 'digitalTwinService',
  SWARM_SERVICE: 'swarmService',
  WORKFLOW_SERVICE: 'workflowService',
  POLICY_SERVICE: 'policyService'
} as const;
