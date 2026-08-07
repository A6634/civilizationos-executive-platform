/**
 * CIVILIZATIONOS CANONICAL INSTITUTIONAL MODEL v1.0
 * 
 * Rule 5 Single Source of Truth for Institutional Representation.
 * Hierarchy:
 * Institution -> Departments/People -> Capabilities -> Assets -> Resources -> Policies -> Processes -> Objectives -> Programs -> Projects -> Tasks -> Decisions -> Execution -> Evidence -> Knowledge -> Memory -> Learning -> Evolution
 */

export interface CanonicalPerson {
  id: string;
  name: string;
  role: string;
  departmentId: string;
  clearanceLevel: 'PUBLIC' | 'OPERATIONAL' | 'GOVERNANCE' | 'SUPERVISORY';
}

export interface CanonicalCapability {
  id: string;
  code: string;
  name: string;
  departmentId: string;
  proficiencyLevel: number; // 0.0 - 1.0
}

export interface CanonicalAsset {
  id: string;
  name: string;
  category: 'INFRASTRUCTURE' | 'EQUIPMENT' | 'DATA' | 'CAPITAL';
  assignedDepartmentId: string;
  valuationUsd: number;
  status: 'OPTIMAL' | 'DEGRADED' | 'CRITICAL';
}

export interface CanonicalResource {
  id: string;
  name: string;
  type: 'COMPUTE' | 'ENERGY' | 'HUMAN' | 'FINANCIAL';
  totalCapacity: number;
  allocatedCapacity: number;
  unit: string;
}

export interface CanonicalPolicyRule {
  id: string;
  code: string;
  statement: string;
  category: 'GOVERNANCE' | 'COMPLIANCE' | 'SAFETY' | 'FINANCIAL';
  enforcement: 'HARD_BLOCK' | 'APPROVAL_REQUIRED' | 'AUDIT_LOG';
}

export interface CanonicalProcess {
  id: string;
  name: string;
  ownerDepartmentId: string;
  stepCount: number;
  automated: boolean;
}

export interface CanonicalObjective {
  id: string;
  title: string;
  targetMetric: string;
  targetValue: number;
  deadline: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'ACHIEVED' | 'BREACHED';
}

export interface CanonicalProgram {
  id: string;
  name: string;
  objectiveIds: string[];
  budgetUsd: number;
  leadPersonId: string;
}

export interface CanonicalProject {
  id: string;
  programId: string;
  name: string;
  assignedResourceIds: string[];
  status: 'PLANNING' | 'ACTIVE' | 'COMPLETED';
}

export interface CanonicalTask {
  id: string;
  projectId: string;
  description: string;
  assigneePersonId: string;
  completed: boolean;
}

export interface CanonicalDecision {
  id: string;
  title: string;
  approverPersonId: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reasoning: string;
  timestamp: string;
}

export interface CanonicalExecution {
  id: string;
  commandType: string;
  status: 'SUCCESS' | 'FAILED';
  executedBy: string;
  timestamp: string;
}

export interface CanonicalEvidence {
  id: string;
  executionId: string;
  dataHash: string;
  verified: boolean;
}

export interface CanonicalKnowledge {
  id: string;
  title: string;
  domain: string;
  confidence: number;
}

export interface CanonicalMemory {
  id: string;
  topic: string;
  summary: string;
  version: number;
}

export interface CanonicalLearning {
  id: string;
  sourceDomain: string;
  targetDomain: string;
  patternTitle: string;
}

export interface CanonicalEvolution {
  id: string;
  milestoneTitle: string;
  versionTag: string;
  timestamp: string;
}

export interface CanonicalDepartment {
  id: string;
  name: string;
  headPersonId: string;
}

export interface CanonicalInstitution {
  id: string;
  name: string;
  domain: 'ACADEMIC' | 'INDUSTRIAL' | 'HEALTHCARE' | 'DEFENSE' | 'GOVERNMENT' | 'MUNICIPAL' | 'AEROSPACE';
  charterStatement: string;
  operatingBudgetUsd: number;
  
  // Canonical Hierarchy
  departments: CanonicalDepartment[];
  people: CanonicalPerson[];
  capabilities: CanonicalCapability[];
  assets: CanonicalAsset[];
  resources: CanonicalResource[];
  policies: CanonicalPolicyRule[];
  processes: CanonicalProcess[];
  objectives: CanonicalObjective[];
  programs: CanonicalProgram[];
  projects: CanonicalProject[];
  tasks: CanonicalTask[];
  decisions: CanonicalDecision[];
  executions: CanonicalExecution[];
  evidences: CanonicalEvidence[];
  knowledgeNodes: CanonicalKnowledge[];
  memories: CanonicalMemory[];
  learnings: CanonicalLearning[];
  evolutions: CanonicalEvolution[];
}

/**
 * Institutional Archetype Generator - Zero code mutation required for diverse domains
 */
export class CanonicalInstitutionFactory {
  public static createInstitution(
    id: string,
    name: string,
    domain: CanonicalInstitution['domain'],
    charterStatement: string,
    initialBudgetUsd: number,
    departmentNames: string[]
  ): CanonicalInstitution {
    const departments: CanonicalDepartment[] = departmentNames.map((dName, idx) => ({
      id: `dept-${idx + 1}`,
      name: dName,
      headPersonId: `person-head-${idx + 1}`
    }));

    return {
      id,
      name,
      domain,
      charterStatement,
      operatingBudgetUsd: initialBudgetUsd,
      departments,
      people: [
        { id: 'person-chancellor', name: 'Dr. Sovereign Chief', role: 'Chief Executive', departmentId: 'dept-1', clearanceLevel: 'SUPERVISORY' }
      ],
      capabilities: [
        { id: 'cap-1', code: 'CAP_EXEC_01', name: `${domain} Core Operations`, departmentId: 'dept-1', proficiencyLevel: 0.95 }
      ],
      assets: [
        { id: 'asset-1', name: `${name} Central Facility`, category: 'INFRASTRUCTURE', assignedDepartmentId: 'dept-1', valuationUsd: initialBudgetUsd * 0.4, status: 'OPTIMAL' }
      ],
      resources: [
        { id: 'res-compute', name: 'Primary SCADA & AI Grid', type: 'COMPUTE', totalCapacity: 1000, allocatedCapacity: 250, unit: 'TFLOPS' },
        { id: 'res-capital', name: 'Operating Reserve', type: 'FINANCIAL', totalCapacity: initialBudgetUsd, allocatedCapacity: initialBudgetUsd * 0.2, unit: 'USD' }
      ],
      policies: [
        { id: 'pol-01', code: 'POL_SOV_01', statement: 'All capital expenditures > $100k require supervisory approval.', category: 'FINANCIAL', enforcement: 'APPROVAL_REQUIRED' },
        { id: 'pol-02', code: 'POL_SOV_02', statement: 'Zero breach tolerance on safety protocols.', category: 'SAFETY', enforcement: 'HARD_BLOCK' }
      ],
      processes: [
        { id: 'proc-01', name: 'Resource Allocation Pipeline', ownerDepartmentId: 'dept-1', stepCount: 4, automated: true }
      ],
      objectives: [
        { id: 'obj-01', title: 'Achieve Strategic Operational Equilibrium', targetMetric: 'EfficiencyScore', targetValue: 98, deadline: '2026-12-31', status: 'IN_PROGRESS' }
      ],
      programs: [
        { id: 'prog-01', name: 'Modernization Initiative', objectiveIds: ['obj-01'], budgetUsd: initialBudgetUsd * 0.3, leadPersonId: 'person-chancellor' }
      ],
      projects: [
        { id: 'proj-01', programId: 'prog-01', name: 'Phase 1 Digital Infrastructure', assignedResourceIds: ['res-compute'], status: 'ACTIVE' }
      ],
      tasks: [
        { id: 'task-01', projectId: 'proj-01', description: 'Deploy telemetry sensor array', assigneePersonId: 'person-chancellor', completed: true }
      ],
      decisions: [
        { id: 'dec-01', title: 'Charter Ratification', approverPersonId: 'person-chancellor', status: 'APPROVED', reasoning: 'Aligned with sovereign mandate', timestamp: new Date().toISOString() }
      ],
      executions: [
        { id: 'exec-01', commandType: 'COMPILE_INSTITUTION', status: 'SUCCESS', executedBy: 'person-chancellor', timestamp: new Date().toISOString() }
      ],
      evidences: [
        { id: 'ev-01', executionId: 'exec-01', dataHash: '0x7f8a9b2c3d4e5f6a', verified: true }
      ],
      knowledgeNodes: [
        { id: 'knode-01', title: 'Institutional Governance Framework', domain: domain, confidence: 0.99 }
      ],
      memories: [
        { id: 'mem-01', topic: id, summary: `${name} Ratified and Operational`, version: 1 }
      ],
      learnings: [
        { id: 'learn-01', sourceDomain: domain, targetDomain: 'FEDERATION', patternTitle: 'Constitutional Bootstrapping Pattern' }
      ],
      evolutions: [
        { id: 'evol-01', milestoneTitle: 'Version 1.0 Charter Activation', versionTag: 'v1.0.0', timestamp: new Date().toISOString() }
      ]
    };
  }
}
