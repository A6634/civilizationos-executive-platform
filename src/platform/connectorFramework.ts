/**
 * UNIVERSAL CONNECTOR FRAMEWORK
 * 
 * Interface layer ensuring no external system integrates directly.
 * Connectors for ERP, CRM, Email, Calendar, HR, IoT, GIS, SCADA, Cloud, Storage,
 * Identity, Messaging, and External AI register as plugins.
 */

export type ProtocolAdapterType =
  | 'REST'
  | 'GRAPHQL'
  | 'GRPC'
  | 'WEBHOOKS'
  | 'MQTT'
  | 'OPC_UA'
  | 'KAFKA'
  | 'AMQP'
  | 'EMAIL'
  | 'FILE_IMPORT_EXPORT';

export interface ConnectorDescriptor {
  id: string;
  name: string;
  category: 'ERP' | 'CRM' | 'EMAIL' | 'CALENDAR' | 'HR' | 'IOT' | 'GIS' | 'SCADA' | 'CLOUD' | 'STORAGE' | 'IDENTITY' | 'MESSAGING' | 'EXTERNAL_AI';
  protocol: ProtocolAdapterType;
  version: string;
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
  capabilities: string[];
  config: Record<string, any>;
  executeAction: (actionName: string, params: Record<string, any>) => Promise<any>;
}

export class UniversalConnectorFramework {
  private connectors = new Map<string, ConnectorDescriptor>();

  constructor() {
    this.bootstrapStandardAdapters();
  }

  public registerConnector(connector: ConnectorDescriptor): void {
    this.connectors.set(connector.id, connector);
  }

  public configureConnectorFromSpec(spec: {
    id: string;
    name: string;
    category: ConnectorDescriptor['category'];
    protocol: ProtocolAdapterType;
    config: Record<string, any>;
    capabilities?: string[];
  }): ConnectorDescriptor {
    const descriptor: ConnectorDescriptor = {
      id: spec.id,
      name: spec.name,
      category: spec.category,
      protocol: spec.protocol,
      version: '1.0.0',
      status: 'CONNECTED',
      capabilities: spec.capabilities || [`${spec.protocol.toLowerCase()}:execute`],
      config: spec.config,
      executeAction: async (actionName, params) => {
        return {
          connectorId: spec.id,
          protocol: spec.protocol,
          action: actionName,
          executedAt: new Date().toISOString(),
          status: 'SUCCESS',
          response: `Executed ${actionName} via ${spec.protocol} adapter. Endpoint: ${spec.config.endpoint || 'internal'}`
        };
      }
    };

    this.registerConnector(descriptor);
    return descriptor;
  }

  public getConnector(id: string): ConnectorDescriptor | undefined {
    return this.connectors.get(id);
  }

  public getAllConnectors(): ConnectorDescriptor[] {
    return Array.from(this.connectors.values());
  }

  public getConnectorsByProtocol(protocol: ProtocolAdapterType): ConnectorDescriptor[] {
    return Array.from(this.connectors.values()).filter(c => c.protocol === protocol);
  }

  public getConnectorsByCategory(category: ConnectorDescriptor['category']): ConnectorDescriptor[] {
    return Array.from(this.connectors.values()).filter(c => c.category === category);
  }

  public async executeAction(connectorId: string, actionName: string, params: Record<string, any> = {}): Promise<any> {
    const conn = this.connectors.get(connectorId);
    if (!conn) throw new Error(`Connector ${connectorId} not registered in Universal Connector Framework.`);
    if (conn.status !== 'CONNECTED') throw new Error(`Connector ${connectorId} is currently ${conn.status}.`);
    return conn.executeAction(actionName, params);
  }

  private bootstrapStandardAdapters(): void {
    const standardSpecs: Array<Parameters<UniversalConnectorFramework['configureConnectorFromSpec']>[0]> = [
      { id: 'conn-rest-enterprise', name: 'Enterprise REST API Gateway Adapter', category: 'ERP', protocol: 'REST', config: { endpoint: 'https://api.enterprise.internal/v1' } },
      { id: 'conn-graphql-unified', name: 'Unified GraphQL Mesh Adapter', category: 'CLOUD', protocol: 'GRAPHQL', config: { endpoint: 'https://graphql.enterprise.internal/query' } },
      { id: 'conn-grpc-telemetry', name: 'High-Throughput gRPC Telemetry Stream', category: 'SCADA', protocol: 'GRPC', config: { host: 'grpc.scada.internal:50051' } },
      { id: 'conn-webhooks-ingress', name: 'Universal Webhook Event Ingress', category: 'MESSAGING', protocol: 'WEBHOOKS', config: { path: '/api/v1/webhooks/ingress' } },
      { id: 'conn-mqtt-iot-mesh', name: 'Industrial IoT MQTT Broker', category: 'IOT', protocol: 'MQTT', config: { broker: 'mqtts://broker.iot.internal:8883' } },
      { id: 'conn-opcua-scada', name: 'OPC-UA Plant Automation Adapter', category: 'SCADA', protocol: 'OPC_UA', config: { endpoint: 'opc.tcp://scada.plant.internal:4840' } },
      { id: 'conn-kafka-eventstream', name: 'Apache Kafka Event Backbone', category: 'MESSAGING', protocol: 'KAFKA', config: { brokers: ['kafka-1.internal:9092', 'kafka-2.internal:9092'] } },
      { id: 'conn-amqp-rabbitmq', name: 'AMQP RabbitMQ Message Broker', category: 'MESSAGING', protocol: 'AMQP', config: { url: 'amqps://mq.enterprise.internal:5671' } },
      { id: 'conn-email-smtp-relay', name: 'Institutional Email & Notification Relay', category: 'EMAIL', protocol: 'EMAIL', config: { smtpHost: 'smtp.enterprise.internal', port: 587 } },
      { id: 'conn-file-importer', name: 'Universal ETL File Importer/Exporter', category: 'STORAGE', protocol: 'FILE_IMPORT_EXPORT', config: { supportedFormats: ['CSV', 'JSON', 'PARQUET', 'EXCEL'] } }
    ];

    standardSpecs.forEach(s => this.configureConnectorFromSpec(s));
  }
}

export const universalConnectorFramework = new UniversalConnectorFramework();
