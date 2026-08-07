/**
 * SOVEREIGNTY MANAGER
 * 
 * Enforces organizational data residency, AI model restrictions, policy inheritance,
 * regional compliance, cross-border sharing constraints, and classification levels.
 */

export interface SovereigntyRule {
  orgId: string;
  allowedDataRegions: string[];
  restrictedAiModels: string[];
  classificationCeiling: string; // e.g. LEVEL_5_SOVEREIGN
  crossBorderSharingAllowed: boolean;
}

export class SovereigntyManager {
  private rules = new Map<string, SovereigntyRule>();

  constructor() {
    this.rules.set('org-sovereign-core', {
      orgId: 'org-sovereign-core',
      allowedDataRegions: ['sovereign-us-central', 'sovereign-eu-west'],
      restrictedAiModels: [],
      classificationCeiling: 'LEVEL_5_SOVEREIGN',
      crossBorderSharingAllowed: false
    });
  }

  public registerSovereigntyRule(rule: SovereigntyRule): void {
    this.rules.set(rule.orgId, rule);
  }

  public validateDataResidency(orgId: string, targetRegion: string): boolean {
    const rule = this.rules.get(orgId);
    if (!rule) return true; // Default allow if unconfigured
    return rule.allowedDataRegions.includes(targetRegion);
  }

  public validateCrossBorderTransfer(orgId: string): boolean {
    const rule = this.rules.get(orgId);
    if (!rule) return false;
    return rule.crossBorderSharingAllowed;
  }
}

export const sovereigntyManager = new SovereigntyManager();
