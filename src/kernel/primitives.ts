/**
 * CANONICAL KERNEL v0.2 — 20 Primitives
 * 
 * Empirically derived from Domain Extractions (Aerospace Maintenance, Mining Extraction, Capital Construction).
 * Replaces prior unverified P01-P16 schema.
 * 
 * Entity merge flags:
 * - Agent: Folded into Person via `actorKind` ('human' | 'autonomous_agent' | 'system').
 *   [PROVISIONAL MERGE: Untested against domains with fully autonomous decision-making actors].
 * - Task: Folded into Process step structures.
 * - Mutation: Represented directly by Event payloads.
 * - AuditLog: Dissolved into Event + Evidence + Policy retention rules.
 * - Signature: Folded into Evidence as attestation records.
 * - Infrastructure: Folded into Asset.
 */

export type LifecycleState = 'declared' | 'active' | 'mutating' | 'terminal' | 'archived';

export type PrimitiveType =
  | 'Organization'
  | 'Person'
  | 'Role'
  | 'Unit'
  | 'Capability'
  | 'Process'
  | 'Resource'
  | 'Asset'
  | 'Decision'
  | 'Evidence'
  | 'Event'
  | 'Policy'
  | 'Risk'
  | 'Relationship'
  | 'Configuration'
  | 'Knowledge'
  | 'Project'
  | 'Milestone'
  | 'Contract'
  | 'Objective';

export interface BaseEntity {
  id: string;
  primitiveType: PrimitiveType;
  lifecycleState: LifecycleState;
  createdAt: string; // ISO 8601 UTC timestamp
  updatedAt: string; // ISO 8601 UTC timestamp
}

// 1. Organization
export interface Organization extends BaseEntity {
  primitiveType: 'Organization';
  name: string;
  code: string;
  domain?: string;
  parentOrgId?: string;
}

// 2. Person (incorporates provisional Agent merge via actorKind)
export type ActorKind = 'human' | 'autonomous_agent' | 'system';

export interface Person extends BaseEntity {
  primitiveType: 'Person';
  fullName: string;
  email?: string;
  actorKind: ActorKind; // Provisional merge flag: Agent -> Person
  unitId?: string;
  roleIds: string[];
}

// 3. Role
export interface Role extends BaseEntity {
  primitiveType: 'Role';
  title: string;
  code: string;
  unitId?: string;
  responsibilitySummary: string;
}

// 4. Unit
export interface Unit extends BaseEntity {
  primitiveType: 'Unit';
  name: string;
  code: string;
  organizationId: string;
  parentUnitId?: string;
}

// 5. Capability
export interface Capability extends BaseEntity {
  primitiveType: 'Capability';
  name: string;
  code: string;
  description: string;
  owningUnitId: string;
}

// 6. Process (subsumes Task into step structure)
export interface ProcessStep {
  stepNumber: number;
  title: string;
  assignedRoleId?: string;
  toolingRequired?: string[];
  isCompleted: boolean;
}

export interface Process extends BaseEntity {
  primitiveType: 'Process';
  name: string;
  code: string;
  processType: string;
  inputAssetIds: string[];
  outputAssetIds: string[];
  steps: ProcessStep[];
}

// 7. Resource
export interface Resource extends BaseEntity {
  primitiveType: 'Resource';
  name: string;
  resourceType: string;
  totalCapacity: number;
  availableCapacity: number;
  unitOfMeasure: string;
}

// 8. Asset (subsumes Infrastructure)
export interface Asset extends BaseEntity {
  primitiveType: 'Asset';
  name: string;
  assetType: string;
  identifier: string; // Serial number, tail number, VIN, equipment tag
  location?: string;
  owningUnitId: string;
}

// 9. Decision
export interface Decision extends BaseEntity {
  primitiveType: 'Decision';
  title: string;
  rationale: string;
  deciderPersonId: string;
  evidenceIds: string[]; // Invariant 3: MUST contain at least 1 Evidence ID
  outcome: string;
}

// 10. Evidence (subsumes Signature / Attestation)
export interface Evidence extends BaseEntity {
  primitiveType: 'Evidence';
  title: string;
  evidenceType: string; // 'certificate_of_release', 'gas_test_log', 'punch_list_signoff', etc.
  source: string;
  payloadRef: string;
  verifiedByPersonId: string;
  timestamp: string;
}

// 11. Event (subsumes Mutation / AuditLog)
export interface Event extends BaseEntity {
  primitiveType: 'Event';
  eventType: string; // 'ENTITY_CREATED' | 'ENTITY_MUTATED' | 'STATE_TRANSITION' | etc.
  targetEntityId: string;
  targetEntityType: PrimitiveType;
  actorPersonId?: string;
  payload: Record<string, unknown>;
  timestamp: string;
}

// 12. Policy
export interface Policy extends BaseEntity {
  primitiveType: 'Policy';
  title: string;
  code: string;
  regulationRef: string; // E.g., 'FAA Part 43.9', 'MSHA 30 CFR 75.360', 'OSHA 1926.501'
  ruleDefinition: string;
  enforcementLevel: 'strict_block' | 'advisory' | 'audit_flag';
}

// 13. Risk
export interface Risk extends BaseEntity {
  primitiveType: 'Risk';
  title: string;
  category: string;
  impactRating: number; // 1-5 scale
  likelihoodRating: number; // 1-5 scale
  mitigationPlan: string;
}

// 14. Relationship
export interface Relationship extends BaseEntity {
  primitiveType: 'Relationship';
  sourceId: string;
  sourceType: PrimitiveType;
  targetId: string;
  targetType: PrimitiveType;
  relationshipType: string; // 'GOVERNS' | 'REQUIRES' | 'PRODUCES' | 'ASSIGNED_TO' | etc.
}

// 15. Configuration
export interface Configuration extends BaseEntity {
  primitiveType: 'Configuration';
  configKey: string;
  configValue: string;
  scope: string;
  lastUpdatedByPersonId?: string;
}

// 16. Knowledge
export interface Knowledge extends BaseEntity {
  primitiveType: 'Knowledge';
  title: string;
  summary: string;
  sourceReference: string;
  tags: string[];
  authorPersonId: string;
}

// 17. Project (derived from Capital Construction Domain 3)
export interface Project extends BaseEntity {
  primitiveType: 'Project';
  name: string;
  code: string;
  budgetAmount: number;
  currency: string;
  contractValue: number;
  startDate: string;
  endDate: string;
  owningUnitId: string;
}

// 18. Milestone (derived from Capital Construction Domain 3)
export interface Milestone extends BaseEntity {
  primitiveType: 'Milestone';
  name: string;
  projectId: string;
  targetDate: string;
  requiredSignoffRoleIds: string[]; // Role IDs that MUST sign off before terminal state
  completedSignoffRoleIds: string[]; // Role IDs that have signed off
}

// 19. Contract (derived from Capital Construction Domain 3)
export interface Contract extends BaseEntity {
  primitiveType: 'Contract';
  title: string;
  contractNumber: string;
  partyOrganizationIds: string[];
  totalValue: number;
  retainagePercentage: number;
  effectiveDate: string;
  expirationDate: string;
}

// 20. Objective (derived from Capital Construction Domain 3)
export interface Objective extends BaseEntity {
  primitiveType: 'Objective';
  title: string;
  description: string;
  targetMetric: string;
  targetValue: number;
  actualValue: number;
  projectId?: string;
  scopeEntityId?: string;
}

export type AnyKernelEntity =
  | Organization
  | Person
  | Role
  | Unit
  | Capability
  | Process
  | Resource
  | Asset
  | Decision
  | Evidence
  | Event
  | Policy
  | Risk
  | Relationship
  | Configuration
  | Knowledge
  | Project
  | Milestone
  | Contract
  | Objective;
