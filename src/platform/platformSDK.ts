/**
 * PLATFORM SDK
 * 
 * Programmatic SDK exposing TypeScript & REST helpers for domain packs,
 * capabilities, AI agents, workflows, and modules to interact with CivilizationOS.
 */

import { controlPlane } from './controlPlane';
import { runtimeMetaModelEngine } from './metaModel';
import { universalAPIFabric } from './apiFabric';
import { governanceFabric } from './governanceFabric';

export class CivilizationOSPlatformSDK {
  public async getHealth() {
    return controlPlane.getSystemHealth();
  }

  public getMetaModels() {
    return runtimeMetaModelEngine.getAllMetaModels();
  }

  public getAPIs() {
    return universalAPIFabric.getAllEndpoints();
  }

  public evaluateGovernance(context: Record<string, any>) {
    return governanceFabric.evaluateGovernance(context);
  }
}

export const platformSDK = new CivilizationOSPlatformSDK();
