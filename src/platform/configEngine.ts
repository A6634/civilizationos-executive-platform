/**
 * UNIVERSAL CONFIGURATION ENGINE
 * 
 * Replaces hardcoded constants, enums, switches, and arrays with runtime configuration.
 * Supports JSON, Environment, and dynamic hot reload.
 */

export type DeploymentProfileType =
  | 'LOCAL_DEV'
  | 'SINGLE_ORG'
  | 'ENTERPRISE'
  | 'AIR_GAPPED'
  | 'GOVERNMENT'
  | 'DEFENSE'
  | 'EDGE'
  | 'CLOUD'
  | 'HYBRID';

export interface DeploymentProfileConfig {
  profileType: DeploymentProfileType;
  profileName: string;
  allowExternalInternet: boolean;
  allowPublicCloudAI: boolean;
  multiTenantEnabled: boolean;
  federationEnabled: boolean;
  airgapStrictLevel: 'NONE' | 'LOGICAL' | 'PHYSICAL_STRICT';
  telemetryExportMode: 'LOCAL_ONLY' | 'FEDERATED_SECURE' | 'PUBLIC_CLOUD';
  securityEnforcementLevel: 'DEV' | 'ENTERPRISE' | 'STATUTORY_DEFENSE';
  metadata: Record<string, any>;
}

export class UniversalConfigEngine {
  private configStore: Map<string, any> = new Map();
  private subscribers: Map<string, Set<(val: any) => void>> = new Map();
  private activeProfile: DeploymentProfileConfig;

  constructor() {
    this.activeProfile = this.createDefaultProfile('ENTERPRISE');
    this.loadFromEnvironment();
  }

  private loadFromEnvironment(): void {
    if (typeof process !== 'undefined' && process.env) {
      Object.keys(process.env).forEach(key => {
        this.configStore.set(`env.${key}`, process.env[key]);
      });
      if (process.env.DEPLOYMENT_PROFILE) {
        this.setDeploymentProfile(process.env.DEPLOYMENT_PROFILE as DeploymentProfileType);
      }
    }
  }

  public setDeploymentProfile(type: DeploymentProfileType): DeploymentProfileConfig {
    this.activeProfile = this.createDefaultProfile(type);
    this.set('deployment.profile', this.activeProfile);
    return this.activeProfile;
  }

  public getActiveDeploymentProfile(): DeploymentProfileConfig {
    return this.activeProfile;
  }

  public createDefaultProfile(type: DeploymentProfileType): DeploymentProfileConfig {
    switch (type) {
      case 'LOCAL_DEV':
        return {
          profileType: 'LOCAL_DEV',
          profileName: 'Local Developer Workstation',
          allowExternalInternet: true,
          allowPublicCloudAI: true,
          multiTenantEnabled: false,
          federationEnabled: false,
          airgapStrictLevel: 'NONE',
          telemetryExportMode: 'LOCAL_ONLY',
          securityEnforcementLevel: 'DEV',
          metadata: { env: 'development' }
        };
      case 'SINGLE_ORG':
        return {
          profileType: 'SINGLE_ORG',
          profileName: 'Single Organization Deployment',
          allowExternalInternet: true,
          allowPublicCloudAI: true,
          multiTenantEnabled: false,
          federationEnabled: false,
          airgapStrictLevel: 'NONE',
          telemetryExportMode: 'LOCAL_ONLY',
          securityEnforcementLevel: 'ENTERPRISE',
          metadata: { env: 'single-org' }
        };
      case 'AIR_GAPPED':
        return {
          profileType: 'AIR_GAPPED',
          profileName: 'Air-Gapped Sovereign Infrastructure',
          allowExternalInternet: false,
          allowPublicCloudAI: false,
          multiTenantEnabled: true,
          federationEnabled: false,
          airgapStrictLevel: 'PHYSICAL_STRICT',
          telemetryExportMode: 'LOCAL_ONLY',
          securityEnforcementLevel: 'STATUTORY_DEFENSE',
          metadata: { env: 'airgap' }
        };
      case 'DEFENSE':
        return {
          profileType: 'DEFENSE',
          profileName: 'Strategic Defense Enclave',
          allowExternalInternet: false,
          allowPublicCloudAI: false,
          multiTenantEnabled: true,
          federationEnabled: true,
          airgapStrictLevel: 'PHYSICAL_STRICT',
          telemetryExportMode: 'FEDERATED_SECURE',
          securityEnforcementLevel: 'STATUTORY_DEFENSE',
          metadata: { env: 'defense-top-secret' }
        };
      case 'GOVERNMENT':
        return {
          profileType: 'GOVERNMENT',
          profileName: 'Public Administration & Government Profile',
          allowExternalInternet: true,
          allowPublicCloudAI: false,
          multiTenantEnabled: true,
          federationEnabled: true,
          airgapStrictLevel: 'LOGICAL',
          telemetryExportMode: 'FEDERATED_SECURE',
          securityEnforcementLevel: 'STATUTORY_DEFENSE',
          metadata: { env: 'gov-cloud' }
        };
      case 'EDGE':
        return {
          profileType: 'EDGE',
          profileName: 'Remote Edge Node Deployment',
          allowExternalInternet: false,
          allowPublicCloudAI: false,
          multiTenantEnabled: false,
          federationEnabled: true,
          airgapStrictLevel: 'LOGICAL',
          telemetryExportMode: 'FEDERATED_SECURE',
          securityEnforcementLevel: 'ENTERPRISE',
          metadata: { env: 'edge-scada' }
        };
      case 'HYBRID':
        return {
          profileType: 'HYBRID',
          profileName: 'Hybrid Multi-Cloud Enterprise',
          allowExternalInternet: true,
          allowPublicCloudAI: true,
          multiTenantEnabled: true,
          federationEnabled: true,
          airgapStrictLevel: 'LOGICAL',
          telemetryExportMode: 'FEDERATED_SECURE',
          securityEnforcementLevel: 'ENTERPRISE',
          metadata: { env: 'hybrid' }
        };
      case 'CLOUD':
        return {
          profileType: 'CLOUD',
          profileName: 'SaaS Cloud Multi-Tenant Deployment',
          allowExternalInternet: true,
          allowPublicCloudAI: true,
          multiTenantEnabled: true,
          federationEnabled: true,
          airgapStrictLevel: 'NONE',
          telemetryExportMode: 'PUBLIC_CLOUD',
          securityEnforcementLevel: 'ENTERPRISE',
          metadata: { env: 'production-cloud' }
        };
      case 'ENTERPRISE':
      default:
        return {
          profileType: 'ENTERPRISE',
          profileName: 'Sovereign Enterprise On-Premises',
          allowExternalInternet: true,
          allowPublicCloudAI: true,
          multiTenantEnabled: true,
          federationEnabled: true,
          airgapStrictLevel: 'LOGICAL',
          telemetryExportMode: 'FEDERATED_SECURE',
          securityEnforcementLevel: 'ENTERPRISE',
          metadata: { env: 'enterprise' }
        };
    }
  }

  public set<T>(key: string, value: T): void {
    this.configStore.set(key, value);
    const subs = this.subscribers.get(key);
    if (subs) {
      subs.forEach(cb => cb(value));
    }
  }

  public get<T>(key: string, defaultValue?: T): T {
    if (this.configStore.has(key)) {
      return this.configStore.get(key) as T;
    }
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Configuration key '${key}' not found in UniversalConfigEngine.`);
  }

  public has(key: string): boolean {
    return this.configStore.has(key);
  }

  public subscribe(key: string, callback: (val: any) => void): () => void {
    if (!this.subscribers.has(key)) {
      this.subscribers.set(key, new Set());
    }
    this.subscribers.get(key)!.add(callback);
    return () => {
      this.subscribers.get(key)?.delete(callback);
    };
  }

  public loadJson(jsonConfig: Record<string, any>): void {
    Object.entries(jsonConfig).forEach(([key, val]) => {
      this.set(key, val);
    });
  }

  public exportConfig(): Record<string, any> {
    const obj: Record<string, any> = {};
    this.configStore.forEach((val, key) => {
      obj[key] = val;
    });
    return obj;
  }
}

export const universalConfigEngine = new UniversalConfigEngine();
