/**
 * FEDERATION LAYER
 * 
 * Multi-Organization, Multi-Region, Multi-Cloud, and Multi-Sovereignty interfaces.
 * Provides Cross-Organization Trust, Federated Audit, and Cross-Org Messaging.
 */

export type IdentityProviderProtocol = 'SSO' | 'OAUTH2' | 'OIDC' | 'SAML' | 'CUSTOM_FEDERATED';

export interface IdentityProviderConfig {
  providerId: string;
  name: string;
  protocol: IdentityProviderProtocol;
  issuerUrl: string;
  clientId: string;
  tenantId: string;
  enabled: boolean;
  metadata?: Record<string, any>;
}

export interface TenantIsolationPolicy {
  tenantId: string;
  dataIsolationMode: 'AIRGAPPED' | 'ENCRYPTED_LOGICAL' | 'ROW_LEVEL' | 'FEDERATED_SHARED';
  allowedRegions: string[];
  maxResourceQuotaUsd: number;
}

export interface DelegatedAdminRole {
  roleId: string;
  adminEmail: string;
  orgId: string;
  grantedCapabilities: string[];
}

export interface FederatedMessage {
  id: string;
  sourceOrgId: string;
  targetOrgId: string;
  payloadType: string;
  data: Record<string, any>;
  timestamp: string;
  signature: string;
}

export interface TrustRelationship {
  partnerOrgId: string;
  trustLevel: 'FULL' | 'VERIFIED_DELEGATE' | 'LIMITED_AUDIT' | 'RESTRICTED';
  activeSince: string;
  allowedCapabilities: string[];
}

export class FederationRuntime {
  private trustMatrix: Map<string, TrustRelationship[]> = new Map();
  private auditLog: FederatedMessage[] = [];
  private identityProviders: Map<string, IdentityProviderConfig> = new Map();
  private tenantIsolationPolicies: Map<string, TenantIsolationPolicy> = new Map();
  private delegatedAdmins: Map<string, DelegatedAdminRole[]> = new Map();

  constructor() {
    this.bootstrapStandardFederation();
  }

  public registerIdentityProvider(config: IdentityProviderConfig): void {
    this.identityProviders.set(config.providerId, config);
  }

  public getIdentityProvider(providerId: string): IdentityProviderConfig | undefined {
    return this.identityProviders.get(providerId);
  }

  public getAllIdentityProviders(): IdentityProviderConfig[] {
    return Array.from(this.identityProviders.values());
  }

  public setTenantIsolationPolicy(policy: TenantIsolationPolicy): void {
    this.tenantIsolationPolicies.set(policy.tenantId, policy);
  }

  public getTenantIsolationPolicy(tenantId: string): TenantIsolationPolicy | undefined {
    return this.tenantIsolationPolicies.get(tenantId);
  }

  public verifyTenantAccess(sourceTenantId: string, targetTenantId: string): boolean {
    if (sourceTenantId === targetTenantId) return true;
    const policy = this.tenantIsolationPolicies.get(targetTenantId);
    if (!policy) return false;
    if (policy.dataIsolationMode === 'AIRGAPPED') return false;
    return true;
  }

  public grantDelegatedAdminRole(role: DelegatedAdminRole): void {
    const roles = this.delegatedAdmins.get(role.orgId) || [];
    roles.push(role);
    this.delegatedAdmins.set(role.orgId, roles);
  }

  public getDelegatedAdminRoles(orgId: string): DelegatedAdminRole[] {
    return this.delegatedAdmins.get(orgId) || [];
  }

  public registerTrust(orgId: string, trust: TrustRelationship): void {
    const list = this.trustMatrix.get(orgId) || [];
    list.push(trust);
    this.trustMatrix.set(orgId, list);
  }

  public getTrustRelationships(orgId: string): TrustRelationship[] {
    return this.trustMatrix.get(orgId) || [];
  }

  public verifyCrossOrgPermission(sourceOrgId: string, targetOrgId: string, capability: string): boolean {
    if (sourceOrgId === targetOrgId) return true;
    const trusts = this.getTrustRelationships(sourceOrgId);
    const rel = trusts.find(t => t.partnerOrgId === targetOrgId);
    if (!rel) return false;
    return rel.allowedCapabilities.includes('*') || rel.allowedCapabilities.includes(capability);
  }

  public sendFederatedMessage(msg: Omit<FederatedMessage, 'id' | 'timestamp'>): FederatedMessage {
    const fullMsg: FederatedMessage = {
      ...msg,
      id: `fed-msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString()
    };
    this.auditLog.push(fullMsg);
    return fullMsg;
  }

  public getFederatedAuditTrail(): FederatedMessage[] {
    return this.auditLog;
  }

  private bootstrapStandardFederation(): void {
    this.trustMatrix.set('org-as-group', [
      {
        partnerOrgId: 'org-tasin-edu',
        trustLevel: 'VERIFIED_DELEGATE',
        activeSince: new Date().toISOString(),
        allowedCapabilities: ['READ_METRICS', 'VERIFY_COMPLIANCE']
      },
      {
        partnerOrgId: 'org-braqmind-defense',
        trustLevel: 'FULL',
        activeSince: new Date().toISOString(),
        allowedCapabilities: ['*']
      }
    ]);

    // Configurable Identity Providers
    this.registerIdentityProvider({
      providerId: 'idp-oidc-keycloak',
      name: 'Enterprise Keycloak OIDC Provider',
      protocol: 'OIDC',
      issuerUrl: 'https://sso.enterprise.internal/realms/civilizationos',
      clientId: 'civos-sovereign-app',
      tenantId: 'tenant-as-group',
      enabled: true
    });

    this.registerIdentityProvider({
      providerId: 'idp-saml-okta',
      name: 'Okta Enterprise SAML v2',
      protocol: 'SAML',
      issuerUrl: 'https://okta.enterprise.internal/app/civos/sso/saml',
      clientId: 'okta-civos-sp',
      tenantId: 'tenant-as-group',
      enabled: true
    });

    // Tenant Isolation
    this.setTenantIsolationPolicy({
      tenantId: 'tenant-as-group',
      dataIsolationMode: 'ENCRYPTED_LOGICAL',
      allowedRegions: ['sovereign-us-central', 'sovereign-eu-west'],
      maxResourceQuotaUsd: 50000
    });
  }
}

export const federationRuntime = new FederationRuntime();
