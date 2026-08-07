/**
 * DOMAIN SDK & ORGANIZATION SDK
 * 
 * Provides SDK interfaces allowing future Domain Packs and Organizations to register:
 * Entities, Commands, Policies, Views, Workflows, Capabilities, Permissions, Menus,
 * and Organizational Governance without touching CivilizationOS core code.
 */

export interface AISkillSpec {
  id: string;
  name: string;
  description: string;
  modelRequirement?: string;
  promptTemplate: string;
  parametersSchema: Record<string, any>;
  executeSkill: (input: any) => Promise<any>;
}

export interface PolicySpec {
  id: string;
  title: string;
  rule: string;
  enforcementLevel: 'STRICT' | 'ADVISORY' | 'HALT';
  evaluatorFn?: (context: any) => boolean;
}

export interface WorkflowSpec {
  id: string;
  name: string;
  steps: Array<{ stepId: string; action: string; params?: Record<string, any> }>;
}

export interface CommandSpec {
  commandType: string;
  description: string;
  handler: (payload: any) => Promise<any>;
}

export interface PluginSpec {
  id: string;
  name: string;
  version: string;
  targetDomain: string;
  onLoad: () => Promise<void>;
  onUnload: () => Promise<void>;
}

export interface DomainPackRegistration {
  id: string;
  name: string;
  version: string;
  entities?: Array<{ name: string; schema: Record<string, any> }>;
  commands?: CommandSpec[];
  policies?: PolicySpec[];
  workflows?: WorkflowSpec[];
  aiSkills?: AISkillSpec[];
  plugins?: PluginSpec[];
  capabilities?: string[];
  menus?: Array<{ id: string; label: string; route: string }>;
}

export interface OrganizationSpec {
  id: string;
  name: string;
  governanceType: 'SOVEREIGN' | 'FEDERATED' | 'CORPORATE' | 'ACADEMIC' | 'GOVERNMENT';
  branding: {
    title: string;
    primaryColor: string;
    logoUrl?: string;
  };
  policies: string[];
  enabledModules: string[];
  dataResidencyRegion: string;
  delegatedAdmins?: string[];
}

export class DomainSDK {
  private registeredPacks: Map<string, DomainPackRegistration> = new Map();
  private registeredSkills: Map<string, AISkillSpec> = new Map();
  private registeredPolicies: Map<string, PolicySpec> = new Map();
  private registeredWorkflows: Map<string, WorkflowSpec> = new Map();
  private registeredCommands: Map<string, CommandSpec> = new Map();
  private registeredPlugins: Map<string, PluginSpec> = new Map();

  public registerDomainPack(pack: DomainPackRegistration): void {
    if (this.registeredPacks.has(pack.id)) {
      throw new Error(`Domain Pack '${pack.id}' already registered in DomainSDK.`);
    }
    this.registeredPacks.set(pack.id, pack);

    // Auto-register children specs if provided
    pack.commands?.forEach(cmd => this.registerCommand(cmd));
    pack.policies?.forEach(pol => this.registerPolicy(pol));
    pack.workflows?.forEach(wf => this.registerWorkflow(wf));
    pack.aiSkills?.forEach(skill => this.registerAISkill(skill));
    pack.plugins?.forEach(plugin => this.registerPlugin(plugin));
  }

  public registerAISkill(skill: AISkillSpec): void {
    this.registeredSkills.set(skill.id, skill);
  }

  public registerPolicy(policy: PolicySpec): void {
    this.registeredPolicies.set(policy.id, policy);
  }

  public registerWorkflow(workflow: WorkflowSpec): void {
    this.registeredWorkflows.set(workflow.id, workflow);
  }

  public registerCommand(command: CommandSpec): void {
    this.registeredCommands.set(command.commandType, command);
  }

  public registerPlugin(plugin: PluginSpec): void {
    this.registeredPlugins.set(plugin.id, plugin);
  }

  public getDomainPack(id: string): DomainPackRegistration | undefined {
    return this.registeredPacks.get(id);
  }

  public getAllDomainPacks(): DomainPackRegistration[] {
    return Array.from(this.registeredPacks.values());
  }

  public getAllAISkills(): AISkillSpec[] {
    return Array.from(this.registeredSkills.values());
  }

  public getAllPolicies(): PolicySpec[] {
    return Array.from(this.registeredPolicies.values());
  }

  public getAllWorkflows(): WorkflowSpec[] {
    return Array.from(this.registeredWorkflows.values());
  }

  public getAllCommands(): CommandSpec[] {
    return Array.from(this.registeredCommands.values());
  }

  public getAllPlugins(): PluginSpec[] {
    return Array.from(this.registeredPlugins.values());
  }
}

export class OrganizationSDK {
  private organizations: Map<string, OrganizationSpec> = new Map();

  constructor() {
    this.registerOrganization({
      id: 'org-as-group',
      name: 'AS Group Sovereign Platform',
      governanceType: 'SOVEREIGN',
      branding: {
        title: 'CivilizationOS Executive Operating System',
        primaryColor: '#059669'
      },
      policies: ['pol-sovereign-charter-v1'],
      enabledModules: ['*'],
      dataResidencyRegion: 'sovereign-us-central',
      delegatedAdmins: ['admin@asgroup.sovereign']
    });
  }

  public registerOrganization(org: OrganizationSpec): void {
    this.organizations.set(org.id, org);
  }

  public createOrganization(spec: Omit<OrganizationSpec, 'id'> & { id?: string }): OrganizationSpec {
    const fullSpec: OrganizationSpec = {
      id: spec.id || `org-${Date.now().toString(36)}`,
      ...spec
    };
    this.registerOrganization(fullSpec);
    return fullSpec;
  }

  public getOrganization(id: string): OrganizationSpec | undefined {
    return this.organizations.get(id);
  }

  public getAllOrganizations(): OrganizationSpec[] {
    return Array.from(this.organizations.values());
  }
}

export const domainSDK = new DomainSDK();
export const organizationSDK = new OrganizationSDK();
