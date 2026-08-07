/**
 * CIVILIZATIONOS PLATFORM REGISTRY
 * 
 * Central registry architecture decoupling application domains from the BraqMind Intelligence Core.
 * Provides dynamic registration for Modules, Entities, Capabilities, Workflows, Events, Policies, and Plugins.
 */

export interface CivilizationOSModuleDescriptor {
  id: string;
  name: string;
  description: string;
  layer: 'L1_DESKTOP' | 'L2_INTELLIGENCE' | 'L3_OPERATIONS' | 'L4_GOVERNANCE' | 'L5_SYSTEM';
  route: string;
  iconName: string;
  capabilities: string[];
  eventsPublished: string[];
  eventsSubscribed: string[];
  permissionsRequired: string[];
  isPluggable: boolean;
  version: string;
}

export interface UniversalEntitySchema {
  type: string;
  category: 'actor' | 'objective' | 'execution' | 'evidence' | 'governance' | 'system';
  fields: Array<{
    name: string;
    type: 'string' | 'number' | 'boolean' | 'date' | 'array' | 'object';
    required: boolean;
    description: string;
  }>;
  relations: Array<{
    targetType: string;
    cardinality: '1:1' | '1:N' | 'N:M';
    relationName: string;
  }>;
}

export interface CapabilityDescriptor {
  id: string;
  name: string;
  domain: string;
  handler: string;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
}

export interface EventDescriptor {
  eventType: string;
  description: string;
  schema: Record<string, unknown>;
  publisherModuleId: string;
}

export interface PolicyDescriptor {
  id: string;
  name: string;
  category: 'invariant' | 'governance' | 'compliance' | 'security';
  enforcementLevel: 'strict' | 'advisory' | 'approval_required';
  evaluator: string;
}

export interface PluginDescriptor {
  id: string;
  name: string;
  author: string;
  version: string;
  targetDomain: string;
  hooks: string[];
  status: 'active' | 'disabled' | 'sandboxed';
}

class CivilizationOSPlatformRegistry {
  private modules = new Map<string, CivilizationOSModuleDescriptor>();
  private entitySchemas = new Map<string, UniversalEntitySchema>();
  private capabilities = new Map<string, CapabilityDescriptor>();
  private events = new Map<string, EventDescriptor>();
  private policies = new Map<string, PolicyDescriptor>();
  private plugins = new Map<string, PluginDescriptor>();

  constructor() {
    this.bootstrapStandardModules();
    this.bootstrapStandardEntities();
  }

  // --- Module Registry Methods ---
  public registerModule(descriptor: CivilizationOSModuleDescriptor): void {
    this.modules.set(descriptor.id, descriptor);
  }

  public getModule(id: string): CivilizationOSModuleDescriptor | undefined {
    return this.modules.get(id);
  }

  public getAllModules(): CivilizationOSModuleDescriptor[] {
    return Array.from(this.modules.values());
  }

  public getModulesByLayer(layer: CivilizationOSModuleDescriptor['layer']): CivilizationOSModuleDescriptor[] {
    return this.getAllModules().filter(m => m.layer === layer);
  }

  // --- Entity Registry Methods ---
  public registerEntitySchema(schema: UniversalEntitySchema): void {
    this.entitySchemas.set(schema.type, schema);
  }

  public getEntitySchema(type: string): UniversalEntitySchema | undefined {
    return this.entitySchemas.get(type);
  }

  // --- Capability Registry Methods ---
  public registerCapability(cap: CapabilityDescriptor): void {
    this.capabilities.set(cap.id, cap);
  }

  public getAllCapabilities(): CapabilityDescriptor[] {
    return Array.from(this.capabilities.values());
  }

  // --- Event Registry Methods ---
  public registerEvent(evt: EventDescriptor): void {
    this.events.set(evt.eventType, evt);
  }

  public getAllEvents(): EventDescriptor[] {
    return Array.from(this.events.values());
  }

  // --- Policy Registry Methods ---
  public registerPolicy(policy: PolicyDescriptor): void {
    this.policies.set(policy.id, policy);
  }

  public getAllPolicies(): PolicyDescriptor[] {
    return Array.from(this.policies.values());
  }

  // --- Plugin Registry Methods ---
  public registerPlugin(plugin: PluginDescriptor): void {
    this.plugins.set(plugin.id, plugin);
  }

  public getAllPlugins(): PluginDescriptor[] {
    return Array.from(this.plugins.values());
  }

  // --- Initial Bootstrap ---
  private bootstrapStandardModules(): void {
    // Layer 1: Desktop
    this.registerModule({
      id: 'mod-command-center',
      name: 'Command Center Mission Control',
      description: 'L1 Primary Executive Desktop dashboard and telemetry control center',
      layer: 'L1_DESKTOP',
      route: '/',
      iconName: 'LayoutDashboard',
      capabilities: ['cap-dashboard-telemetry', 'cap-health-aggregation'],
      eventsPublished: ['SystemHealthRefreshed'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['EXEC_READ'],
      isPluggable: false,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-eoc',
      name: 'Executive Operating Cycle',
      description: '10-Stage continuous cycle execution engine',
      layer: 'L1_DESKTOP',
      route: '/eoc',
      iconName: 'Activity',
      capabilities: ['cap-eoc-cycle-execution'],
      eventsPublished: ['EOCStageAdvanced', 'EOCCycleCompleted'],
      eventsSubscribed: ['DecisionCreated', 'ApprovalGranted'],
      permissionsRequired: ['EXEC_WRITE'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-briefing',
      name: 'Executive Briefing Studio',
      description: 'System-wide data-derived executive intelligence briefing generator',
      layer: 'L1_DESKTOP',
      route: '/briefing',
      iconName: 'FileText',
      capabilities: ['cap-briefing-derivation'],
      eventsPublished: ['BriefingGenerated'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['EXEC_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    // Layer 2: Intelligence Core
    this.registerModule({
      id: 'mod-knowledge-graph',
      name: 'Knowledge Graph Studio',
      description: 'Operational multi-entity relationship graph and traversal engine',
      layer: 'L2_INTELLIGENCE',
      route: '/graph',
      iconName: 'Network',
      capabilities: ['cap-graph-traversal', 'cap-impact-analysis'],
      eventsPublished: ['GraphEdgeAdded', 'GraphNodeUpdated'],
      eventsSubscribed: ['EntityCreated', 'EntityMutated'],
      permissionsRequired: ['GRAPH_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-decisions',
      name: 'Decision Intelligence Studio',
      description: 'Systematic evidence-backed decision formulation and impact analysis',
      layer: 'L2_INTELLIGENCE',
      route: '/decisions',
      iconName: 'BrainCircuit',
      capabilities: ['cap-decision-reasoning', 'cap-evidence-validation'],
      eventsPublished: ['DecisionFormulated'],
      eventsSubscribed: ['EvidenceAdded'],
      permissionsRequired: ['DECISION_WRITE'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-learning',
      name: 'Learning & Pattern Intelligence',
      description: 'Organizational pattern extraction and learning variance engine',
      layer: 'L2_INTELLIGENCE',
      route: '/learning',
      iconName: 'Sparkles',
      capabilities: ['cap-pattern-recognition', 'cap-variance-reduction'],
      eventsPublished: ['PatternEmerged', 'PatternRetired'],
      eventsSubscribed: ['OutcomeRecorded'],
      permissionsRequired: ['LEARN_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-memory',
      name: 'Institutional Memory Browser',
      description: 'Timeline intelligence and historical execution replay browser',
      layer: 'L2_INTELLIGENCE',
      route: '/memory',
      iconName: 'Database',
      capabilities: ['cap-memory-indexing', 'cap-chronological-replay'],
      eventsPublished: ['MemoryIndexed'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['MEMORY_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    // Layer 3: Operations Studio
    this.registerModule({
      id: 'mod-planning',
      name: 'Planning Studio PMO',
      description: 'Enterprise portfolio, project, and milestone planning engine',
      layer: 'L3_OPERATIONS',
      route: '/planning',
      iconName: 'Layers',
      capabilities: ['cap-portfolio-planning', 'cap-dependency-tracking'],
      eventsPublished: ['PlanCreated', 'MilestoneUpdated'],
      eventsSubscribed: ['ProjectCreated'],
      permissionsRequired: ['PLAN_WRITE'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-orgs',
      name: 'Organization Enclaves Explorer',
      description: 'Multi-enclave organizational structure and domain configuration',
      layer: 'L3_OPERATIONS',
      route: '/orgs',
      iconName: 'Building2',
      capabilities: ['cap-enclave-management'],
      eventsPublished: ['OrganizationUpdated'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['ORG_ADMIN'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-economics',
      name: 'Sovereign Economic Ledger',
      description: 'Double-entry resource and capital allocation ledger',
      layer: 'L3_OPERATIONS',
      route: '/economics',
      iconName: 'Coins',
      capabilities: ['cap-economic-ledger', 'cap-budget-tracking'],
      eventsPublished: ['TransactionRecorded'],
      eventsSubscribed: ['ContractExecuted'],
      permissionsRequired: ['FINANCE_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    // Layer 4: Governance & Policies
    this.registerModule({
      id: 'mod-approvals',
      name: 'Approval Governance Center',
      description: 'Human approval gate validation and signature verification',
      layer: 'L4_GOVERNANCE',
      route: '/approvals',
      iconName: 'ShieldCheck',
      capabilities: ['cap-approval-gate'],
      eventsPublished: ['ApprovalGranted', 'ApprovalRejected'],
      eventsSubscribed: ['ApprovalRequested'],
      permissionsRequired: ['GOVERN_SIGN'],
      isPluggable: false,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-constitution',
      name: 'Constitution Engine',
      description: 'Non-violable organizational policy and constraint validator',
      layer: 'L4_GOVERNANCE',
      route: '/constitution',
      iconName: 'Scale',
      capabilities: ['cap-policy-evaluation'],
      eventsPublished: ['PolicyViolated'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['GOVERN_READ'],
      isPluggable: false,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-accordance',
      name: 'Accordance Protocols',
      description: 'Multi-party consensus and protocol agreement verifier',
      layer: 'L4_GOVERNANCE',
      route: '/accordance',
      iconName: 'ShieldCheck',
      capabilities: ['cap-accordance-verification'],
      eventsPublished: ['AccordanceVerified'],
      eventsSubscribed: ['ContractSigned'],
      permissionsRequired: ['GOVERN_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    // Layer 5: System & Runtime
    this.registerModule({
      id: 'mod-kernel',
      name: 'Kernel Inspector',
      description: 'Universal Kernel primitive state and invariant monitoring',
      layer: 'L5_SYSTEM',
      route: '/kernel',
      iconName: 'Database',
      capabilities: ['cap-kernel-inspection', 'cap-invariant-checking'],
      eventsPublished: [],
      eventsSubscribed: ['KernelEventLogged'],
      permissionsRequired: ['SYS_ADMIN'],
      isPluggable: false,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-primitives',
      name: 'Primitive Inspector',
      description: 'Low-level entity primitive structure and schema debugger',
      layer: 'L5_SYSTEM',
      route: '/primitives',
      iconName: 'Dna',
      capabilities: ['cap-primitive-introspection'],
      eventsPublished: [],
      eventsSubscribed: ['*'],
      permissionsRequired: ['SYS_ADMIN'],
      isPluggable: false,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-twin',
      name: 'Sovereign Digital Twin',
      description: 'System state mirror and scenario simulator',
      layer: 'L5_SYSTEM',
      route: '/twin',
      iconName: 'Activity',
      capabilities: ['cap-digital-twin-simulation'],
      eventsPublished: ['ScenarioSimulated'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['SYS_READ'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-swarm',
      name: 'Swarm Command',
      description: 'Autonomous multi-agent execution orchestrator and queue monitor',
      layer: 'L5_SYSTEM',
      route: '/swarm',
      iconName: 'Users',
      capabilities: ['cap-agent-orchestration'],
      eventsPublished: ['AgentTaskDispatched'],
      eventsSubscribed: ['*'],
      permissionsRequired: ['SYS_ADMIN'],
      isPluggable: true,
      version: '1.0.0',
    });

    this.registerModule({
      id: 'mod-execution',
      name: 'Execution & Event Ledger',
      description: 'Append-only event bus ledger and action execution history',
      layer: 'L5_SYSTEM',
      route: '/execution',
      iconName: 'Terminal',
      capabilities: ['cap-event-ledger-query'],
      eventsPublished: [],
      eventsSubscribed: ['*'],
      permissionsRequired: ['SYS_READ'],
      isPluggable: false,
      version: '1.0.0',
    });
  }

  private bootstrapStandardEntities(): void {
    const canonicalEntities: Array<{ name: string; category: UniversalEntitySchema['category'] }> = [
      { name: 'Organization', category: 'actor' },
      { name: 'Person', category: 'actor' },
      { name: 'Role', category: 'actor' },
      { name: 'Team', category: 'actor' },
      { name: 'Capability', category: 'actor' },
      { name: 'Objective', category: 'objective' },
      { name: 'Initiative', category: 'objective' },
      { name: 'Program', category: 'objective' },
      { name: 'Project', category: 'execution' },
      { name: 'Task', category: 'execution' },
      { name: 'Decision', category: 'evidence' },
      { name: 'Evidence', category: 'evidence' },
      { name: 'Policy', category: 'governance' },
      { name: 'Contract', category: 'governance' },
      { name: 'Resource', category: 'system' },
      { name: 'Asset', category: 'system' },
      { name: 'Process', category: 'execution' },
      { name: 'Event', category: 'system' },
      { name: 'Risk', category: 'evidence' },
      { name: 'Opportunity', category: 'evidence' },
      { name: 'Pattern', category: 'evidence' },
      { name: 'Learning', category: 'evidence' },
      { name: 'Knowledge', category: 'evidence' },
      { name: 'Metric', category: 'system' },
      { name: 'Relationship', category: 'system' },
      { name: 'Approval', category: 'governance' },
      { name: 'Execution', category: 'execution' },
      { name: 'Timeline', category: 'system' },
      { name: 'Document', category: 'evidence' }
    ];

    for (const ent of canonicalEntities) {
      this.registerEntitySchema({
        type: ent.name,
        category: ent.category,
        fields: [
          { name: 'id', type: 'string', required: true, description: 'Unique Canonical Primitive ID' },
          { name: 'lifecycleState', type: 'string', required: true, description: 'Active, Paused, Terminal, Draft' },
          { name: 'createdAt', type: 'string', required: true, description: 'ISO 8601 Timestamp' }
        ],
        relations: [
          { targetType: 'Event', cardinality: '1:N', relationName: 'hasEvents' },
          { targetType: 'Evidence', cardinality: '1:N', relationName: 'hasEvidence' }
        ]
      });
    }
  }
}

export const platformRegistry = new CivilizationOSPlatformRegistry();
