/**
 * EXECUTION CONTRACT ENGINE
 * 
 * Formal contractual agreements signed by every runtime and module before execution.
 * Defines Inputs, Outputs, Dependencies, Policies, Permissions, Failure Modes, and Recovery Modes.
 */

import { eventBus } from '../platform/eventBus';

export interface ExecutionContractSpec {
  contractId: string;
  runtimeId: string;
  runtimeVersion: string;
  declaredInputs: string[];
  declaredOutputs: string[];
  requiredDependencies: string[];
  enforcedPolicies: string[];
  grantedPermissions: string[];
  failureModes: Array<{ code: string; condition: string }>;
  recoveryModes: Array<{ mode: 'RESTART' | 'ROLLBACK' | 'DEGRADE' | 'QUARANTINE'; triggerCode: string }>;
  signedByOwner: string;
  signedAt: string;
}

export class ExecutionContractEngine {
  private contracts = new Map<string, ExecutionContractSpec>();

  public signContract(contract: Omit<ExecutionContractSpec, 'contractId' | 'signedAt'>): ExecutionContractSpec {
    const fullContract: ExecutionContractSpec = {
      ...contract,
      contractId: `exec-contract-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      signedAt: new Date().toISOString()
    };

    this.contracts.set(fullContract.runtimeId, fullContract);
    eventBus.publish('EXECUTION_CONTRACT_SIGNED', 'ContractEngine', {
      contractId: fullContract.contractId,
      runtimeId: fullContract.runtimeId
    });

    return fullContract;
  }

  public verifyContractCompliance(
    runtimeId: string,
    action: { inputKeys: string[]; requestedPermissions: string[] }
  ): { compliant: boolean; violations: string[] } {
    const contract = this.contracts.get(runtimeId);
    if (!contract) {
      return { compliant: false, violations: [`No signed execution contract found for runtime '${runtimeId}'.`] };
    }

    const violations: string[] = [];

    // Check inputs
    for (const key of action.inputKeys) {
      if (!contract.declaredInputs.includes(key) && !contract.declaredInputs.includes('*')) {
        violations.push(`Input '${key}' not declared in execution contract.`);
      }
    }

    // Check permissions
    for (const perm of action.requestedPermissions) {
      if (!contract.grantedPermissions.includes(perm) && !contract.grantedPermissions.includes('*')) {
        violations.push(`Permission '${perm}' not granted by execution contract.`);
      }
    }

    return {
      compliant: violations.length === 0,
      violations
    };
  }

  public getContract(runtimeId: string): ExecutionContractSpec | undefined {
    return this.contracts.get(runtimeId);
  }

  public getAllContracts(): ExecutionContractSpec[] {
    return Array.from(this.contracts.values());
  }
}

export const executionContractEngine = new ExecutionContractEngine();
