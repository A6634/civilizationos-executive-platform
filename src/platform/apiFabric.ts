/**
 * UNIVERSAL API FABRIC
 * 
 * Provides unified registration, discovery, and dispatch for REST, GraphQL,
 * gRPC, Event, Streaming, Command, and Workflow APIs across all platform runtimes.
 */

export interface APIEndpointDefinition {
  id: string;
  protocol: 'REST' | 'GraphQL' | 'gRPC' | 'Event' | 'Streaming' | 'Command' | 'Workflow';
  pathOrTopic: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  summary: string;
  requiredCapabilities: string[];
  handler: (params: any, payload: any) => Promise<any>;
}

export class UniversalAPIFabric {
  private endpoints = new Map<string, APIEndpointDefinition>();

  public registerEndpoint(endpoint: APIEndpointDefinition): void {
    this.endpoints.set(endpoint.id, endpoint);
  }

  public getEndpoint(id: string): APIEndpointDefinition | undefined {
    return this.endpoints.get(id);
  }

  public getAllEndpoints(): APIEndpointDefinition[] {
    return Array.from(this.endpoints.values());
  }

  public getEndpointsByProtocol(protocol: APIEndpointDefinition['protocol']): APIEndpointDefinition[] {
    return Array.from(this.endpoints.values()).filter(e => e.protocol === protocol);
  }

  public async dispatch(endpointId: string, params: any = {}, payload: any = {}): Promise<any> {
    const ep = this.endpoints.get(endpointId);
    if (!ep) {
      throw new Error(`Endpoint '${endpointId}' not found in UniversalAPIFabric.`);
    }
    return ep.handler(params, payload);
  }
}

export const universalAPIFabric = new UniversalAPIFabric();
