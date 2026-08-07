/**
 * CIVILIZATION LANGUAGE (UNIVERSAL ONTOLOGY)
 * 
 * Provides a unified, collision-free ontology and taxonomy for all entities,
 * capabilities, actions, policies, and events in CivilizationOS.
 */

export type UniversalEntityType =
  | 'INSTITUTION'
  | 'DEPARTMENT'
  | 'ROLE'
  | 'PERSON'
  | 'AGENT'
  | 'CAPABILITY'
  | 'POLICY'
  | 'WORKFLOW'
  | 'ASSET'
  | 'CONTRACT'
  | 'MISSION'
  | 'DECISION'
  | 'EVIDENCE'
  | 'EVENT'
  | 'METRIC';

export interface OntologyTerm {
  id: string;
  symbol: string;
  name: string;
  type: UniversalEntityType;
  description: string;
  category: string;
  aliases: string[];
  parentTermId?: string;
  properties: Record<string, string>; // property key -> data type
}

export class CivilizationOntologyRegistry {
  private terms = new Map<string, OntologyTerm>();

  constructor() {
    this.seedDefaultOntology();
  }

  private seedDefaultOntology(): void {
    const defaultTerms: OntologyTerm[] = [
      {
        id: 'ont-inst-01',
        symbol: 'CIVILIZATION_INSTITUTION',
        name: 'Institution',
        type: 'INSTITUTION',
        description: 'Autonomous, governed organizational unit operating in CivilizationOS.',
        category: 'GOVERNANCE',
        aliases: ['Organization', 'Enterprise', 'SovereignBody'],
        properties: { state: 'string', constitutionId: 'string', missionId: 'string' }
      },
      {
        id: 'ont-agent-01',
        symbol: 'CIVILIZATION_AGENT',
        name: 'Autonomous Agent',
        type: 'AGENT',
        description: 'Governed AI node or actor capable of executing actions within capability constraints.',
        category: 'INTELLIGENCE',
        aliases: ['AiWorker', 'SyntheticNode', 'CognitiveAgent'],
        properties: { clearancelEvel: 'number', provider: 'string', ownerRole: 'string' }
      },
      {
        id: 'ont-cap-01',
        symbol: 'CIVILIZATION_CAPABILITY',
        name: 'Capability',
        type: 'CAPABILITY',
        description: 'Verifiable skill, permission, or function executable by a node or role.',
        category: 'EXECUTION',
        aliases: ['Skill', 'PermissionGrant', 'ExecutableFunction'],
        properties: { scope: 'string', riskRating: 'string' }
      },
      {
        id: 'ont-pol-01',
        symbol: 'CIVILIZATION_POLICY',
        name: 'Constitutional Policy',
        type: 'POLICY',
        description: 'Invariant rule evaluating actions and decisions against governance thresholds.',
        category: 'GOVERNANCE',
        aliases: ['Rule', 'Invariant', 'GovernanceConstraint'],
        properties: { enforceability: 'string', priority: 'number' }
      },
      {
        id: 'ont-miss-01',
        symbol: 'CIVILIZATION_MISSION',
        name: 'Mission',
        type: 'MISSION',
        description: 'High-level strategic objective decomposed into executable programs and milestones.',
        category: 'STRATEGY',
        aliases: ['StrategicObjective', 'Goal'],
        properties: { targetDate: 'string', targetMetric: 'string' }
      }
    ];

    for (const term of defaultTerms) {
      this.registerTerm(term);
    }
  }

  public registerTerm(term: OntologyTerm): void {
    this.terms.set(term.id, term);
    this.terms.set(term.symbol, term);
  }

  public getTerm(idOrSymbol: string): OntologyTerm | undefined {
    return this.terms.get(idOrSymbol);
  }

  public searchOntology(query: string): OntologyTerm[] {
    const q = query.toLowerCase();
    const results: OntologyTerm[] = [];
    const seen = new Set<string>();

    for (const term of this.terms.values()) {
      if (seen.has(term.id)) continue;
      if (
        term.name.toLowerCase().includes(q) ||
        term.symbol.toLowerCase().includes(q) ||
        term.description.toLowerCase().includes(q) ||
        term.aliases.some(a => a.toLowerCase().includes(q))
      ) {
        seen.add(term.id);
        results.push(term);
      }
    }
    return results;
  }

  public getAllTerms(): OntologyTerm[] {
    const seen = new Set<string>();
    const list: OntologyTerm[] = [];
    for (const term of this.terms.values()) {
      if (!seen.has(term.id)) {
        seen.add(term.id);
        list.push(term);
      }
    }
    return list;
  }
}

export const civilizationOntology = new CivilizationOntologyRegistry();
