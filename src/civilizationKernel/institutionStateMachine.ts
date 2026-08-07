/**
 * INSTITUTION STATE MACHINE
 * 
 * Manages formal lifecycle states for institutions operating within CivilizationOS.
 * States: Draft | Planning | Formation | Operational | Scaling | Transformation | Crisis | Recovery | Dormant | Archived.
 * All state transitions are governed and audited.
 */

import { governanceFabric } from '../platform/governanceFabric';
import { eventBus } from '../platform/eventBus';

export type InstitutionLifecycleState =
  | 'DRAFT'
  | 'PLANNING'
  | 'FORMATION'
  | 'OPERATIONAL'
  | 'SCALING'
  | 'TRANSFORMATION'
  | 'CRISIS'
  | 'RECOVERY'
  | 'DORMANT'
  | 'ARCHIVED';

export interface InstitutionStateRecord {
  institutionId: string;
  name: string;
  currentState: InstitutionLifecycleState;
  previousState?: InstitutionLifecycleState;
  updatedAt: string;
  reason: string;
  authorizedBy: string;
  history: Array<{
    from: InstitutionLifecycleState;
    to: InstitutionLifecycleState;
    timestamp: string;
    reason: string;
    authorizedBy: string;
  }>;
}

const VALID_TRANSITIONS: Record<InstitutionLifecycleState, InstitutionLifecycleState[]> = {
  DRAFT: ['PLANNING', 'ARCHIVED'],
  PLANNING: ['FORMATION', 'DRAFT', 'ARCHIVED'],
  FORMATION: ['OPERATIONAL', 'PLANNING', 'ARCHIVED'],
  OPERATIONAL: ['SCALING', 'TRANSFORMATION', 'CRISIS', 'DORMANT', 'ARCHIVED'],
  SCALING: ['OPERATIONAL', 'TRANSFORMATION', 'CRISIS', 'DORMANT'],
  TRANSFORMATION: ['OPERATIONAL', 'SCALING', 'CRISIS'],
  CRISIS: ['RECOVERY', 'DORMANT', 'ARCHIVED'],
  RECOVERY: ['OPERATIONAL', 'CRISIS', 'DORMANT'],
  DORMANT: ['RECOVERY', 'OPERATIONAL', 'ARCHIVED'],
  ARCHIVED: [] // Terminal state unless overridden by constitutional amendment
};

export class InstitutionStateMachine {
  private records = new Map<string, InstitutionStateRecord>();

  public createInstitution(institutionId: string, name: string, authorizedBy: string): InstitutionStateRecord {
    const record: InstitutionStateRecord = {
      institutionId,
      name,
      currentState: 'DRAFT',
      updatedAt: new Date().toISOString(),
      reason: 'Initial creation of institution entity',
      authorizedBy,
      history: []
    };
    this.records.get(institutionId);
    this.records.set(institutionId, record);

    eventBus.publish('INSTITUTION_CREATED', 'StateMachine', {
      institutionId,
      name,
      state: 'DRAFT',
      authorizedBy
    });

    return record;
  }

  public getInstitutionState(institutionId: string): InstitutionStateRecord | undefined {
    return this.records.get(institutionId);
  }

  public transitionState(
    institutionId: string,
    targetState: InstitutionLifecycleState,
    reason: string,
    authorizedBy: string
  ): { success: boolean; message: string; record?: InstitutionStateRecord } {
    const record = this.records.get(institutionId);
    if (!record) {
      return { success: false, message: `Institution ${institutionId} does not exist.` };
    }

    const currentState = record.currentState;
    const allowedTargets = VALID_TRANSITIONS[currentState] || [];

    if (!allowedTargets.includes(targetState)) {
      return {
        success: false,
        message: `Invalid state transition from ${currentState} to ${targetState}. Allowed: [${allowedTargets.join(', ')}]`
      };
    }

    // Evaluate governance before transition
    const gov = governanceFabric.evaluateGovernance({
      action: 'INSTITUTION_STATE_TRANSITION',
      institutionId,
      currentState,
      targetState,
      authorizedBy,
      valueUsd: targetState === 'CRISIS' || targetState === 'TRANSFORMATION' ? 100000 : 0
    });

    if (!gov.allowed) {
      return {
        success: false,
        message: `Governance rejected transition from ${currentState} to ${targetState}: ${gov.explanation}`
      };
    }

    // Apply transition
    record.previousState = currentState;
    record.currentState = targetState;
    record.updatedAt = new Date().toISOString();
    record.reason = reason;
    record.authorizedBy = authorizedBy;
    record.history.push({
      from: currentState,
      to: targetState,
      timestamp: record.updatedAt,
      reason,
      authorizedBy
    });

    eventBus.publish('INSTITUTION_STATE_CHANGED', 'StateMachine', {
      institutionId,
      from: currentState,
      to: targetState,
      reason,
      authorizedBy
    });

    return {
      success: true,
      message: `Institution ${institutionId} state transitioned to ${targetState}.`,
      record
    };
  }

  public getAllInstitutions(): InstitutionStateRecord[] {
    return Array.from(this.records.values());
  }
}

export const institutionStateMachine = new InstitutionStateMachine();
