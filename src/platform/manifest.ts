/**
 * CIVILIZATIONOS PLATFORM MANIFEST
 * 
 * Declarative specification defining deployments, organizations, domain packs,
 * active modules, policies, capabilities, storage drivers, and security settings.
 */

export interface OrganizationManifestSpec {
  id: string;
  name: string;
  domain: string;
  region: string;
  securityClassification: string;
  enabledModules: string[];
  enabledCapabilities: string[];
  customPolicies: string[];
}

export interface CivilizationOSManifest {
  version: string;
  environment: 'development' | 'staging' | 'production' | 'airgap';
  platformName: string;
  primaryRegion: string;
  federationEnabled: boolean;
  organizations: OrganizationManifestSpec[];
  domainPacks: string[];
  storageProvider: 'sqlite' | 'postgres' | 'mongo';
  graphDbProvider: 'embedded' | 'neo4j';
  vectorDbProvider: 'embedded' | 'qdrant' | 'milvus';
  aiProviders: Array<{
    id: string;
    type: 'gemini' | 'openai' | 'claude' | 'local';
    priority: number;
    enabled: boolean;
  }>;
  featureFlags: Record<string, boolean>;
}

export const defaultPlatformManifest: CivilizationOSManifest = {
  version: '1.0.0-phase-omega',
  environment: 'production',
  platformName: 'CivilizationOS Core Platform',
  primaryRegion: 'sovereign-us-central',
  federationEnabled: true,
  organizations: [
    {
      id: 'org-sovereign-core',
      name: 'AS Group Sovereign Enterprise',
      domain: 'SOVEREIGN_EXECUTIVE',
      region: 'sovereign-us-central',
      securityClassification: 'LEVEL_5_SOVEREIGN',
      enabledModules: [
        'mod-command-center',
        'mod-eoc',
        'mod-briefing',
        'mod-knowledge-graph',
        'mod-decisions',
        'mod-learning',
        'mod-memory',
        'mod-planning',
        'mod-orgs',
        'mod-economics',
        'mod-approvals',
        'mod-constitution',
        'mod-accordance',
        'mod-kernel',
        'mod-primitives',
        'mod-twin',
        'mod-swarm',
        'mod-execution'
      ],
      enabledCapabilities: ['*'],
      customPolicies: ['pol-kernel-immutable-boundary', 'pol-high-value-approval']
    }
  ],
  domainPacks: [
    'AEROSPACE',
    'MINING',
    'CONSTRUCTION',
    'MANUFACTURING',
    'HEALTHCARE',
    'FINANCE',
    'GOVERNMENT',
    'ENERGY',
    'LOGISTICS',
    'DEFENSE',
    'RESEARCH',
    'EDUCATION'
  ],
  storageProvider: 'sqlite',
  graphDbProvider: 'embedded',
  vectorDbProvider: 'embedded',
  aiProviders: [
    { id: 'gemini-flash', type: 'gemini', priority: 1, enabled: true },
    { id: 'local-ollama', type: 'local', priority: 2, enabled: true }
  ],
  featureFlags: {
    ENABLE_FEDERATION_SYNC: true,
    ENABLE_REALTIME_SIMULATION: true,
    STRICT_POLICY_ENFORCEMENT: true,
    ZERO_TRUST_VERIFICATION: true
  }
};

export class ManifestManager {
  private currentManifest: CivilizationOSManifest = defaultPlatformManifest;

  public getManifest(): Readonly<CivilizationOSManifest> {
    return this.currentManifest;
  }

  public updateManifest(patch: Partial<CivilizationOSManifest>): CivilizationOSManifest {
    this.currentManifest = { ...this.currentManifest, ...patch };
    return this.currentManifest;
  }
}

export const manifestManager = new ManifestManager();
