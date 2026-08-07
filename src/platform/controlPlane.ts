/**
 * CIVILIZATIONOS CONTROL PLANE
 * 
 * Central management plane responsible for Platform Lifecycle, Organizations,
 * Federation, Infrastructure, AI Providers, Security, Health Monitoring, and Deployments.
 */

import { manifestManager } from './manifest';
import { runtimeDependencyGraph } from './dependencyGraph';
import { universalConfigEngine } from './configEngine';
import { civilizationMarketplace } from './marketplace';
import { domainSDK, organizationSDK } from './domainSDK';
import { federationRuntime } from './federation';
import { executionFabric } from './executionFabric';
import { observabilityPlatform } from './observability';
import { governanceFabric } from './governanceFabric';
import { securityFabric } from './securityFabric';
import { multiModelAIOrchestrator } from './aiOrchestrator';

export interface SystemHealthReport {
  status: 'HEALTHY' | 'DEGRADED' | 'CRITICAL';
  manifestVersion: string;
  activeModulesCount: number;
  registeredOrganizationsCount: number;
  federationRelationshipsCount: number;
  pendingJobsCount: number;
  dependencyTopologyValid: boolean;
  missingDependencies: string[];
  timestamp: string;
}

export class CivilizationOSControlPlane {
  public getSystemHealth(): SystemHealthReport {
    const topoValidation = runtimeDependencyGraph.validateTopology();
    const manifest = manifestManager.getManifest();
    const orgs = organizationSDK.getAllOrganizations();
    const trusts = federationRuntime.getTrustRelationships('org-as-group');
    const jobs = executionFabric.getAllJobs().filter(j => j.status === 'PENDING' || j.status === 'RUNNING');

    return {
      status: topoValidation.valid ? 'HEALTHY' : 'DEGRADED',
      manifestVersion: manifest.version,
      activeModulesCount: manifest.organizations[0]?.enabledModules.length || 0,
      registeredOrganizationsCount: orgs.length,
      federationRelationshipsCount: trusts.length,
      pendingJobsCount: jobs.length,
      dependencyTopologyValid: topoValidation.valid,
      missingDependencies: topoValidation.missingDependencies,
      timestamp: new Date().toISOString()
    };
  }
}

export const controlPlane = new CivilizationOSControlPlane();
