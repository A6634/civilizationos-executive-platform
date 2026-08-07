import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000/api/kernel';

interface SimulationStepResult {
  step: number;
  description: string;
  endpoint: string;
  method: string;
  statusCode: number;
  requestBody?: any;
  responseBody: any;
}

async function runSimulation() {
  const results: SimulationStepResult[] = [];

  console.log('=== STARTING END-TO-END DOMAIN SIMULATION (A320 LINE MAINTENANCE) ===\n');

  // Step 1: POST an Organization ("Line Maintenance Station")
  const orgRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Organization',
      name: 'Line Maintenance Station',
      code: 'LMS-A320-DXB',
      domain: 'aerospace_maintenance',
      lifecycleState: 'active',
    }),
  });
  const orgData: any = await orgRes.json();
  results.push({
    step: 1,
    description: 'POST Organization ("Line Maintenance Station")',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: orgRes.status,
    responseBody: orgData,
  });
  const orgId = orgData.id;

  // Step 2: POST a Unit under that Organization
  const unitRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Unit',
      name: 'Line Maintenance Operations Unit',
      code: 'LM-OPS-UNIT-01',
      organizationId: orgId,
      lifecycleState: 'active',
    }),
  });
  const unitData: any = await unitRes.json();
  results.push({
    step: 2,
    description: 'POST Unit under Organization',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: unitRes.status,
    responseBody: unitData,
  });
  const unitId = unitData.id;

  // Step 3: POST two Roles: "LAME B1 Engineer" and "Quality Assurance Auditor"
  const role1Res = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Role',
      title: 'LAME B1 Engineer',
      code: 'ROLE-LAME-B1',
      unitId: unitId,
      responsibilitySummary: 'Licensed Aircraft Maintenance Engineer B1 - Mechanical & Airframe Certifying Staff',
      lifecycleState: 'active',
    }),
  });
  const role1Data: any = await role1Res.json();
  results.push({
    step: 3.1,
    description: 'POST Role ("LAME B1 Engineer")',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: role1Res.status,
    responseBody: role1Data,
  });
  const lameRoleId = role1Data.id;

  const role2Res = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Role',
      title: 'Quality Assurance Auditor',
      code: 'ROLE-QA-AUDITOR',
      unitId: unitId,
      responsibilitySummary: 'Quality Assurance Compliance Oversight & Airworthiness Auditing',
      lifecycleState: 'active',
    }),
  });
  const role2Data: any = await role2Res.json();
  results.push({
    step: 3.2,
    description: 'POST Role ("Quality Assurance Auditor")',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: role2Res.status,
    responseBody: role2Data,
  });
  const qaRoleId = role2Data.id;

  // Step 4: POST two Persons: one human assigned LAME B1 Role, one assigned QA Role
  const person1Res = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Person',
      fullName: 'Marcus Vance',
      email: 'm.vance@aerostation.aero',
      actorKind: 'human',
      unitId: unitId,
      roleIds: [lameRoleId],
      lifecycleState: 'active',
    }),
  });
  const person1Data: any = await person1Res.json();
  results.push({
    step: 4.1,
    description: 'POST Person (Marcus Vance - LAME B1 Engineer)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: person1Res.status,
    responseBody: person1Data,
  });
  const lamePersonId = person1Data.id;

  const person2Res = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Person',
      fullName: 'Dr. Elena Rostova',
      email: 'e.rostova@aerostation.aero',
      actorKind: 'human',
      unitId: unitId,
      roleIds: [qaRoleId],
      lifecycleState: 'active',
    }),
  });
  const person2Data: any = await person2Res.json();
  results.push({
    step: 4.2,
    description: 'POST Person (Dr. Elena Rostova - QA Auditor)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: person2Res.status,
    responseBody: person2Data,
  });

  // Step 5: POST an Asset representing the aircraft (tail number N-320LM)
  const assetRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Asset',
      name: 'Airbus A320-200 Passenger Aircraft',
      assetType: 'Aircraft',
      identifier: 'N-320LM',
      location: 'Gate A4 - Line Station Hangar 2',
      owningUnitId: unitId,
      lifecycleState: 'active',
    }),
  });
  const assetData: any = await assetRes.json();
  results.push({
    step: 5,
    description: 'POST Asset (Aircraft N-320LM)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: assetRes.status,
    responseBody: assetData,
  });
  const assetId = assetData.id;

  // Step 6: POST a Process representing the inspection workflow with 3 AMM steps
  const processRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Process',
      name: 'A320 Line Maintenance Pre-Flight Checklist Inspection',
      code: 'PROC-AMM-A320-CHK',
      processType: 'line_inspection',
      inputAssetIds: [assetId],
      outputAssetIds: [assetId],
      steps: [
        {
          stepNumber: 1,
          title: 'AMM 72-21-00: Fan Blade Visual & Leading Edge Inspection',
          assignedRoleId: lameRoleId,
          toolingRequired: ['Optical Borescope', 'High-Intensity Flashlight'],
          isCompleted: true,
        },
        {
          stepNumber: 2,
          title: 'AMM 29-10-00: Hydraulic System Pressure & Leak Check',
          assignedRoleId: lameRoleId,
          toolingRequired: ['Calibrated Pressure Gauge Kit'],
          isCompleted: true,
        },
        {
          stepNumber: 3,
          title: 'AMM 28-21-00: Fuel Tank Sump Water Drain & Detection Test',
          assignedRoleId: lameRoleId,
          toolingRequired: ['Sampling Glass Beaker', 'Water Detector Chemical Paste'],
          isCompleted: true,
        },
      ],
      lifecycleState: 'active',
    }),
  });
  const processData: any = await processRes.json();
  results.push({
    step: 6,
    description: 'POST Process (A320 Line Maintenance Inspection Checklist)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: processRes.status,
    responseBody: processData,
  });

  // Step 7: POST a Resource (calibrated torque wrench) and a Policy (EASA Part-145.A.50 requirement)
  const resourceRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Resource',
      name: 'Calibrated Digital Torque Wrench 50-250 Nm',
      resourceType: 'tooling',
      totalCapacity: 1,
      availableCapacity: 1,
      unitOfMeasure: 'unit',
      lifecycleState: 'active',
    }),
  });
  const resourceData: any = await resourceRes.json();
  results.push({
    step: 7.1,
    description: 'POST Resource (Calibrated Torque Wrench)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: resourceRes.status,
    responseBody: resourceData,
  });

  const policyRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Policy',
      title: 'EASA Part-145 Certificate of Release to Service (CRS) Mandatory Compliance',
      code: 'POL-EASA-145-A50',
      regulationRef: 'EASA Part-145.A.50',
      ruleDefinition: 'A Certificate of Release to Service shall be issued by appropriately authorized certifying staff on behalf of the organization when it has been verified that all maintenance ordered has been properly carried out.',
      enforcementLevel: 'strict_block',
      lifecycleState: 'active',
    }),
  });
  const policyData: any = await policyRes.json();
  results.push({
    step: 7.2,
    description: 'POST Policy (EASA Part-145.A.50 CRS Rule)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: policyRes.status,
    responseBody: policyData,
  });

  // Step 8: POST an Evidence record (fuel sump water test log) verified by human Person
  const evidenceRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Evidence',
      title: 'A320 Fuel Sump Water Contamination Test Log',
      evidenceType: 'gas_test_log',
      source: 'Hangar 2 Fuel Analysis Lab',
      payloadRef: 'LOG-AMM-28-21-00-TEST-8849',
      verifiedByPersonId: lamePersonId,
      timestamp: new Date().toISOString(),
      lifecycleState: 'active',
    }),
  });
  const evidenceData: any = await evidenceRes.json();
  results.push({
    step: 8,
    description: 'POST Evidence (Fuel Sump Water Detection Test Log)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: evidenceRes.status,
    responseBody: evidenceData,
  });
  const evidenceId = evidenceData.id;

  // Step 9: POST a Decision (airworthiness sign-off) linked to Evidence — must succeed
  const decisionValidRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Decision',
      title: 'Airworthiness Certificate of Release to Service (CRS) Authorization',
      rationale: 'All AMM 72-21-00, 29-10-00, and 28-21-00 inspection tasks completed satisfactorily. Fuel test evidence LOG-AMM-28-21-00-TEST-8849 verified negative for water contamination.',
      deciderPersonId: lamePersonId,
      evidenceIds: [evidenceId],
      outcome: 'APPROVED_FOR_RELEASE',
      lifecycleState: 'active',
    }),
  });
  const decisionValidData: any = await decisionValidRes.json();
  results.push({
    step: 9,
    description: 'POST Decision WITH Evidence (Valid Airworthiness Sign-Off)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: decisionValidRes.status,
    responseBody: decisionValidData,
  });

  // Step 10: Attempt a Decision with NO evidence linked — MUST fail with 422/MissingEvidenceForDecisionError
  const decisionInvalidRes = await fetch(`${BASE_URL}/entities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      primitiveType: 'Decision',
      title: 'Unsubstantiated Airworthiness Release Attempt',
      rationale: 'Attempting airworthiness release without attaching required inspection evidence.',
      deciderPersonId: lamePersonId,
      evidenceIds: [],
      outcome: 'APPROVED_FOR_RELEASE',
      lifecycleState: 'active',
    }),
  });
  const decisionInvalidData: any = await decisionInvalidRes.json();
  results.push({
    step: 10,
    description: 'POST Decision WITHOUT Evidence (Attempted Violation - Expecting 422)',
    endpoint: '/api/kernel/entities',
    method: 'POST',
    statusCode: decisionInvalidRes.status,
    responseBody: decisionInvalidData,
  });

  // Step 11: GET full event history for the aircraft Asset
  const assetEventsRes = await fetch(`${BASE_URL}/entities/${assetId}/events`);
  const assetEventsData: any = await assetEventsRes.json();
  results.push({
    step: 11,
    description: 'GET Event Ledger for Aircraft Asset (N-320LM)',
    endpoint: `/api/kernel/entities/${assetId}/events`,
    method: 'GET',
    statusCode: assetEventsRes.status,
    responseBody: assetEventsData,
  });

  // Print execution summary report
  console.log(JSON.stringify(results, null, 2));
}

runSimulation().catch((err) => {
  console.error('Fatal Simulation Failure:', err);
  process.exit(1);
});
