/**
 * RUNTIME UPGRADE MANAGER & RECOVERY ENGINE
 * 
 * Handles zero-downtime hot upgrades with governance approvals, migration scripts,
 * rollback handlers, and automated recovery policies for degraded or failed runtimes.
 */

import { runtimeLifecycleManager } from './lifecycleManager';
import { governanceFabric } from './governanceFabric';
import { eventBus } from './eventBus';

export interface UpgradePackage {
  runtimeId: string;
  targetVersion: string;
  migrationFn: () => Promise<void>;
  rollbackFn: () => Promise<void>;
  approvedBy?: string;
}

export class RuntimeUpgradeManager {
  public async upgradeRuntime(pkg: UpgradePackage): Promise<{ success: boolean; message: string }> {
    const runtime = runtimeLifecycleManager.getRuntime(pkg.runtimeId);
    if (!runtime) {
      return { success: false, message: `Runtime ${pkg.runtimeId} not found.` };
    }

    const gov = governanceFabric.evaluateGovernance({ action: 'UPGRADE_RUNTIME', runtimeId: pkg.runtimeId, valueUsd: 0 });
    if (!gov.allowed) {
      return { success: false, message: `Governance rejected upgrade: ${gov.explanation}` };
    }

    const previousVersion = runtime.version;
    runtimeLifecycleManager.setRuntimeState(pkg.runtimeId, 'UPGRADING');

    try {
      await pkg.migrationFn();
      runtime.version = pkg.targetVersion;
      runtimeLifecycleManager.setRuntimeState(pkg.runtimeId, 'ACTIVE');
      eventBus.publish('CIVILIZATION_RUNTIME_UPGRADED', 'UpgradeManager', {
        runtimeId: pkg.runtimeId,
        previousVersion,
        newVersion: pkg.targetVersion
      });
      return { success: true, message: `Successfully upgraded ${pkg.runtimeId} to ${pkg.targetVersion}.` };
    } catch (err: any) {
      // Execute rollback
      try {
        await pkg.rollbackFn();
        runtimeLifecycleManager.setRuntimeState(pkg.runtimeId, 'ACTIVE');
        return { success: false, message: `Upgrade failed (${err.message}). Successfully rolled back to ${previousVersion}.` };
      } catch (rollbackErr: any) {
        runtimeLifecycleManager.setRuntimeState(pkg.runtimeId, 'FAILED', rollbackErr.message);
        return { success: false, message: `CRITICAL: Upgrade and Rollback both failed for ${pkg.runtimeId}.` };
      }
    }
  }
}

export class RuntimeRecoveryEngine {
  public async recoverRuntime(runtimeId: string, policy: 'restart' | 'rollback' | 'disable' | 'quarantine'): Promise<{ recovered: boolean; actionTaken: string }> {
    const runtime = runtimeLifecycleManager.getRuntime(runtimeId);
    if (!runtime) {
      return { recovered: false, actionTaken: `Runtime ${runtimeId} not found.` };
    }

    runtimeLifecycleManager.setRuntimeState(runtimeId, 'RECOVERING');

    if (policy === 'restart') {
      try {
        await runtime.stop();
        await runtime.initialize();
        await runtime.start();
        runtime.health = 'HEALTHY';
        runtimeLifecycleManager.setRuntimeState(runtimeId, 'ACTIVE');
        eventBus.publish('CIVILIZATION_RUNTIME_RECOVERED', 'RecoveryEngine', { runtimeId, policy });
        return { recovered: true, actionTaken: `Restarted runtime ${runtimeId} successfully.` };
      } catch (err: any) {
        runtimeLifecycleManager.setRuntimeState(runtimeId, 'FAILED', err.message);
        return { recovered: false, actionTaken: `Restart failed for ${runtimeId}: ${err.message}` };
      }
    } else if (policy === 'disable' || policy === 'quarantine') {
      runtimeLifecycleManager.setRuntimeState(runtimeId, 'STOPPED', `Runtime quarantined by recovery policy.`);
      return { recovered: true, actionTaken: `Quarantined/Disabled runtime ${runtimeId}.` };
    }

    return { recovered: false, actionTaken: `Unsupported recovery policy '${policy}'.` };
  }
}

export const runtimeUpgradeManager = new RuntimeUpgradeManager();
export const runtimeRecoveryEngine = new RuntimeRecoveryEngine();
