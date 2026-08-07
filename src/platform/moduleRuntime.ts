/**
 * CIVILIZATIONOS UNIVERSAL MODULE RUNTIME
 * 
 * Life cycle manager for platform modules (Initialize -> Activate -> Deactivate -> Dispose -> Upgrade).
 * Converts UI-first views into hot-pluggable, event-driven runtime module objects.
 */

import { CivilizationOSModuleDescriptor, platformRegistry } from '../canonical/platformRegistry';
import { eventBus } from './eventBus';

export type ModuleLifecycleState = 'UNINITIALIZED' | 'INITIALIZED' | 'ACTIVE' | 'DEACTIVATED' | 'DISPOSED' | 'ERROR';

export interface ICivilizationOSModule {
  descriptor: CivilizationOSModuleDescriptor;
  state: ModuleLifecycleState;
  
  initialize(): Promise<void>;
  activate(): Promise<void>;
  deactivate(): Promise<void>;
  dispose(): Promise<void>;
  upgrade(targetVersion: string): Promise<void>;
  healthCheck(): Promise<{ status: 'HEALTHY' | 'DEGRADED' | 'FAILED'; details?: string }>;
}

export abstract class BaseCivilizationOSModule implements ICivilizationOSModule {
  public descriptor: CivilizationOSModuleDescriptor;
  public state: ModuleLifecycleState = 'UNINITIALIZED';

  constructor(descriptor: CivilizationOSModuleDescriptor) {
    this.descriptor = descriptor;
  }

  public async initialize(): Promise<void> {
    if (this.state !== 'UNINITIALIZED') return;
    this.state = 'INITIALIZED';
    await eventBus.publish('ModuleInitialized', 'UniversalModuleRuntime', { moduleId: this.descriptor.id });
  }

  public async activate(): Promise<void> {
    if (this.state === 'ACTIVE') return;
    this.state = 'ACTIVE';
    await eventBus.publish('ModuleActivated', 'UniversalModuleRuntime', { moduleId: this.descriptor.id });
  }

  public async deactivate(): Promise<void> {
    if (this.state !== 'ACTIVE') return;
    this.state = 'DEACTIVATED';
    await eventBus.publish('ModuleDeactivated', 'UniversalModuleRuntime', { moduleId: this.descriptor.id });
  }

  public async dispose(): Promise<void> {
    this.state = 'DISPOSED';
    await eventBus.publish('ModuleDisposed', 'UniversalModuleRuntime', { moduleId: this.descriptor.id });
  }

  public async upgrade(targetVersion: string): Promise<void> {
    const oldVersion = this.descriptor.version;
    this.descriptor.version = targetVersion;
    await eventBus.publish('ModuleUpgraded', 'UniversalModuleRuntime', { 
      moduleId: this.descriptor.id, 
      oldVersion, 
      newVersion: targetVersion 
    });
  }

  public async healthCheck(): Promise<{ status: 'HEALTHY' | 'DEGRADED' | 'FAILED'; details?: string }> {
    return { status: this.state === 'ACTIVE' ? 'HEALTHY' : 'DEGRADED', details: `Module in state: ${this.state}` };
  }
}

class StandardPluggableModule extends BaseCivilizationOSModule {}

export class UniversalModuleRuntimeEngine {
  private activeModules = new Map<string, ICivilizationOSModule>();

  constructor() {
    this.bootstrapRegisteredModules();
  }

  public bootstrapRegisteredModules(): void {
    const descriptors = platformRegistry.getAllModules();
    for (const desc of descriptors) {
      if (!this.activeModules.has(desc.id)) {
        const mod = new StandardPluggableModule(desc);
        this.activeModules.set(desc.id, mod);
      }
    }
  }

  public async initializeAll(): Promise<void> {
    for (const mod of this.activeModules.values()) {
      await mod.initialize();
      await mod.activate();
    }
  }

  public getModuleRuntime(id: string): ICivilizationOSModule | undefined {
    return this.activeModules.get(id);
  }

  public getAllActiveModules(): ICivilizationOSModule[] {
    return Array.from(this.activeModules.values());
  }

  public async registerAndLoadModule(descriptor: CivilizationOSModuleDescriptor): Promise<ICivilizationOSModule> {
    platformRegistry.registerModule(descriptor);
    const mod = new StandardPluggableModule(descriptor);
    await mod.initialize();
    await mod.activate();
    this.activeModules.set(descriptor.id, mod);
    return mod;
  }
}

export const moduleRuntimeEngine = new UniversalModuleRuntimeEngine();
