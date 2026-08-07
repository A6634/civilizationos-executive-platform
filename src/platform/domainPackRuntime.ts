/**
 * CIVILIZATIONOS DOMAIN PACK RUNTIME
 * 
 * Modular domain pack manager decoupling specific industry logics, schemas, rules,
 * and workflows from the core CivilizationOS platform architecture.
 */

import { eventBus } from './eventBus';

export interface PackageMigration {
  version: string;
  description: string;
  upScript: string;
  downScript: string;
}

export interface DomainPackDescriptor {
  domainId: string; // e.g. AEROSPACE, MINING, HEALTHCARE, DEFENSE
  id?: string;
  name: string;
  version: string;
  publisher?: string;
  description: string;
  dependencies?: string[];
  permissions?: string[];
  capabilities?: string[];
  workflows?: string[];
  policies?: string[];
  schemas?: Record<string, any>[];
  aiBehaviors?: string[];
  commands?: string[];
  dashboards?: string[];
  migrations?: PackageMigration[];
  compatibility?: string;
  enabled?: boolean;
  installed?: boolean;
  signature?: string;
  customEntityTypes?: string[];
  customPolicies?: string[];
  customWorkflows?: string[];
  customMetrics?: string[];
}

export class DomainPackRuntimeEngine {
  private registeredPacks = new Map<string, DomainPackDescriptor>();
  private packageHistory = new Map<string, DomainPackDescriptor[]>();

  constructor() {
    this.bootstrapStandardDomainPacks();
  }

  public registerDomainPack(pack: DomainPackDescriptor): void {
    const pId = pack.id || `pack-${pack.domainId.toLowerCase()}`;
    const fullPack: DomainPackDescriptor = {
      id: pId,
      publisher: pack.publisher || 'CivilizationOS Core',
      dependencies: pack.dependencies || [],
      permissions: pack.permissions || ['read:domain', 'execute:domain'],
      capabilities: pack.capabilities || pack.customMetrics || [],
      workflows: pack.workflows || pack.customWorkflows || [],
      policies: pack.policies || pack.customPolicies || [],
      schemas: pack.schemas || [],
      aiBehaviors: pack.aiBehaviors || ['autonomous-domain-reasoning'],
      commands: pack.commands || ['cmd:domain-sync'],
      dashboards: pack.dashboards || ['dash-domain-control'],
      migrations: pack.migrations || [{ version: pack.version, description: 'Initial schema setup', upScript: 'CREATE TABLE IF NOT EXISTS domain_data()', downScript: 'DROP TABLE IF EXISTS domain_data' }],
      compatibility: pack.compatibility || '>=1.0.0',
      enabled: pack.enabled !== undefined ? pack.enabled : true,
      installed: pack.installed !== undefined ? pack.installed : true,
      signature: pack.signature || `sig-sha256-${pId}-v${pack.version}-verified`,
      ...pack
    };

    this.registeredPacks.set(pack.domainId, fullPack);
    if (!this.packageHistory.has(pack.domainId)) {
      this.packageHistory.set(pack.domainId, []);
    }
    this.packageHistory.get(pack.domainId)!.push({ ...fullPack });

    eventBus.publish('DomainPackRegistered', 'DomainPackRuntime', { domainId: pack.domainId, name: pack.name, version: pack.version });
  }

  public getDomainPack(domainId: string): DomainPackDescriptor | undefined {
    return this.registeredPacks.get(domainId);
  }

  public getAllDomainPacks(): DomainPackDescriptor[] {
    return Array.from(this.registeredPacks.values());
  }

  public installPackage(pack: DomainPackDescriptor): { success: boolean; message: string } {
    const verified = this.verifyPackage(pack);
    if (!verified.valid) {
      return { success: false, message: `Package verification failed: ${verified.reason}` };
    }
    const depResult = this.resolveDependencies(pack);
    if (!depResult.resolved) {
      return { success: false, message: `Dependency resolution error: Missing ${depResult.missing.join(', ')}` };
    }
    pack.installed = true;
    pack.enabled = true;
    this.registerDomainPack(pack);
    return { success: true, message: `Installed package ${pack.name} v${pack.version}` };
  }

  public uninstallPackage(domainId: string): { success: boolean; message: string } {
    const pack = this.registeredPacks.get(domainId);
    if (!pack) return { success: false, message: `Domain Pack ${domainId} not found.` };
    pack.installed = false;
    pack.enabled = false;
    return { success: true, message: `Uninstalled package ${pack.name}` };
  }

  public enablePackage(domainId: string): { success: boolean; message: string } {
    const pack = this.registeredPacks.get(domainId);
    if (!pack) return { success: false, message: `Domain Pack ${domainId} not found.` };
    pack.enabled = true;
    return { success: true, message: `Enabled package ${pack.name}` };
  }

  public disablePackage(domainId: string): { success: boolean; message: string } {
    const pack = this.registeredPacks.get(domainId);
    if (!pack) return { success: false, message: `Domain Pack ${domainId} not found.` };
    pack.enabled = false;
    return { success: true, message: `Disabled package ${pack.name}` };
  }

  public updatePackage(domainId: string, updatedPack: DomainPackDescriptor): { success: boolean; message: string } {
    const current = this.registeredPacks.get(domainId);
    if (!current) return { success: false, message: `Domain Pack ${domainId} not found.` };
    this.registerDomainPack(updatedPack);
    return { success: true, message: `Updated package ${domainId} from v${current.version} to v${updatedPack.version}` };
  }

  public rollbackPackage(domainId: string): { success: boolean; message: string } {
    const history = this.packageHistory.get(domainId);
    if (!history || history.length < 2) {
      return { success: false, message: `No previous version found to rollback for ${domainId}` };
    }
    history.pop(); // discard current
    const previous = history[history.length - 1];
    this.registeredPacks.set(domainId, { ...previous });
    return { success: true, message: `Rolled back ${domainId} to version ${previous.version}` };
  }

  public verifyPackage(pack: DomainPackDescriptor): { valid: boolean; reason?: string } {
    if (!pack.name || !pack.version) return { valid: false, reason: 'Missing name or version' };
    if (pack.signature && !pack.signature.startsWith('sig-sha256-')) {
      return { valid: false, reason: 'Invalid signature structure' };
    }
    return { valid: true };
  }

  public resolveDependencies(pack: DomainPackDescriptor): { resolved: boolean; missing: string[] } {
    if (!pack.dependencies || pack.dependencies.length === 0) return { resolved: true, missing: [] };
    const missing: string[] = [];
    for (const dep of pack.dependencies) {
      const exists = Array.from(this.registeredPacks.values()).some(p => p.id === dep || p.domainId === dep);
      if (!exists) missing.push(dep);
    }
    return { resolved: missing.length === 0, missing };
  }

  private bootstrapStandardDomainPacks(): void {
    const packs: DomainPackDescriptor[] = [
      {
        domainId: 'AEROSPACE',
        name: 'Aerospace & Launch Enclave',
        version: '1.0.0',
        description: 'Orbital payloads, propulsion telemetry, launchpad safety invariants',
        customEntityTypes: ['Payload', 'LaunchVehicle', 'TelemetryStream'],
        customPolicies: ['pol-launch-safety-threshold'],
        customWorkflows: ['wf-prelaunch-checklist'],
        customMetrics: ['FuelPressurePsi', 'TrajectoryVariance']
      },
      {
        domainId: 'MINING',
        name: 'Autonomous Mining Enclave',
        version: '1.0.0',
        description: 'Heavy haul fleet dispatch, environmental compliance, ore quality tracking',
        customEntityTypes: ['HaulTruck', 'PitSection', 'AssayReport'],
        customPolicies: ['pol-environmental-containment'],
        customWorkflows: ['wf-haul-dispatch-optimization'],
        customMetrics: ['TonnageExtracted', 'FleetIdleTime']
      },
      {
        domainId: 'CONSTRUCTION',
        name: 'Infrastructure Construction Enclave',
        version: '1.0.0',
        description: 'Site safety, material chain-of-custody, subcontractor retainage',
        customEntityTypes: ['SitePlan', 'Subcontractor', 'SafetyAudit'],
        customPolicies: ['pol-site-safety-zero-tolerance'],
        customWorkflows: ['wf-subcontractor-payout-gate'],
        customMetrics: ['SiteIncidents', 'RetainageHeld']
      },
      {
        domainId: 'MANUFACTURING',
        name: 'Advanced Manufacturing Enclave',
        version: '1.0.0',
        description: 'CNC cells, cleanrooms, automated assembly yields',
        customEntityTypes: ['AssemblyCell', 'BillOfMaterials', 'QualityInspection'],
        customPolicies: ['pol-zero-defect-quality-standard'],
        customWorkflows: ['wf-automated-recalibration'],
        customMetrics: ['YieldPercentage', 'CellDowntimeSec']
      },
      {
        domainId: 'HEALTHCARE',
        name: 'Healthcare & Life Sciences Enclave',
        version: '1.0.0',
        description: 'Clinical infrastructure, HIPAA compliance, patient safety gates',
        customEntityTypes: ['ClinicalTrial', 'SurgicalSuite', 'BiomedicalAsset'],
        customPolicies: ['pol-patient-data-airgap'],
        customWorkflows: ['wf-clinical-trial-protocol'],
        customMetrics: ['SuiteOccupancyRate', 'TrialAdherenceIndex']
      },
      {
        domainId: 'FINANCE',
        name: 'Capital & Treasury Enclave',
        version: '1.0.0',
        description: 'Liquidity pools, reserve management, double-entry audit trails',
        customEntityTypes: ['LiquidityPool', 'TreasuryBond', 'AuditRecord'],
        customPolicies: ['pol-capital-reserve-ratio'],
        customWorkflows: ['wf-institutional-transfer-signoff'],
        customMetrics: ['CapitalReserveRatio', 'DailyTransactionVolume']
      },
      {
        domainId: 'GOVERNMENT',
        name: 'Public Administration & Civic Enclave',
        version: '1.0.0',
        description: 'Civic infrastructure, public registries, regulatory compliance',
        customEntityTypes: ['MunicipalGrid', 'PublicRegistry', 'Ordinance'],
        customPolicies: ['pol-public-transparency-audit'],
        customWorkflows: ['wf-public-tender-approval'],
        customMetrics: ['CivicUptimeIndex', 'PublicServiceLatency']
      },
      {
        domainId: 'ENERGY',
        name: 'Power Grid & Clean Energy Enclave',
        version: '1.0.0',
        description: 'Grid frequency synchronization, renewable generation dispatch',
        customEntityTypes: ['Substation', 'SolarArray', 'TurbineBank'],
        customPolicies: ['pol-grid-frequency-stability'],
        customWorkflows: ['wf-grid-load-balancing'],
        customMetrics: ['GridFrequencyHz', 'RenewableRatio']
      },
      {
        domainId: 'LOGISTICS',
        name: 'Global Supply Chain & Intermodal Enclave',
        version: '1.0.0',
        description: 'Intermodal dispatch, container tracking, port transit bottlenecking',
        customEntityTypes: ['FreightFleet', 'IntermodalTerminal', 'Waybill'],
        customPolicies: ['pol-route-invariant-custody'],
        customWorkflows: ['wf-customs-clearance-loop'],
        customMetrics: ['TransitDelayHours', 'TerminalThroughput']
      },
      {
        domainId: 'DEFENSE',
        name: 'Strategic Defense & Security Enclave',
        version: '1.0.0',
        description: 'Airgap hardware networks, encrypted mesh nodes, radar arrays',
        customEntityTypes: ['RadarArray', 'EncryptedNode', 'SecurityPerimeter'],
        customPolicies: ['pol-strict-airgap-isolation'],
        customWorkflows: ['wf-threat-level-escalation'],
        customMetrics: ['NodeIntegrityIndex', 'PerimeterEvents']
      },
      {
        domainId: 'RESEARCH',
        name: 'Scientific Research & Supercomputing Enclave',
        version: '1.0.0',
        description: 'Exascale clusters, quantum physics rigs, peer-review data',
        customEntityTypes: ['HpcCluster', 'ExperimentalRig', 'DatasetArchive'],
        customPolicies: ['pol-peer-review-reproducibility'],
        customWorkflows: ['wf-compute-job-scheduling'],
        customMetrics: ['ClusterFlopsUtilized', 'DatasetReplications']
      },
      {
        domainId: 'EDUCATION',
        name: 'Institutional Education & Training Enclave',
        version: '1.0.0',
        description: 'Academic infrastructure, certification registries, learning simulators',
        customEntityTypes: ['CurriculumModule', 'CertificationRegistry', 'SimulatorLab'],
        customPolicies: ['pol-academic-integrity-standard'],
        customWorkflows: ['wf-certification-issuance'],
        customMetrics: ['StudentMasteryIndex', 'LabUtilization']
      }
    ];

    for (const p of packs) {
      this.registerDomainPack(p);
    }
  }
}

export const domainPackRuntimeEngine = new DomainPackRuntimeEngine();
