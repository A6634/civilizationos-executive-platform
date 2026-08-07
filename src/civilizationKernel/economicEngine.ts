/**
 * ECONOMIC ENGINE
 * 
 * Unified economic runtime managing capital allocations, budgets, physical/digital
 * assets, procurement workflows, smart contracts, real-time cashflow,
 * and macroeconomic/resource simulations.
 */

import { governanceFabric } from '../platform/governanceFabric';
import { eventBus } from '../platform/eventBus';

export interface CapitalAccount {
  accountId: string;
  institutionId: string;
  accountName: string;
  currency: string;
  balanceUsd: number;
  reservedUsd: number;
  updatedAt: string;
}

export interface EconomicContract {
  contractId: string;
  title: string;
  buyerInstitutionId: string;
  supplierInstitutionId: string;
  totalValueUsd: number;
  terms: string[];
  status: 'DRAFT' | 'ACTIVE' | 'FULFILLED' | 'TERMINATED';
  createdAt: string;
}

export class EconomicEngine {
  private accounts = new Map<string, CapitalAccount>();
  private contracts = new Map<string, EconomicContract>();

  public createAccount(institutionId: string, accountName: string, initialBalanceUsd: number): CapitalAccount {
    const account: CapitalAccount = {
      accountId: `acc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      institutionId,
      accountName,
      currency: 'USD',
      balanceUsd: initialBalanceUsd,
      reservedUsd: 0,
      updatedAt: new Date().toISOString()
    };

    this.accounts.set(account.accountId, account);
    return account;
  }

  public getAccount(accountId: string): CapitalAccount | undefined {
    return this.accounts.get(accountId);
  }

  public executeProcurementContract(
    buyerInstitutionId: string,
    supplierInstitutionId: string,
    buyerAccountId: string,
    title: string,
    valueUsd: number,
    terms: string[]
  ): { success: boolean; contract?: EconomicContract; message: string } {
    const buyerAccount = this.accounts.get(buyerAccountId);
    if (!buyerAccount) {
      return { success: false, message: `Buyer account ${buyerAccountId} not found.` };
    }

    if (buyerAccount.balanceUsd - buyerAccount.reservedUsd < valueUsd) {
      return { success: false, message: `Insufficient liquidity ($${buyerAccount.balanceUsd - buyerAccount.reservedUsd} available < $${valueUsd} requested).` };
    }

    // Evaluate governance thresholds
    const gov = governanceFabric.evaluateGovernance({
      action: 'PROCUREMENT_CONTRACT_EXECUTION',
      valueUsd,
      institutionId: buyerInstitutionId
    });

    if (!gov.allowed) {
      return { success: false, message: `Governance rejected procurement: ${gov.explanation}` };
    }

    // Reserve capital and generate contract
    buyerAccount.reservedUsd += valueUsd;
    buyerAccount.updatedAt = new Date().toISOString();

    const contract: EconomicContract = {
      contractId: `ctr-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title,
      buyerInstitutionId,
      supplierInstitutionId,
      totalValueUsd: valueUsd,
      terms,
      status: 'ACTIVE',
      createdAt: new Date().toISOString()
    };

    this.contracts.set(contract.contractId, contract);

    eventBus.publish('ECONOMIC_CONTRACT_EXECUTED', 'EconomicEngine', {
      contractId: contract.contractId,
      valueUsd,
      buyerInstitutionId
    });

    return {
      success: true,
      contract,
      message: `Contract '${title}' executed successfully for $${valueUsd}.`
    };
  }

  public simulateMacroeconomicShift(growthRate: number, inflationRate: number): {
    projectedTotalLiquidityUsd: number;
    accountAdjustmentsCount: number;
  } {
    let totalLiquidity = 0;
    let count = 0;

    for (const acc of this.accounts.values()) {
      const netMultiplier = 1 + (growthRate - inflationRate);
      acc.balanceUsd = Math.round(acc.balanceUsd * netMultiplier * 100) / 100;
      acc.updatedAt = new Date().toISOString();
      totalLiquidity += acc.balanceUsd;
      count++;
    }

    return { projectedTotalLiquidityUsd: totalLiquidity, accountAdjustmentsCount: count };
  }

  public getAllAccounts(): CapitalAccount[] {
    return Array.from(this.accounts.values());
  }

  public getAllContracts(): EconomicContract[] {
    return Array.from(this.contracts.values());
  }
}

export const economicEngine = new EconomicEngine();
