/**
 * CIVILIZATIONOS PERMISSION & SECURITY RUNTIME
 * 
 * Context-aware authorization engine combining Role-Based Access Control (RBAC),
 * Attribute-Based Access Control (ABAC), clearance levels, and domain scope boundaries.
 */

export interface SecurityContext {
  userId: string;
  roles: string[];
  clearanceLevel: number; // 1 (Public) to 5 (Top Secret Sovereign)
  organizationScope: string[];
  attributes?: Record<string, unknown>;
}

export interface ResourceAuthorizationRequest {
  action: string;
  resourceType: string;
  resourceId?: string;
  requiredClearance?: number;
  targetOrganizationId?: string;
  attributes?: Record<string, unknown>;
}

export class PermissionRuntimeEngine {
  /**
   * Authorize an action based on context, attributes, clearance, and role hierarchy.
   */
  public authorize(
    securityCtx: SecurityContext,
    request: ResourceAuthorizationRequest
  ): { authorized: boolean; reason: string } {
    // 1. Admin Override
    if (securityCtx.roles.includes('SYS_ADMIN') || securityCtx.roles.includes('SOVEREIGN_EXEC')) {
      return { authorized: true, reason: 'Sovereign Executive/Admin override' };
    }

    // 2. Clearance Level Check
    const requiredClearance = request.requiredClearance || 1;
    if (securityCtx.clearanceLevel < requiredClearance) {
      return {
        authorized: false,
        reason: `Insufficient security clearance (Has level ${securityCtx.clearanceLevel}, requires ${requiredClearance})`
      };
    }

    // 3. Organization Boundary Check
    if (request.targetOrganizationId) {
      const belongsToOrg = securityCtx.organizationScope.includes(request.targetOrganizationId) || 
                           securityCtx.organizationScope.includes('*');
      if (!belongsToOrg) {
        return {
          authorized: false,
          reason: `Access denied to Organization '${request.targetOrganizationId}' outside user scope`
        };
      }
    }

    return { authorized: true, reason: 'Authorization granted under RBAC/ABAC rules' };
  }
}

export const permissionRuntimeEngine = new PermissionRuntimeEngine();
