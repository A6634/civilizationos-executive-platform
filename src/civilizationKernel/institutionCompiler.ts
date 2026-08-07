/**
 * INSTITUTION COMPILER
 * 
 * Compiles high-level natural language specification or institutional specs into
 * canonical organizational structures, capabilities, policies, departments,
 * workflows, permissions, knowledge graph nodes, and digital twins.
 */

import { institutionStateMachine } from './institutionStateMachine';
import { unifiedKnowledgeFabric } from '../platform/knowledgeFabric';
import { governanceFabric } from '../platform/governanceFabric';
import { eventBus } from '../platform/eventBus';

export interface InstitutionSpecInput {
  name: string;
  missionStatement: string;
  domain: string;
  initialBudgetUsd: number;
  departments: string[];
  keyPolicies: string[];
  authorizedBy: string;
}

export interface CompiledInstitution {
  institutionId: string;
  name: string;
  canonicalOrgId: string;
  departments: Array<{ id: string; name: string; roles: string[] }>;
  capabilities: Array<{ id: string; name: string; category: string }>;
  policies: Array<{ id: string; title: string; priority: number }>;
  workflows: Array<{ id: string; name: string; stepsCount: number }>;
  knowledgeGraphNodesCount: number;
  digitalTwinId: string;
  compiledAt: string;
}

export class InstitutionCompiler {
  public compileInstitution(spec: InstitutionSpecInput): CompiledInstitution {
    const institutionId = `inst-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    // 1. Register state machine entity
    institutionStateMachine.createInstitution(institutionId, spec.name, spec.authorizedBy);
    institutionStateMachine.transitionState(institutionId, 'PLANNING', 'Compiling institutional parameters', spec.authorizedBy);

    // 2. Generate canonical departments & roles
    const compiledDepartments = spec.departments.map((deptName, idx) => ({
      id: `dept-${idx + 1}-${deptName.toLowerCase().replace(/\s+/g, '-')}`,
      name: deptName,
      roles: ['Chief ' + deptName + ' Officer', deptName + ' Specialist', 'Auditor']
    }));

    // 3. Synthesize capabilities
    const compiledCapabilities = [
      { id: `cap-${institutionId}-exec`, name: `${spec.domain} Executive Action`, category: 'EXECUTIVE' },
      { id: `cap-${institutionId}-audit`, name: `${spec.domain} Governance Audit`, category: 'GOVERNANCE' },
      { id: `cap-${institutionId}-ops`, name: `${spec.domain} Operational Workflow`, category: 'OPERATIONS' }
    ];

    // 4. Synthesize constitutional policies
    const compiledPolicies = spec.keyPolicies.map((polText, idx) => {
      const polId = `pol-${institutionId}-${idx + 1}`;
      governanceFabric.registerPolicy({
        id: polId,
        name: `${spec.name} Policy: ${polText}`,
        scope: 'ORGANIZATION',
        ruleExpression: 'valueUsd <= initialBudgetUsd',
        effect: 'DENY',
        explanation: polText,
        version: '1.0.0',
        active: true,
        priority: 10 + idx
      });
      return { id: polId, title: polText, priority: 10 + idx };
    });

    // 5. Synthesize default workflow
    const compiledWorkflows = [
      { id: `wf-${institutionId}-primary`, name: `${spec.name} Standard Operating Workflow`, stepsCount: 4 }
    ];

    // 6. Integrate Knowledge Fabric Nodes
    unifiedKnowledgeFabric.registerKnowledgeNode({
      id: `node-${institutionId}-root`,
      kind: 'GRAPH_NODE',
      title: `${spec.name} Knowledge Node`,
      summary: spec.missionStatement,
      crossReferences: []
    });

    // 7. Initialize Digital Twin Reference
    const digitalTwinId = `twin-${institutionId}-core`;

    // Finalize state transition to FORMATION
    institutionStateMachine.transitionState(institutionId, 'FORMATION', 'Compilation completed successfully', spec.authorizedBy);

    const result: CompiledInstitution = {
      institutionId,
      name: spec.name,
      canonicalOrgId: `org-${institutionId}`,
      departments: compiledDepartments,
      capabilities: compiledCapabilities,
      policies: compiledPolicies,
      workflows: compiledWorkflows,
      knowledgeGraphNodesCount: 1,
      digitalTwinId,
      compiledAt: new Date().toISOString()
    };

    eventBus.publish('INSTITUTION_COMPILED', 'Compiler', {
      institutionId,
      name: spec.name,
      departmentsCount: compiledDepartments.length
    });

    return result;
  }
}

export const institutionCompiler = new InstitutionCompiler();
