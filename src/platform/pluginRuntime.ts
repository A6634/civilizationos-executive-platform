/**
 * CIVILIZATIONOS PLUGIN RUNTIME ENGINE
 * 
 * Plugin host engine enabling external capabilities, workflows, policies,
 * and modules to dynamically register into the Platform Registry at runtime.
 */

import { PluginDescriptor, platformRegistry } from '../canonical/platformRegistry';
import { eventBus } from './eventBus';

export interface ICivilizationOSPlugin {
  descriptor: PluginDescriptor;
  onLoad(): Promise<void>;
  onUnload(): Promise<void>;
}

export class PluginRuntimeEngine {
  private activePlugins = new Map<string, ICivilizationOSPlugin>();

  public async loadPlugin(plugin: ICivilizationOSPlugin): Promise<void> {
    platformRegistry.registerPlugin(plugin.descriptor);
    await plugin.onLoad();
    this.activePlugins.set(plugin.descriptor.id, plugin);

    await eventBus.publish('PluginLoaded', 'PluginRuntime', {
      pluginId: plugin.descriptor.id,
      name: plugin.descriptor.name,
      targetDomain: plugin.descriptor.targetDomain
    });
  }

  public async unloadPlugin(pluginId: string): Promise<void> {
    const plugin = this.activePlugins.get(pluginId);
    if (plugin) {
      await plugin.onUnload();
      this.activePlugins.delete(pluginId);
      await eventBus.publish('PluginUnloaded', 'PluginRuntime', { pluginId });
    }
  }

  public getLoadedPlugins(): ICivilizationOSPlugin[] {
    return Array.from(this.activePlugins.values());
  }

  public getAllPlugins(): PluginDescriptor[] {
    return Array.from(this.activePlugins.values()).map(p => p.descriptor);
  }
}

export const pluginRuntimeEngine = new PluginRuntimeEngine();
