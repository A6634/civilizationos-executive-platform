import { randomUUID } from 'node:crypto';
import { KernelDatabase } from './db';
import {
  AnyKernelEntity,
  Contract,
  Decision,
  Event,
  LifecycleState,
  Milestone,
  Objective,
  PrimitiveType,
  Project,
  Resource,
} from './primitives';

// Custom Error Classes for Kernel Invariant Violations
export class TerminalEntityMutationError extends Error {
  constructor(entityId: string) {
    super(`Kernel Invariant Violation [K-INV-02]: Entity '${entityId}' is in terminal state and cannot be mutated.`);
    this.name = 'TerminalEntityMutationError';
  }
}

export class MissingEvidenceForDecisionError extends Error {
  constructor(decisionId: string) {
    super(`Kernel Invariant Violation [K-INV-03]: Decision '${decisionId}' must have at least one valid linked Evidence ID.`);
    this.name = 'MissingEvidenceForDecisionError';
  }
}

export class EvidenceNotFoundError extends Error {
  constructor(evidenceId: string) {
    super(`Kernel Invariant Violation [K-INV-03]: Linked Evidence '${evidenceId}' does not exist in the ledger.`);
    this.name = 'EvidenceNotFoundError';
  }
}

export class IncompleteSignoffForMilestoneError extends Error {
  constructor(milestoneId: string, missingRoleIds: string[]) {
    super(`Kernel Invariant Violation [K-INV-04]: Milestone '${milestoneId}' cannot transition to terminal state. Missing required role signoffs: [${missingRoleIds.join(', ')}].`);
    this.name = 'IncompleteSignoffForMilestoneError';
  }
}

export class InvalidProjectDateRangeError extends Error {
  constructor(projectId: string, startDate: string, endDate: string) {
    super(`Kernel Invariant Violation [K-INV-05]: Project '${projectId}' endDate '${endDate}' must be strictly after startDate '${startDate}'.`);
    this.name = 'InvalidProjectDateRangeError';
  }
}

export class BudgetLockedAfterTerminalError extends Error {
  constructor(projectId: string) {
    super(`Kernel Invariant Violation [K-INV-05]: Project '${projectId}' is in terminal state; budgetAmount and contractValue cannot be mutated after financial close-out.`);
    this.name = 'BudgetLockedAfterTerminalError';
  }
}

export class InvalidContractPartiesError extends Error {
  constructor(contractId: string) {
    super(`Kernel Invariant Violation [K-INV-06]: Contract '${contractId}' must specify exactly two distinct, valid Organization party IDs.`);
    this.name = 'InvalidContractPartiesError';
  }
}

export class InvalidRetainageError extends Error {
  constructor(contractId: string, retainage: number) {
    super(`Kernel Invariant Violation [K-INV-06]: Contract '${contractId}' retainagePercentage '${retainage}' must be between 0 and 100 inclusive.`);
    this.name = 'InvalidRetainageError';
  }
}

export class ContractTermsLockedError extends Error {
  constructor(contractId: string) {
    super(`Kernel Invariant Violation [K-INV-06]: Contract '${contractId}' is in terminal state; price/totalValue and retainagePercentage cannot be mutated after contract close-out.`);
    this.name = 'ContractTermsLockedError';
  }
}

export class ObjectiveCannotBePreAchievedError extends Error {
  constructor(objectiveId: string, actualValue: number) {
    super(`Kernel Invariant Violation [K-INV-07]: Objective '${objectiveId}' cannot be created with non-zero actualValue '${actualValue}'. Objectives must be created at baseline (actualValue = 0).`);
    this.name = 'ObjectiveCannotBePreAchievedError';
  }
}

export class InvalidObjectiveScopeError extends Error {
  constructor(objectiveId: string, scopeEntityId?: string) {
    super(`Kernel Invariant Violation [K-INV-07]: Objective '${objectiveId}' scopeEntityId '${scopeEntityId}' must reference an existing Organization or Project entity.`);
    this.name = 'InvalidObjectiveScopeError';
  }
}

export class InvalidResourceCapacityError extends Error {
  constructor(resourceId: string, availableCapacity: number, totalCapacity: number) {
    super(`Kernel Invariant Violation [K-INV-08]: Resource '${resourceId}' availableCapacity '${availableCapacity}' must be between 0 and totalCapacity '${totalCapacity}' inclusive.`);
    this.name = 'InvalidResourceCapacityError';
  }
}

export class DirectCapacityMutationNotAllowedError extends Error {
  constructor(resourceId: string) {
    super(`Kernel Invariant Violation [K-INV-08 / CONCURRENCY]: Direct absolute mutation of 'availableCapacity' on Resource '${resourceId}' is forbidden. Use POST /api/kernel/entities/:id/adjust-capacity for atomic relative capacity adjustments.`);
    this.name = 'DirectCapacityMutationNotAllowedError';
  }
}

export class KernelEngine {
  private db: KernelDatabase;

  constructor(db: KernelDatabase) {
    this.db = db;
  }

  /**
   * Helper to generate unique IDs
   */
  private generateId(prefix: string): string {
    return `${prefix}_${randomUUID()}`;
  }

  /**
   * Get an entity by ID
   */
  public getEntity<T extends AnyKernelEntity = AnyKernelEntity>(id: string): T | null {
    return this.db.getEntity<T>(id);
  }

  /**
   * Get all entities
   */
  public getAllEntities(): AnyKernelEntity[] {
    return this.db.getAllEntities();
  }

  /**
   * Create a new entity in the Kernel.
   * Enforces Invariant 1 (event emitted), Invariant 3 (Decision evidence requirement), Invariant 4 (Milestone terminal signoffs).
   */
  public createEntity<T extends AnyKernelEntity>(
    entityData: Omit<T, 'id' | 'createdAt' | 'updatedAt'>,
    actorPersonId?: string
  ): T {
    const now = new Date().toISOString();
    const id = (entityData as any).id || this.generateId(entityData.primitiveType.toLowerCase());

    const entity: AnyKernelEntity = ({
      ...entityData,
      id,
      createdAt: now,
      updatedAt: now,
    } as unknown) as AnyKernelEntity;

    // Validate Invariant 3: Decision must have at least 1 Evidence ID and referenced Evidence must exist
    if (entity.primitiveType === 'Decision') {
      this.validateDecisionEvidence(entity as Decision);
    }

    // Validate Invariant 4: Milestone created directly with lifecycleState 'terminal' must have all required signoffs
    if (entity.primitiveType === 'Milestone' && entity.lifecycleState === 'terminal') {
      this.validateMilestoneSignoffs(entity as Milestone);
    }

    // Validate Invariant 5: Project date range integrity (endDate > startDate) & direct terminal creation check
    if (entity.primitiveType === 'Project') {
      this.validateProjectDates(entity as Project);

      // ARCHITECTURAL DECISION FOR K-INV-05 (createEntity bypass check):
      // Direct creation of a Project in 'terminal' state bypasses the project lifecycle and financial close-out process.
      // Projects must transition through active/mutating lifecycle states before reaching terminal state and locking financial figures.
      // Therefore, creating a Project directly in 'terminal' state is blocked as an invalid lifecycle bypass, throwing BudgetLockedAfterTerminalError.
      if (entity.lifecycleState === 'terminal') {
        throw new BudgetLockedAfterTerminalError(entity.id);
      }
    }

    // Validate Invariant 6: Contract party integrity & retainage percentage range
    if (entity.primitiveType === 'Contract') {
      this.validateContractPartiesAndRetainage(entity as Contract);

      // ARCHITECTURAL DECISION FOR K-INV-06 (createEntity bypass check):
      // Direct creation of a Contract in 'terminal' state bypasses contract execution and close-out governance.
      // Contracts must transition through active/mutating states before reaching terminal close-out to lock price and retainage.
      // Therefore, creating a Contract directly in 'terminal' state is blocked as an invalid lifecycle bypass, throwing ContractTermsLockedError.
      if (entity.lifecycleState === 'terminal') {
        throw new ContractTermsLockedError(entity.id);
      }
    }

    // Validate Invariant 7: Objective baseline actualValue = 0 & scope entity verification
    if (entity.primitiveType === 'Objective') {
      const objective = entity as Objective;

      // ARCHITECTURAL DECISION FOR K-INV-07 (create vs mutate asymmetry for Objectives):
      // Objectives track baseline target metrics against ongoing operational progress over time.
      // At creation time (createEntity), actualValue must be 0 (unachieved baseline) to prevent inflating or pre-completing objectives without recorded measurement history.
      // During execution (mutateEntity), actualValue is permitted to be updated as empirical performance evidence is measured and recorded.
      if (objective.actualValue !== undefined && objective.actualValue !== 0) {
        throw new ObjectiveCannotBePreAchievedError(entity.id, objective.actualValue);
      }
      if (objective.actualValue === undefined) {
        objective.actualValue = 0;
      }

      this.validateObjectiveScope(objective);
    }

    // Validate Invariant 8: Resource capacity bounds (availableCapacity must be between 0 and totalCapacity)
    if (entity.primitiveType === 'Resource') {
      this.validateResourceCapacity(entity as Resource);
    }

    // Save entity and append event in a single atomic transaction
    this.db.runInTransaction(() => {
      this.db.saveEntity(entity);

      // Enforce Invariant 1: Produce exactly one Event record for creation
      const event: Event = {
        id: this.generateId('evt'),
        primitiveType: 'Event',
        lifecycleState: 'active',
        createdAt: now,
        updatedAt: now,
        eventType: 'ENTITY_CREATED',
        targetEntityId: entity.id,
        targetEntityType: entity.primitiveType,
        actorPersonId,
        payload: { createdEntity: entity },
        timestamp: now,
      };
      this.db.appendEvent(event);
    });

    return entity as T;
  }

  /**
   * Mutate an existing entity.
   * Enforces:
   * - Invariant 1: Exactly 1 Event record appended to ledger per mutation (atomic).
   * - Invariant 2: Terminal entity rejects mutation attempts.
   * - Invariant 3: Decision mutation maintains at least 1 linked Evidence ID.
   * - Invariant 4: Milestone transition to 'terminal' requires all required signoffs.
   */
  public mutateEntity<T extends AnyKernelEntity>(
    id: string,
    mutation: Partial<Omit<T, 'id' | 'primitiveType' | 'createdAt'>>,
    actorPersonId?: string
  ): T {
    const existing = this.db.getEntity(id);
    if (!existing) {
      throw new Error(`Entity with ID '${id}' not found in Kernel storage.`);
    }

    // For Resource entities, direct absolute mutation of availableCapacity via PATCH is forbidden
    if (existing.primitiveType === 'Resource') {
      const resMutation = mutation as Partial<Resource>;
      if (resMutation.availableCapacity !== undefined) {
        throw new DirectCapacityMutationNotAllowedError(id);
      }
    }

    // Invariant 2: Terminal entity rejects further mutation attempts
    // Note: For Project entities (K-INV-05), terminal state locks financial close-out fields (budgetAmount & contractValue),
    // but non-financial metadata (such as name) remains mutable post-terminal.
    if (existing.lifecycleState === 'terminal') {
      if (existing.primitiveType === 'Project') {
        const projMutation = mutation as Partial<Project>;
        if (
          projMutation.budgetAmount !== undefined ||
          projMutation.contractValue !== undefined
        ) {
          throw new BudgetLockedAfterTerminalError(id);
        }
      } else if (existing.primitiveType === 'Contract') {
        const contractMutation = mutation as Partial<Contract> & { price?: number };
        if (
          contractMutation.totalValue !== undefined ||
          contractMutation.price !== undefined ||
          contractMutation.retainagePercentage !== undefined
        ) {
          throw new ContractTermsLockedError(id);
        }
      } else {
        throw new TerminalEntityMutationError(id);
      }
    }

    const now = new Date().toISOString();

    const updatedEntity: AnyKernelEntity = ({
      ...existing,
      ...mutation,
      updatedAt: now,
    } as unknown) as AnyKernelEntity;

    // Invariant 3: If target is Decision, check evidence
    if (updatedEntity.primitiveType === 'Decision') {
      this.validateDecisionEvidence(updatedEntity as Decision);
    }

    // Invariant 4: If target is Milestone transitioning to 'terminal'
    if (
      updatedEntity.primitiveType === 'Milestone' &&
      updatedEntity.lifecycleState === 'terminal'
    ) {
      this.validateMilestoneSignoffs(updatedEntity as Milestone);
    }

    // Invariant 5: If target is Project, validate date range integrity
    if (updatedEntity.primitiveType === 'Project') {
      this.validateProjectDates(updatedEntity as Project);
    }

    // Invariant 6: If target is Contract, validate party IDs and retainage range
    if (updatedEntity.primitiveType === 'Contract') {
      this.validateContractPartiesAndRetainage(updatedEntity as Contract);
    }

    // Invariant 7: If target is Objective, validate scope entity
    if (updatedEntity.primitiveType === 'Objective') {
      this.validateObjectiveScope(updatedEntity as Objective);
    }

    // Invariant 8: If target is Resource, validate capacity bounds
    if (updatedEntity.primitiveType === 'Resource') {
      this.validateResourceCapacity(updatedEntity as Resource);
    }

    // Save updated entity and append event in a single atomic transaction
    this.db.runInTransaction(() => {
      this.db.saveEntity(updatedEntity);

      // Invariant 1: Exactly one Event record for state mutation
      const event: Event = {
        id: this.generateId('evt'),
        primitiveType: 'Event',
        lifecycleState: 'active',
        createdAt: now,
        updatedAt: now,
        eventType: updatedEntity.lifecycleState !== existing.lifecycleState ? 'STATE_TRANSITION' : 'ENTITY_MUTATED',
        targetEntityId: updatedEntity.id,
        targetEntityType: updatedEntity.primitiveType,
        actorPersonId,
        payload: {
          previousState: existing.lifecycleState,
          newState: updatedEntity.lifecycleState,
          mutationDelta: mutation,
        },
        timestamp: now,
      };
      this.db.appendEvent(event);
    });

    return updatedEntity as T;
  }

  /**
   * Helper: Invariant 3 Validation
   */
  private validateDecisionEvidence(decision: Decision): void {
    if (!decision.evidenceIds || !Array.isArray(decision.evidenceIds) || decision.evidenceIds.length === 0) {
      throw new MissingEvidenceForDecisionError(decision.id);
    }

    for (const evidenceId of decision.evidenceIds) {
      const evidence = this.db.getEntity(evidenceId);
      if (!evidence || evidence.primitiveType !== 'Evidence') {
        throw new EvidenceNotFoundError(evidenceId);
      }
    }
  }

  /**
   * Helper: Invariant 4 Validation
   */
  private validateMilestoneSignoffs(milestone: Milestone): void {
    const required = milestone.requiredSignoffRoleIds || [];
    const completed = milestone.completedSignoffRoleIds || [];

    const missing = required.filter((roleId) => !completed.includes(roleId));

    if (missing.length > 0) {
      throw new IncompleteSignoffForMilestoneError(milestone.id, missing);
    }
  }

  /**
   * Helper: Invariant 5 Validation (Project Temporal Integrity)
   */
  private validateProjectDates(project: Project): void {
    if (!project.startDate || !project.endDate) {
      return;
    }
    const start = new Date(project.startDate).getTime();
    const end = new Date(project.endDate).getTime();
    if (isNaN(start) || isNaN(end) || end <= start) {
      throw new InvalidProjectDateRangeError(project.id, project.startDate, project.endDate);
    }
  }

  /**
   * Helper: Invariant 6 Validation (Contract Party Integrity & Retainage Range)
   */
  private validateContractPartiesAndRetainage(contract: Contract): void {
    const partyIds = contract.partyOrganizationIds || (contract as any).betweenOrganizationIds;
    if (!partyIds || !Array.isArray(partyIds) || partyIds.length !== 2) {
      throw new InvalidContractPartiesError(contract.id);
    }
    if (partyIds[0] === partyIds[1]) {
      throw new InvalidContractPartiesError(contract.id);
    }
    for (const orgId of partyIds) {
      if (!orgId) {
        throw new InvalidContractPartiesError(contract.id);
      }
      const orgEntity = this.db.getEntity(orgId);
      if (!orgEntity || orgEntity.primitiveType !== 'Organization') {
        throw new InvalidContractPartiesError(contract.id);
      }
    }

    if (
      typeof contract.retainagePercentage !== 'number' ||
      contract.retainagePercentage < 0 ||
      contract.retainagePercentage > 100
    ) {
      throw new InvalidRetainageError(contract.id, contract.retainagePercentage);
    }
  }

  /**
   * Helper: Invariant 7 Validation (Objective Scope Verification)
   */
  private validateObjectiveScope(objective: Objective): void {
    const scopeId = objective.scopeEntityId || objective.projectId;
    if (!scopeId) {
      throw new InvalidObjectiveScopeError(objective.id, scopeId);
    }
    const scopeEntity = this.db.getEntity(scopeId);
    if (
      !scopeEntity ||
      (scopeEntity.primitiveType !== 'Organization' && scopeEntity.primitiveType !== 'Project')
    ) {
      throw new InvalidObjectiveScopeError(objective.id, scopeId);
    }
  }

  /**
   * Helper: Invariant 8 Validation (Resource Capacity Bounds K-INV-08)
   */
  private validateResourceCapacity(resource: Resource): void {
    if (
      typeof resource.availableCapacity !== 'number' ||
      typeof resource.totalCapacity !== 'number' ||
      resource.availableCapacity < 0 ||
      resource.availableCapacity > resource.totalCapacity
    ) {
      throw new InvalidResourceCapacityError(
        resource.id,
        resource.availableCapacity,
        resource.totalCapacity
      );
    }
  }

  /**
   * Adjust Resource availableCapacity atomically via relative offset (delta) in a single database transaction.
   * Uses SQLite json_set and json_extract for in-database atomic calculation.
   * Enforces K-INV-08 bounds (0 <= availableCapacity <= totalCapacity).
   * Appends an event to the ledger on success.
   */
  public adjustResourceCapacity(
    id: string,
    delta: number,
    actorPersonId?: string
  ): Resource {
    const existing = this.db.getEntity(id);
    if (!existing) {
      throw new Error(`Entity with ID '${id}' not found in Kernel storage.`);
    }
    if (existing.primitiveType !== 'Resource') {
      throw new Error(`Entity with ID '${id}' is not a Resource.`);
    }
    if (existing.lifecycleState === 'terminal') {
      throw new TerminalEntityMutationError(id);
    }

    const now = new Date().toISOString();

    return this.db.runInTransaction(() => {
      // Atomic SQL update statement using SQLite json_set and json_extract
      const updateStmt = this.db.getRawDb().prepare(`
        UPDATE entities
        SET updated_at = ?,
            data = json_set(
              json_set(data, '$.availableCapacity', json_extract(data, '$.availableCapacity') + ?),
              '$.updatedAt', ?
            )
        WHERE id = ? AND primitive_type = 'Resource'
        RETURNING data
      `);

      const row = updateStmt.get(now, delta, now, id) as { data: string } | undefined;
      if (!row) {
        throw new Error(`Resource with ID '${id}' not found in Kernel storage.`);
      }

      const updatedResource = JSON.parse(row.data) as Resource;

      // Enforce K-INV-08: Resource capacity bounds (throwing rolls back the transaction)
      this.validateResourceCapacity(updatedResource);

      // Append atomic mutation event
      const event: Event = {
        id: this.generateId('evt'),
        primitiveType: 'Event',
        lifecycleState: 'active',
        createdAt: now,
        updatedAt: now,
        eventType: 'ENTITY_MUTATED',
        targetEntityId: updatedResource.id,
        targetEntityType: updatedResource.primitiveType,
        actorPersonId,
        payload: {
          mutationType: 'CAPACITY_ADJUSTMENT',
          delta,
          previousCapacity: (existing as Resource).availableCapacity,
          newCapacity: updatedResource.availableCapacity,
        },
        timestamp: now,
      };
      this.db.appendEvent(event);

      return updatedResource;
    });
  }

  /**
   * Get all recorded events for an entity (from the append-only ledger)
   */
  public getEntityEvents(entityId: string): Event[] {
    return this.db.getEventsForEntity(entityId);
  }

  /**
   * Get all events in the ledger
   */
  public getAllEvents(): Event[] {
    return this.db.getAllEvents();
  }
}
