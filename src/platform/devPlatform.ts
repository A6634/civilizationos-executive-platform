/**
 * DEVELOPER PLATFORM & GENERATORS
 * 
 * Provides CLI, SDK, Module Templates, Schema Builder, Workflow Builder,
 * and Plugin Testing Harness for CivilizationOS developers.
 */

import { universalAPIFabric } from './apiFabric';
import { domainSDK } from './domainSDK';
import { pluginRuntimeEngine } from './pluginRuntime';
import { commandRuntimeEngine } from './commandRuntime';
import { policyRuntimeEngine } from './policyRuntime';
import { universalConfigEngine } from './configEngine';

export interface GeneratedModuleTemplate {
  moduleId: string;
  files: Array<{ path: string; content: string }>;
}

export class DeveloperPlatform {
  public generateModuleTemplate(moduleId: string, moduleName: string): GeneratedModuleTemplate {
    return {
      moduleId,
      files: [
        {
          path: `src/modules/${moduleId}/index.ts`,
          content: `
import { moduleRuntimeEngine } from '../../platform';

moduleRuntimeEngine.registerModuleDescriptor({
  id: '${moduleId}',
  name: '${moduleName}',
  version: '1.0.0',
  category: 'DOMAIN',
  description: 'Auto-generated CivilizationOS domain module.',
  entryPoint: 'src/modules/${moduleId}/index.ts',
  dependencies: [],
  capabilities: ['${moduleId}:execute']
});
`
        }
      ]
    };
  }

  public validateSchemaSpec(schema: Record<string, any>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    if (!schema || typeof schema !== 'object') {
      errors.push('Schema must be a valid non-null object.');
    } else {
      if (!schema.title) errors.push('Schema missing required field "title".');
    }
    return {
      valid: errors.length === 0,
      errors
    };
  }

  // Live Auto-Generated Documentation Set from Runtime Metadata
  public generateAPIDocumentation(): string {
    const endpoints = universalAPIFabric.getAllEndpoints();
    return `# CivilizationOS Universal API Reference\n\nGenerated: ${new Date().toISOString()}\nTotal Endpoints: ${endpoints.length}\n\n` +
      endpoints.map(e => `### \`${e.method || 'POST'}\` ${e.pathOrTopic}\n- **Summary**: ${e.summary}\n- **Required Capabilities**: \`${e.requiredCapabilities.join(', ') || 'None'}\``).join('\n\n');
  }

  public generateDomainPackSpecsDoc(): string {
    const packs = domainSDK.getAllDomainPacks();
    return `# Domain Pack Specifications\n\nGenerated: ${new Date().toISOString()}\nTotal Packs: ${packs.length}\n\n` +
      packs.map(p => `### ${p.name} (\`${p.id}\` v${p.version})\n- **Capabilities**: ${p.capabilities?.join(', ') || 'None'}\n- **Entities**: ${p.entities?.length || 0}\n- **Workflows**: ${p.workflows?.length || 0}`).join('\n\n');
  }

  public generatePluginSpecsDoc(): string {
    const plugins = pluginRuntimeEngine.getAllPlugins();
    return `# Plugin Runtime Specifications\n\nGenerated: ${new Date().toISOString()}\nTotal Registered Plugins: ${plugins.length}\n\n` +
      plugins.map(p => `### ${p.name} (\`${p.id}\` v${p.version})\n- **Target Domain**: \`${p.targetDomain}\``).join('\n\n');
  }

  public generateCommandSchemasDoc(): string {
    const handlers = commandRuntimeEngine.getRegisteredHandlers();
    return `# Command Schema Catalog\n\nGenerated: ${new Date().toISOString()}\nTotal Command Handlers: ${handlers.length}\n\n` +
      handlers.map(h => `### Command: \`${h}\` \n- **Handler**: Registered in CommandRuntimeEngine`).join('\n\n');
  }

  public generatePolicyCatalogDoc(): string {
    const policies = policyRuntimeEngine.getAllPolicies();
    return `# Sovereign Policy Catalog\n\nGenerated: ${new Date().toISOString()}\nTotal Active Policies: ${policies.length}\n\n` +
      policies.map(p => `### ${p.name} (\`${p.id}\`)\n- **Category**: \`${p.category}\` \n- **Enforcement Level**: \`${p.enforcementLevel}\``).join('\n\n');
  }

  public generateEventCatalogDoc(): string {
    return `# CivilizationOS Event Catalog\n\nGenerated: ${new Date().toISOString()}\n\nStandard Events:\n- \`CIVILIZATION_COMMAND_SUBMITTED\`\n- \`CIVILIZATION_POLICY_EVALUATED\`\n- \`CIVILIZATION_RUNTIME_STATE_CHANGED\`\n- \`CIVILIZATION_RUNTIME_UPGRADED\`\n- \`CIVILIZATION_RUNTIME_RECOVERED\`\n- \`CIVILIZATION_SIMULATION_EXECUTED\``;
  }

  public generateDeploymentGuidesDoc(): string {
    const activeProfile = universalConfigEngine.getActiveDeploymentProfile();
    return `# Deployment Guide & Profile Reference\n\nGenerated: ${new Date().toISOString()}\n\nActive Profile: **${activeProfile.profileName}** (\`${activeProfile.profileType}\`)\n- Internet Allowed: ${activeProfile.allowExternalInternet}\n- Public Cloud AI: ${activeProfile.allowPublicCloudAI}\n- Multi-Tenant: ${activeProfile.multiTenantEnabled}\n- Federation: ${activeProfile.federationEnabled}\n- Air-Gap Strictness: \`${activeProfile.airgapStrictLevel}\`\n- Security Level: \`${activeProfile.securityEnforcementLevel}\``;
  }

  public generateFullUniversalDocSet(): Record<string, string> {
    return {
      'API_REFERENCE.md': this.generateAPIDocumentation(),
      'DOMAIN_PACKS.md': this.generateDomainPackSpecsDoc(),
      'PLUGINS.md': this.generatePluginSpecsDoc(),
      'COMMAND_SCHEMAS.md': this.generateCommandSchemasDoc(),
      'POLICY_CATALOG.md': this.generatePolicyCatalogDoc(),
      'EVENT_CATALOG.md': this.generateEventCatalogDoc(),
      'DEPLOYMENT_GUIDE.md': this.generateDeploymentGuidesDoc()
    };
  }
}

export const developerPlatform = new DeveloperPlatform();
