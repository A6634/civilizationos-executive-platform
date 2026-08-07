import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { KernelDatabase } from '../src/kernel/db';
import {
  IncompleteSignoffForMilestoneError,
  InvalidProjectDateRangeError,
  BudgetLockedAfterTerminalError,
  InvalidContractPartiesError,
  InvalidRetainageError,
  ContractTermsLockedError,
  ObjectiveCannotBePreAchievedError,
  InvalidObjectiveScopeError,
  InvalidResourceCapacityError,
  DirectCapacityMutationNotAllowedError,
  KernelEngine,
  MissingEvidenceForDecisionError,
  EvidenceNotFoundError,
  TerminalEntityMutationError,
} from '../src/kernel/kernelEngine';
import {
  Asset,
  Capability,
  Configuration,
  Contract,
  Decision,
  Event,
  Evidence,
  Knowledge,
  Milestone,
  Objective,
  Organization,
  Person,
  Policy,
  Process,
  Project,
  Relationship,
  Resource,
  Risk,
  Role,
  Unit,
} from '../src/kernel/primitives';

describe('Canonical Kernel v0.2 Specification Suite', () => {
  let db: KernelDatabase;
  let kernel: KernelEngine;

  test.beforeEach(() => {
    db = new KernelDatabase(':memory:');
    kernel = new KernelEngine(db);
  });

  test.afterEach(() => {
    db.close();
  });

  describe('1. Primitive Definitions & Storage Verification (All 20 Primitives)', () => {
    it('creates and persists all 20 canonical primitives correctly', () => {
      // 1. Organization
      const org = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'AeroTech Aerospace Engineering',
        code: 'AERO-01',
        domain: 'aerospace.line.maint',
      });
      const org2 = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Apex Aviation Subcontractor Ltd',
        code: 'APEX-02',
        domain: 'apexaviation.com',
      });
      assert.equal(kernel.getEntity<Organization>(org.id)?.name, 'AeroTech Aerospace Engineering');

      // 2. Unit
      const unit = kernel.createEntity<Unit>({
        primitiveType: 'Unit',
        lifecycleState: 'active',
        name: 'Line Maintenance Base Station',
        code: 'LM-BASE-LAX',
        organizationId: org.id,
      });
      assert.equal(kernel.getEntity<Unit>(unit.id)?.code, 'LM-BASE-LAX');

      // 3. Role
      const roleInspector = kernel.createEntity<Role>({
        primitiveType: 'Role',
        lifecycleState: 'active',
        title: 'Certifying Licensed Engineer (EASA Part-66 B1)',
        code: 'ROLE-B1-ENG',
        unitId: unit.id,
        responsibilitySummary: 'Authorizes Certificate of Release to Service (CRS)',
      });
      const roleQuality = kernel.createEntity<Role>({
        primitiveType: 'Role',
        lifecycleState: 'active',
        title: 'Quality Assurance Liaison',
        code: 'ROLE-QA-LIAISON',
        unitId: unit.id,
        responsibilitySummary: 'Audits airworthiness compliance logs',
      });
      assert.equal(kernel.getEntity<Role>(roleInspector.id)?.code, 'ROLE-B1-ENG');

      // 4. Person (Testing actorKind merge: human vs agent)
      const personHuman = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'Marcus Vance',
        email: 'm.vance@aerotech.com',
        actorKind: 'human',
        unitId: unit.id,
        roleIds: [roleInspector.id],
      });
      const personAgent = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'AeroSentinel Autonomous Compliance Bot',
        actorKind: 'autonomous_agent', // Provisional Agent merge
        unitId: unit.id,
        roleIds: [roleQuality.id],
      });
      assert.equal(kernel.getEntity<Person>(personHuman.id)?.actorKind, 'human');
      assert.equal(kernel.getEntity<Person>(personAgent.id)?.actorKind, 'autonomous_agent');
      // 1. Create Role
      const agentRole = kernel.createEntity<Role>({
        primitiveType: 'Role',
        lifecycleState: 'active',
        title: 'Autonomous Safety Monitoring System',
        code: 'ROLE-AUTO-SAFETY-SYS',
        responsibilitySummary: 'Monitors seismic sensors and auto-issues emergency stoppage decisions',
      });

      // 2. Create Capability
      const autoCapability = kernel.createEntity<Capability>({
        primitiveType: 'Capability',
        lifecycleState: 'active',
        name: 'Real-time Seismic Telemetry Analysis',
        code: 'CAP-SEISMIC-ANALYSIS-V1',
        description: 'Automated processing of underground geophone arrays',
        owningUnitId: 'unit_mine_safety_01',
      });

      // 3. Create Person with actorKind: 'autonomous_agent' assigned to Role
      const agentPerson = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'AeroSentinel-AI-Agent-v2',
        actorKind: 'autonomous_agent',
        roleIds: [agentRole.id],
      });

      // 4. Associate Capability with autonomous_agent via Relationship
      const capabilityRel = kernel.createEntity<Relationship>({
        primitiveType: 'Relationship',
        lifecycleState: 'active',
        sourceId: agentPerson.id,
        sourceType: 'Person',
        targetId: autoCapability.id,
        targetType: 'Capability',
        relationshipType: 'EXERCISES_CAPABILITY',
      });

      // 5. Create Evidence verified by autonomous_agent
      const evidenceSeismicAlert = kernel.createEntity<Evidence>({
        primitiveType: 'Evidence',
        lifecycleState: 'active',
        title: 'Seismic Telemetry Spike Alert Log #9042',
        evidenceType: 'sensor_telemetry_log',
        source: 'Underground Geophone Array Sensor #4B',
        payloadRef: 'ipfs://QmSeismicDataSpike...',
        verifiedByPersonId: agentPerson.id,
        timestamp: new Date().toISOString(),
      });

      // 6. Record Decision made by autonomous_agent (deciderPersonId) with actorPersonId on Event
      const agentDecision = kernel.createEntity<Decision>(
        {
          primitiveType: 'Decision',
          lifecycleState: 'active',
          title: 'Automated Emergency Shaft Stoppage Order',
          rationale: 'Geophone array detected 3.8 magnitude tremor exceeding threshold 2.5',
          deciderPersonId: agentPerson.id,
          evidenceIds: [evidenceSeismicAlert.id],
          outcome: 'Immediate Mine Shaft Clearance Triggered',
        },
        agentPerson.id
      );

      // Verify identical success
      assert.equal(agentPerson.actorKind, 'autonomous_agent');
      assert.deepEqual(agentPerson.roleIds, [agentRole.id]);
      assert.equal(agentDecision.deciderPersonId, agentPerson.id);
      assert.equal(agentDecision.evidenceIds[0], evidenceSeismicAlert.id);

      // Verify event ledger recorded actorPersonId as the agentPerson.id
      const decisionEvents = kernel.getEntityEvents(agentDecision.id);
      assert.equal(decisionEvents.length, 1);
      assert.equal(decisionEvents[0].actorPersonId, agentPerson.id);

      // 5. Capability
      const capability = kernel.createEntity<Capability>({
        primitiveType: 'Capability',
        lifecycleState: 'active',
        name: 'A320-200 100-Hour Line Inspection',
        code: 'CAP-A320-100H',
        description: 'Complete airframe, engine, and avionics inspection per manual',
        owningUnitId: unit.id,
      });
      assert.equal(kernel.getEntity<Capability>(capability.id)?.code, 'CAP-A320-100H');

      // 6. Asset
      const assetAircraft = kernel.createEntity<Asset>({
        primitiveType: 'Asset',
        lifecycleState: 'active',
        name: 'Airbus A320-200 N402AT',
        assetType: 'Aircraft',
        identifier: 'TAIL-N402AT',
        location: 'Hangar 4 - LAX',
        owningUnitId: unit.id,
      });
      assert.equal(kernel.getEntity<Asset>(assetAircraft.id)?.identifier, 'TAIL-N402AT');

      // 7. Process
      const process = kernel.createEntity<Process>({
        primitiveType: 'Process',
        lifecycleState: 'active',
        name: 'Scheduled 100-Hour Line Inspection Workflow',
        code: 'PRC-LINE-100H',
        processType: 'MaintenanceRoutine',
        inputAssetIds: [assetAircraft.id],
        outputAssetIds: [assetAircraft.id],
        steps: [
          { stepNumber: 1, title: 'Perform gas test & ground power hookup', assignedRoleId: roleInspector.id, isCompleted: true },
          { stepNumber: 2, title: 'Inspect turbine blades for thermal stress cracks', assignedRoleId: roleInspector.id, isCompleted: false },
        ],
      });
      assert.equal(kernel.getEntity<Process>(process.id)?.steps.length, 2);

      // 8. Resource
      const resource = kernel.createEntity<Resource>({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'Calibrated Torque Wrench TW-500',
        resourceType: 'SpecializedTooling',
        totalCapacity: 5,
        availableCapacity: 3,
        unitOfMeasure: 'units',
      });
      assert.equal(kernel.getEntity<Resource>(resource.id)?.availableCapacity, 3);

      // 9. Evidence
      const evidenceCRS = kernel.createEntity<Evidence>({
        primitiveType: 'Evidence',
        lifecycleState: 'active',
        title: 'Certificate of Release to Service CRS-2026-0881',
        evidenceType: 'certificate_of_release',
        source: 'FAA Part 43 Form 8130-3',
        payloadRef: 'ipfs://QmX9z7p2m4s1...',
        verifiedByPersonId: personHuman.id,
        timestamp: new Date().toISOString(),
      });
      assert.equal(kernel.getEntity<Evidence>(evidenceCRS.id)?.evidenceType, 'certificate_of_release');

      // 10. Decision (requires evidenceIds)
      const decision = kernel.createEntity<Decision>({
        primitiveType: 'Decision',
        lifecycleState: 'active',
        title: 'Airworthiness Sign-off Decision for N402AT',
        rationale: 'All 100-hour inspection steps passed and tool logs verified.',
        deciderPersonId: personHuman.id,
        evidenceIds: [evidenceCRS.id],
        outcome: 'Approved for Commercial Flight Line',
      });
      assert.equal(kernel.getEntity<Decision>(decision.id)?.evidenceIds[0], evidenceCRS.id);

      // 11. Event (Auto-recorded via event ledger, can also be queried)
      const events = kernel.getAllEvents();
      assert.ok(events.length >= 10);

      // 12. Policy
      const policy = kernel.createEntity<Policy>({
        primitiveType: 'Policy',
        lifecycleState: 'active',
        title: 'FAA Mandatory Inspection Recordkeeping',
        code: 'POL-FAA-PART-43-9',
        regulationRef: '14 CFR § 43.9',
        ruleDefinition: 'Maintenance record must state work performed, completion date, and certifier ID.',
        enforcementLevel: 'strict_block',
      });
      assert.equal(kernel.getEntity<Policy>(policy.id)?.code, 'POL-FAA-PART-43-9');

      // 13. Risk
      const risk = kernel.createEntity<Risk>({
        primitiveType: 'Risk',
        lifecycleState: 'active',
        title: 'BoreScope Misalignment leading to undetected turbine micro-fracture',
        category: 'Safety & Airworthiness',
        impactRating: 5,
        likelihoodRating: 1,
        mitigationPlan: 'Dual-engineer signoff on high-pressure turbine stage 2',
      });
      assert.equal(kernel.getEntity<Risk>(risk.id)?.impactRating, 5);

      // 14. Relationship
      const rel = kernel.createEntity<Relationship>({
        primitiveType: 'Relationship',
        lifecycleState: 'active',
        sourceId: policy.id,
        sourceType: 'Policy',
        targetId: process.id,
        targetType: 'Process',
        relationshipType: 'GOVERNS',
      });
      assert.equal(kernel.getEntity<Relationship>(rel.id)?.relationshipType, 'GOVERNS');

      // 15. Configuration
      const config = kernel.createEntity<Configuration>({
        primitiveType: 'Configuration',
        lifecycleState: 'active',
        configKey: 'MAX_DEFERRED_DEFECT_HOURS',
        configValue: '50',
        scope: 'unit:LM-BASE-LAX',
        lastUpdatedByPersonId: personHuman.id,
      });
      assert.equal(kernel.getEntity<Configuration>(config.id)?.configValue, '50');

      // 16. Knowledge
      const knowledge = kernel.createEntity<Knowledge>({
        primitiveType: 'Knowledge',
        lifecycleState: 'active',
        title: 'CFM56-5B Turbine Thermal Crack Inspection Protocol',
        summary: 'Standard operating procedure for detecting micro-fractures during 100h line check.',
        sourceReference: 'AMM Task 72-00-00-200-801',
        tags: ['turbine', 'inspection', 'CFM56'],
        authorPersonId: personHuman.id,
      });
      assert.equal(kernel.getEntity<Knowledge>(knowledge.id)?.sourceReference, 'AMM Task 72-00-00-200-801');

      // 17. Project
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Fleet Airworthiness Modernization Program 2026',
        code: 'PRJ-AERO-2026',
        budgetAmount: 1500000,
        currency: 'USD',
        contractValue: 1800000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: unit.id,
      });
      assert.equal(kernel.getEntity<Project>(project.id)?.code, 'PRJ-AERO-2026');

      // 18. Milestone
      const milestone = kernel.createEntity<Milestone>({
        primitiveType: 'Milestone',
        lifecycleState: 'active',
        name: 'Substantial Completion of Hangar 4 Upgrade',
        projectId: project.id,
        targetDate: '2026-08-15',
        requiredSignoffRoleIds: [roleInspector.id, roleQuality.id],
        completedSignoffRoleIds: [],
      });
      assert.equal(kernel.getEntity<Milestone>(milestone.id)?.requiredSignoffRoleIds.length, 2);

      // 19. Contract
      const contract = kernel.createEntity<Contract>({
        primitiveType: 'Contract',
        lifecycleState: 'active',
        title: 'Master Line Maintenance Service Agreement',
        contractNumber: 'CTR-2026-LAX-009',
        partyOrganizationIds: [org.id, org2.id],
        totalValue: 5000000,
        retainagePercentage: 10,
        effectiveDate: '2026-01-01',
        expirationDate: '2028-12-31',
      });
      assert.equal(kernel.getEntity<Contract>(contract.id)?.retainagePercentage, 10);

      // 20. Objective
      const objective = kernel.createEntity<Objective>({
        primitiveType: 'Objective',
        lifecycleState: 'active',
        title: 'Zero Airworthiness Violations on Line Inspection',
        description: 'Achieve 100% audit pass rate across FAA Part 135 line maintenance checks',
        targetMetric: 'ViolationsCount',
        targetValue: 0,
        actualValue: 0,
        projectId: project.id,
      });
      assert.equal(kernel.getEntity<Objective>(objective.id)?.targetValue, 0);
    });

    it('autonomous_agent Person actor holds Role, exercises Capability via Relationship, and records Decision with linked Evidence identically to human', () => {
      // 1. Create Role
      const agentRole = kernel.createEntity<Role>({
        primitiveType: 'Role',
        lifecycleState: 'active',
        title: 'Autonomous Safety Monitoring System',
        code: 'ROLE-AUTO-SAFETY-SYS',
        responsibilitySummary: 'Monitors seismic sensors and auto-issues emergency stoppage decisions',
      });

      // 2. Create Capability
      const autoCapability = kernel.createEntity<Capability>({
        primitiveType: 'Capability',
        lifecycleState: 'active',
        name: 'Real-time Seismic Telemetry Analysis',
        code: 'CAP-SEISMIC-ANALYSIS-V1',
        description: 'Automated processing of underground geophone arrays',
        owningUnitId: 'unit_mine_safety_01',
      });

      // 3. Create Person with actorKind: 'autonomous_agent' assigned to Role
      const agentPerson = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'AeroSentinel-AI-Agent-v2',
        actorKind: 'autonomous_agent',
        roleIds: [agentRole.id],
      });

      // 4. Associate Capability with autonomous_agent via Relationship
      const capabilityRel = kernel.createEntity<Relationship>({
        primitiveType: 'Relationship',
        lifecycleState: 'active',
        sourceId: agentPerson.id,
        sourceType: 'Person',
        targetId: autoCapability.id,
        targetType: 'Capability',
        relationshipType: 'EXERCISES_CAPABILITY',
      });

      // 5. Create Evidence verified by autonomous_agent
      const evidenceSeismicAlert = kernel.createEntity<Evidence>({
        primitiveType: 'Evidence',
        lifecycleState: 'active',
        title: 'Seismic Telemetry Spike Alert Log #9042',
        evidenceType: 'sensor_telemetry_log',
        source: 'Underground Geophone Array Sensor #4B',
        payloadRef: 'ipfs://QmSeismicDataSpike...',
        verifiedByPersonId: agentPerson.id,
        timestamp: new Date().toISOString(),
      });

      // 6. Record Decision made by autonomous_agent (deciderPersonId) with actorPersonId on Event
      const agentDecision = kernel.createEntity<Decision>(
        {
          primitiveType: 'Decision',
          lifecycleState: 'active',
          title: 'Automated Emergency Shaft Stoppage Order',
          rationale: 'Geophone array detected 3.8 magnitude tremor exceeding threshold 2.5',
          deciderPersonId: agentPerson.id,
          evidenceIds: [evidenceSeismicAlert.id],
          outcome: 'Immediate Mine Shaft Clearance Triggered',
        },
        agentPerson.id
      );

      // Verify identical success
      assert.equal(agentPerson.actorKind, 'autonomous_agent');
      assert.deepEqual(agentPerson.roleIds, [agentRole.id]);
      assert.equal(agentDecision.deciderPersonId, agentPerson.id);
      assert.equal(agentDecision.evidenceIds[0], evidenceSeismicAlert.id);

      // Verify event ledger recorded actorPersonId as the agentPerson.id
      const decisionEvents = kernel.getEntityEvents(agentDecision.id);
      assert.equal(decisionEvents.length, 1);
      assert.equal(decisionEvents[0].actorPersonId, agentPerson.id);
    });
  });

  describe('2. Invariant 1: Append-Only Event Ledger on State Mutation', () => {
    it('PERSISTENCE PROOF: entity and event ledger state survive database close and reopen from disk', () => {
      const dbPath = './test_kernel_disk.db';
      // Clean up if exists from previous run
      if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);

      // Phase 1: Write data in Session A
      const dbA = new KernelDatabase(dbPath);
      const kernelA = new KernelEngine(dbA);

      const proj = kernelA.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Persistent Underground Shaft Expansion',
        code: 'PRJ-MINE-99',
        budgetAmount: 12000000,
        currency: 'USD',
        contractValue: 15000000,
        startDate: '2026-03-01',
        endDate: '2027-12-31',
        owningUnitId: 'unit_mine_02',
      });

      kernelA.mutateEntity<Project>(proj.id, {
        budgetAmount: 13500000,
      });

      // Close session A
      dbA.close();

      // Phase 2: Open Session B from disk
      const dbB = new KernelDatabase(dbPath);
      const kernelB = new KernelEngine(dbB);

      const retrievedProj = kernelB.getEntity<Project>(proj.id);
      assert.ok(retrievedProj !== null);
      assert.equal(retrievedProj.name, 'Persistent Underground Shaft Expansion');
      assert.equal(retrievedProj.budgetAmount, 13500000);

      const eventsOnDisk = kernelB.getEntityEvents(proj.id);
      assert.equal(eventsOnDisk.length, 2);
      assert.equal(eventsOnDisk[0].eventType, 'ENTITY_CREATED');
      assert.equal(eventsOnDisk[1].eventType, 'ENTITY_MUTATED');

      dbB.close();
      if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);
    });

    it('VALID: produces exactly one Event record in ledger for every creation and mutation', () => {
      const org = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'declared',
        name: 'Mining Corp International',
        code: 'MCI-01',
      });

      const eventsAfterCreate = kernel.getEntityEvents(org.id);
      assert.equal(eventsAfterCreate.length, 1);
      assert.equal(eventsAfterCreate[0].eventType, 'ENTITY_CREATED');

      // Mutate entity state
      kernel.mutateEntity<Organization>(org.id, {
        lifecycleState: 'active',
        domain: 'mining.underground.safety',
      });

      const eventsAfterMutate1 = kernel.getEntityEvents(org.id);
      assert.equal(eventsAfterMutate1.length, 2);
      assert.equal(eventsAfterMutate1[1].eventType, 'STATE_TRANSITION');

      // Mutate non-lifecycle property
      kernel.mutateEntity<Organization>(org.id, {
        name: 'Mining Corp International (Global Operations)',
      });

      const eventsAfterMutate2 = kernel.getEntityEvents(org.id);
      assert.equal(eventsAfterMutate2.length, 3);
      assert.equal(eventsAfterMutate2[2].eventType, 'ENTITY_MUTATED');
    });

    it('ATOMICITY PROOF: rolls back entity write if failure occurs during event append inside transaction', () => {
      const testDb = new KernelDatabase(':memory:');
      const testKernel = new KernelEngine(testDb);

      const initialEventsCount = testDb.getAllEvents().length;

      // Save original appendEvent method
      const originalAppendEvent = testDb.appendEvent.bind(testDb);

      // Monkey-patch appendEvent to throw midway through transaction
      testDb.appendEvent = () => {
        throw new Error('Simulated atomic transaction failure during event append');
      };

      // 1. Creation attempt fails -> entity is NOT persisted in storage
      assert.throws(
        () => {
          testKernel.createEntity<Organization>({
            primitiveType: 'Organization',
            lifecycleState: 'declared',
            name: 'Rollback Test Org',
            code: 'ROLLBACK-01',
          });
        },
        /Simulated atomic transaction failure/
      );

      // Verify entity write was rolled back and event count remains unchanged (matches pre-seeded event count of 2)
      const allEvents = testDb.getAllEvents();
      assert.equal(allEvents.length, initialEventsCount);

      // Restore original appendEvent
      testDb.appendEvent = originalAppendEvent;

      // 2. Successfully create entity
      const validOrg = testKernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'declared',
        name: 'Valid Org',
        code: 'VALID-01',
      });

      assert.ok(testKernel.getEntity(validOrg.id) !== null);

      // Patch appendEvent again to fail on mutation
      testDb.appendEvent = () => {
        throw new Error('Simulated atomic transaction failure during mutation event append');
      };

      // Mutation attempt fails -> entity state is rolled back to pre-mutation state
      assert.throws(
        () => {
          testKernel.mutateEntity<Organization>(validOrg.id, {
            name: 'Mutated Name That Should Rollback',
          });
        },
        /Simulated atomic transaction failure/
      );

      // Confirm entity state in storage is still the original unmutated name
      const entityAfterFailedMutation = testKernel.getEntity<Organization>(validOrg.id);
      assert.equal(entityAfterFailedMutation?.name, 'Valid Org');
    });
  });

  describe('3. Invariant 2: Terminal Entity Lifecycle Lock', () => {
    it('VALID: allows mutation when lifecycleState is active or mutating', () => {
      const asset = kernel.createEntity<Asset>({
        primitiveType: 'Asset',
        lifecycleState: 'active',
        name: 'Underground Continuous Miner LHD-200',
        assetType: 'MiningMachinery',
        identifier: 'TAG-LHD200',
        owningUnitId: 'unit_mine_01',
      });

      const updated = kernel.mutateEntity<Asset>(asset.id, {
        location: 'Shaft 3 West Stope',
      });

      assert.equal(updated.location, 'Shaft 3 West Stope');
    });

    it('INVALID: throws TerminalEntityMutationError when attempting to mutate a terminal entity', () => {
      const asset = kernel.createEntity<Asset>({
        primitiveType: 'Asset',
        lifecycleState: 'active',
        name: 'Decommissioned Haul Truck HT-09',
        assetType: 'MiningMachinery',
        identifier: 'TAG-HT09',
        owningUnitId: 'unit_mine_01',
      });

      // Transition to terminal state
      kernel.mutateEntity<Asset>(asset.id, {
        lifecycleState: 'terminal',
      });

      // Attempt mutation on terminal entity
      assert.throws(
        () => {
          kernel.mutateEntity<Asset>(asset.id, {
            name: 'Reactivated Haul Truck HT-09',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof TerminalEntityMutationError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-02\]/);
          return true;
        }
      );
    });
  });

  describe('4. Invariant 3: Decision Evidence Linkage', () => {
    it('VALID: records Decision when linked to at least one verified Evidence ID in storage', () => {
      const person = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'Shift Boss Sarah Jenkins',
        actorKind: 'human',
        roleIds: ['role_shift_boss'],
      });

      const evidenceGasCheck = kernel.createEntity<Evidence>({
        primitiveType: 'Evidence',
        lifecycleState: 'active',
        title: 'Pre-Shift MSHA Gas Test Clearance Log',
        evidenceType: 'gas_test_log',
        source: 'MX4 Multi-Gas Detector Sn 88210',
        payloadRef: 'ipfs://QmGasClearance...',
        verifiedByPersonId: person.id,
        timestamp: new Date().toISOString(),
      });

      const decision = kernel.createEntity<Decision>({
        primitiveType: 'Decision',
        lifecycleState: 'active',
        title: 'Shift 1 Underground Entry Authorization',
        rationale: 'Gas levels verified below 0.1% CH4 and oxygen at 20.9%.',
        deciderPersonId: person.id,
        evidenceIds: [evidenceGasCheck.id],
        outcome: 'Permit-to-Work Issued',
      });

      assert.equal(decision.evidenceIds.length, 1);
      assert.equal(kernel.getEntity<Decision>(decision.id)?.outcome, 'Permit-to-Work Issued');
    });

    it('INVALID (Missing Evidence Array): throws MissingEvidenceForDecisionError when evidenceIds is empty', () => {
      const person = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'Shift Boss Sarah Jenkins',
        actorKind: 'human',
        roleIds: ['role_shift_boss'],
      });

      assert.throws(
        () => {
          kernel.createEntity<Decision>({
            primitiveType: 'Decision',
            lifecycleState: 'active',
            title: 'Unevidenced Entry Authorization',
            rationale: 'Self-determined safe without gas check log.',
            deciderPersonId: person.id,
            evidenceIds: [],
            outcome: 'Permit-to-Work Issued',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof MissingEvidenceForDecisionError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-03\]/);
          return true;
        }
      );
    });

    it('INVALID (Non-existent Evidence ID): throws EvidenceNotFoundError when evidenceId is not in store', () => {
      const person = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'Shift Boss Sarah Jenkins',
        actorKind: 'human',
        roleIds: ['role_shift_boss'],
      });

      assert.throws(
        () => {
          kernel.createEntity<Decision>({
            primitiveType: 'Decision',
            lifecycleState: 'active',
            title: 'Unverified Evidence Decision',
            rationale: 'Referenced fake evidence token.',
            deciderPersonId: person.id,
            evidenceIds: ['evidence_non_existent_999'],
            outcome: 'Permit-to-Work Issued',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof EvidenceNotFoundError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-03\]/);
          return true;
        }
      );
    });
  });

  describe('5. Invariant 4: Milestone Role Signoff Completion', () => {
    it('VALID: allows Milestone transition to terminal when all required role signoffs are completed', () => {
      const roleArchitect = 'role_architect_of_record';
      const roleStructuralEng = 'role_structural_engineer';

      const milestone = kernel.createEntity<Milestone>({
        primitiveType: 'Milestone',
        lifecycleState: 'active',
        name: 'Substantial Completion - Commercial Tower Core Structure',
        projectId: 'project_building_101',
        targetDate: '2026-10-01',
        requiredSignoffRoleIds: [roleArchitect, roleStructuralEng],
        completedSignoffRoleIds: [roleArchitect, roleStructuralEng],
      });

      const completedMilestone = kernel.mutateEntity<Milestone>(milestone.id, {
        lifecycleState: 'terminal',
      });

      assert.equal(completedMilestone.lifecycleState, 'terminal');
    });

    it('INVALID: throws IncompleteSignoffForMilestoneError when attempting terminal transition with missing role signoff', () => {
      const roleArchitect = 'role_architect_of_record';
      const roleStructuralEng = 'role_structural_engineer';

      const milestone = kernel.createEntity<Milestone>({
        primitiveType: 'Milestone',
        lifecycleState: 'active',
        name: 'Foundation Concrete Pour Milestone',
        projectId: 'project_building_101',
        targetDate: '2026-05-15',
        requiredSignoffRoleIds: [roleArchitect, roleStructuralEng],
        completedSignoffRoleIds: [roleArchitect], // Missing roleStructuralEng!
      });

      assert.throws(
        () => {
          kernel.mutateEntity<Milestone>(milestone.id, {
            lifecycleState: 'terminal',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof IncompleteSignoffForMilestoneError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-04\]/);
          assert.match((err as Error).message, /role_structural_engineer/);
          return true;
        }
      );
    });

    it('INVALID (createEntity): throws IncompleteSignoffForMilestoneError when attempting createEntity for Milestone directly in terminal state with missing role signoff', () => {
      const roleArchitect = 'role_architect_of_record';
      const roleStructuralEng = 'role_structural_engineer';

      assert.throws(
        () => {
          kernel.createEntity<Milestone>({
            primitiveType: 'Milestone',
            lifecycleState: 'terminal',
            name: 'Directly Terminal Milestone Without Signoff',
            projectId: 'project_building_101',
            targetDate: '2026-05-15',
            requiredSignoffRoleIds: [roleArchitect, roleStructuralEng],
            completedSignoffRoleIds: [roleArchitect], // Missing roleStructuralEng!
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof IncompleteSignoffForMilestoneError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-04\]/);
          assert.match((err as Error).message, /role_structural_engineer/);
          return true;
        }
      );
    });
  });

  describe('6. Invariant 5: Project Temporal & Financial Integrity', () => {
    it('VALID: creates a Project with endDate after startDate — succeeds', () => {
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Capital Expansion Project Alpha',
        code: 'PRJ-ALPHA',
        budgetAmount: 5000000,
        currency: 'USD',
        contractValue: 6000000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_capital_01',
      });

      assert.equal(project.name, 'Capital Expansion Project Alpha');
      assert.equal(kernel.getEntity<Project>(project.id)?.endDate, '2026-12-31');
    });

    it('INVALID: creates a Project with endDate before/equal to startDate — throws InvalidProjectDateRangeError', () => {
      assert.throws(
        () => {
          kernel.createEntity<Project>({
            primitiveType: 'Project',
            lifecycleState: 'active',
            name: 'Invalid Date Range Project',
            code: 'PRJ-BAD-DATES',
            budgetAmount: 1000000,
            currency: 'USD',
            contractValue: 1200000,
            startDate: '2026-12-31',
            endDate: '2026-01-01', // Before startDate!
            owningUnitId: 'unit_capital_01',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidProjectDateRangeError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-05\]/);
          return true;
        }
      );
    });

    it('INVALID: attempts to mutate endDate to before startDate on an existing valid Project — throws InvalidProjectDateRangeError', () => {
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Valid Date Range Project',
        code: 'PRJ-VALID-DATES',
        budgetAmount: 1000000,
        currency: 'USD',
        contractValue: 1200000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_capital_01',
      });

      assert.throws(
        () => {
          kernel.mutateEntity<Project>(project.id, {
            endDate: '2025-06-01', // Before startDate '2026-01-01'!
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidProjectDateRangeError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-05\]/);
          return true;
        }
      );
    });

    it("VALID: mutates a terminal Project's name — succeeds (proves the lock is scoped only to budgetAmount/contractValue, not everything)", () => {
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Terminal Test Project',
        code: 'PRJ-TERM-01',
        budgetAmount: 2000000,
        currency: 'USD',
        contractValue: 2500000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_capital_01',
      });

      // Transition project to terminal
      kernel.mutateEntity<Project>(project.id, {
        lifecycleState: 'terminal',
      });

      // Mutate name on terminal project — must succeed
      const updated = kernel.mutateEntity<Project>(project.id, {
        name: 'Archived Capital Expansion Project Alpha',
      });

      assert.equal(updated.name, 'Archived Capital Expansion Project Alpha');
      assert.equal(updated.lifecycleState, 'terminal');
    });

    it('INVALID: attempts to mutate budgetAmount on a terminal Project — throws BudgetLockedAfterTerminalError', () => {
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Terminal Financial Lock Project',
        code: 'PRJ-TERM-FIN',
        budgetAmount: 2000000,
        currency: 'USD',
        contractValue: 2500000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_capital_01',
      });

      // Transition project to terminal
      kernel.mutateEntity<Project>(project.id, {
        lifecycleState: 'terminal',
      });

      // Attempt mutating budgetAmount on terminal project — must throw
      assert.throws(
        () => {
          kernel.mutateEntity<Project>(project.id, {
            budgetAmount: 2500000,
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof BudgetLockedAfterTerminalError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-05\]/);
          return true;
        }
      );
    });

    it('INVALID (createEntity bypass check): creates a Project directly with lifecycleState \'terminal\' — throws BudgetLockedAfterTerminalError', () => {
      assert.throws(
        () => {
          kernel.createEntity<Project>({
            primitiveType: 'Project',
            lifecycleState: 'terminal',
            name: 'Direct Terminal Creation Attempt',
            code: 'PRJ-DIRECT-TERM',
            budgetAmount: 500000,
            currency: 'USD',
            contractValue: 600000,
            startDate: '2026-01-01',
            endDate: '2026-12-31',
            owningUnitId: 'unit_capital_01',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof BudgetLockedAfterTerminalError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-05\]/);
          return true;
        }
      );
    });
  });

  describe('7. Invariant 6: Contract Party & Financial Terms Integrity (K-INV-06)', () => {
    it('VALID: creates a Contract with 2 distinct, existing Organization party IDs — succeeds', () => {
      const orgA = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'General Contractor Alpha',
        code: 'ORG-GC-A',
      });
      const orgB = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Subcontractor Beta',
        code: 'ORG-SUB-B',
      });

      const contract = kernel.createEntity<Contract>({
        primitiveType: 'Contract',
        lifecycleState: 'active',
        title: 'Structural Steel Supply & Erect Contract',
        contractNumber: 'CTR-STEEL-2026-001',
        partyOrganizationIds: [orgA.id, orgB.id],
        totalValue: 1200000,
        retainagePercentage: 10,
        effectiveDate: '2026-02-01',
        expirationDate: '2026-11-30',
      });

      assert.ok(contract.id);
      assert.equal(contract.partyOrganizationIds.length, 2);
      assert.equal(kernel.getEntity<Contract>(contract.id)?.title, 'Structural Steel Supply & Erect Contract');
    });

    it('INVALID: attempts to create a Contract with missing/duplicate/non-Organization party IDs — throws InvalidContractPartiesError', () => {
      const orgA = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org A',
        code: 'ORG-A',
      });

      // Single party ID
      assert.throws(
        () => {
          kernel.createEntity<Contract>({
            primitiveType: 'Contract',
            lifecycleState: 'active',
            title: 'Single Party Contract',
            contractNumber: 'CTR-BAD-1',
            partyOrganizationIds: [orgA.id],
            totalValue: 500000,
            retainagePercentage: 5,
            effectiveDate: '2026-01-01',
            expirationDate: '2026-12-31',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidContractPartiesError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );

      // Duplicate party IDs
      assert.throws(
        () => {
          kernel.createEntity<Contract>({
            primitiveType: 'Contract',
            lifecycleState: 'active',
            title: 'Duplicate Party Contract',
            contractNumber: 'CTR-BAD-2',
            partyOrganizationIds: [orgA.id, orgA.id],
            totalValue: 500000,
            retainagePercentage: 5,
            effectiveDate: '2026-01-01',
            expirationDate: '2026-12-31',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidContractPartiesError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );

      // Non-existent Org ID
      assert.throws(
        () => {
          kernel.createEntity<Contract>({
            primitiveType: 'Contract',
            lifecycleState: 'active',
            title: 'Non-Existent Org Contract',
            contractNumber: 'CTR-BAD-3',
            partyOrganizationIds: [orgA.id, 'org_non_existent_999'],
            totalValue: 500000,
            retainagePercentage: 5,
            effectiveDate: '2026-01-01',
            expirationDate: '2026-12-31',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidContractPartiesError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );
    });

    it('VALID: creates a Contract with retainagePercentage between 0 and 100 — succeeds', () => {
      const orgA = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Retainage A',
        code: 'ORG-RET-A',
      });
      const orgB = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Retainage B',
        code: 'ORG-RET-B',
      });

      const contract = kernel.createEntity<Contract>({
        primitiveType: 'Contract',
        lifecycleState: 'active',
        title: 'Retainage Test Contract',
        contractNumber: 'CTR-RET-01',
        partyOrganizationIds: [orgA.id, orgB.id],
        totalValue: 800000,
        retainagePercentage: 10,
        effectiveDate: '2026-01-01',
        expirationDate: '2026-12-31',
      });

      assert.equal(contract.retainagePercentage, 10);

      const mutatedToZero = kernel.mutateEntity<Contract>(contract.id, {
        retainagePercentage: 0,
      });
      assert.equal(mutatedToZero.retainagePercentage, 0);

      const mutatedToHundred = kernel.mutateEntity<Contract>(contract.id, {
        retainagePercentage: 100,
      });
      assert.equal(mutatedToHundred.retainagePercentage, 100);
    });

    it('INVALID: attempts to create or mutate a Contract with retainagePercentage < 0 or > 100 — throws InvalidRetainageError', () => {
      const orgA = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Ret Bad A',
        code: 'ORG-RET-BAD-A',
      });
      const orgB = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Ret Bad B',
        code: 'ORG-RET-BAD-B',
      });

      // retainage < 0
      assert.throws(
        () => {
          kernel.createEntity<Contract>({
            primitiveType: 'Contract',
            lifecycleState: 'active',
            title: 'Negative Retainage Contract',
            contractNumber: 'CTR-RET-NEG',
            partyOrganizationIds: [orgA.id, orgB.id],
            totalValue: 500000,
            retainagePercentage: -5,
            effectiveDate: '2026-01-01',
            expirationDate: '2026-12-31',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidRetainageError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );

      // retainage > 100
      assert.throws(
        () => {
          kernel.createEntity<Contract>({
            primitiveType: 'Contract',
            lifecycleState: 'active',
            title: 'Excessive Retainage Contract',
            contractNumber: 'CTR-RET-EXC',
            partyOrganizationIds: [orgA.id, orgB.id],
            totalValue: 500000,
            retainagePercentage: 105,
            effectiveDate: '2026-01-01',
            expirationDate: '2026-12-31',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidRetainageError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );
    });

    it('VALID: mutates a terminal Contract\'s title — succeeds (proves lock is scoped to financial terms)', () => {
      const orgA = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Term A',
        code: 'ORG-TERM-A',
      });
      const orgB = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Term B',
        code: 'ORG-TERM-B',
      });

      const contract = kernel.createEntity<Contract>({
        primitiveType: 'Contract',
        lifecycleState: 'active',
        title: 'Original Contract Title',
        contractNumber: 'CTR-TERM-01',
        partyOrganizationIds: [orgA.id, orgB.id],
        totalValue: 300000,
        retainagePercentage: 5,
        effectiveDate: '2026-01-01',
        expirationDate: '2026-12-31',
      });

      kernel.mutateEntity<Contract>(contract.id, {
        lifecycleState: 'terminal',
      });

      const updated = kernel.mutateEntity<Contract>(contract.id, {
        title: 'Closed Out Contract Title (Archived)',
      });

      assert.equal(updated.title, 'Closed Out Contract Title (Archived)');
      assert.equal(updated.lifecycleState, 'terminal');
    });

    it('INVALID: attempts to mutate totalValue or retainagePercentage on a terminal Contract (or create directly in terminal) — throws ContractTermsLockedError', () => {
      const orgA = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Term Bad A',
        code: 'ORG-TERM-BAD-A',
      });
      const orgB = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Org Term Bad B',
        code: 'ORG-TERM-BAD-B',
      });

      const contract = kernel.createEntity<Contract>({
        primitiveType: 'Contract',
        lifecycleState: 'active',
        title: 'Terminal Terms Lock Contract',
        contractNumber: 'CTR-TERM-LOCK-01',
        partyOrganizationIds: [orgA.id, orgB.id],
        totalValue: 400000,
        retainagePercentage: 5,
        effectiveDate: '2026-01-01',
        expirationDate: '2026-12-31',
      });

      kernel.mutateEntity<Contract>(contract.id, {
        lifecycleState: 'terminal',
      });

      // Attempt mutating totalValue on terminal contract
      assert.throws(
        () => {
          kernel.mutateEntity<Contract>(contract.id, {
            totalValue: 500000,
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof ContractTermsLockedError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );

      // Attempt direct creation in terminal state
      assert.throws(
        () => {
          kernel.createEntity<Contract>({
            primitiveType: 'Contract',
            lifecycleState: 'terminal',
            title: 'Direct Terminal Creation Contract',
            contractNumber: 'CTR-DIRECT-TERM',
            partyOrganizationIds: [orgA.id, orgB.id],
            totalValue: 400000,
            retainagePercentage: 5,
            effectiveDate: '2026-01-01',
            expirationDate: '2026-12-31',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof ContractTermsLockedError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-06\]/);
          return true;
        }
      );
    });
  });

  describe('8. Invariant 7: Objective Baseline & Scope Integrity (K-INV-07)', () => {
    it('VALID: creates an Objective with actualValue 0 and updates actualValue via mutateEntity — succeeds', () => {
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Safety Objective Project',
        code: 'PRJ-OBJ-01',
        budgetAmount: 1000000,
        currency: 'USD',
        contractValue: 1200000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_01',
      });

      const objective = kernel.createEntity<Objective>({
        primitiveType: 'Objective',
        lifecycleState: 'active',
        title: 'Zero Lost Time Injuries',
        description: 'Maintain zero lost-time injury incidents throughout construction phase',
        targetMetric: 'LTI_Count',
        targetValue: 0,
        actualValue: 0,
        projectId: project.id,
      });

      assert.equal(objective.actualValue, 0);

      const updated = kernel.mutateEntity<Objective>(objective.id, {
        actualValue: 1,
      });

      assert.equal(updated.actualValue, 1);
    });

    it('INVALID: attempts to create an Objective with non-zero actualValue — throws ObjectiveCannotBePreAchievedError', () => {
      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Pre-Achieved Objective Project',
        code: 'PRJ-PRE-ACH',
        budgetAmount: 1000000,
        currency: 'USD',
        contractValue: 1200000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_01',
      });

      assert.throws(
        () => {
          kernel.createEntity<Objective>({
            primitiveType: 'Objective',
            lifecycleState: 'active',
            title: 'Prematurely Achieved Objective',
            description: 'Cannot be created with pre-existing actualValue',
            targetMetric: 'QualityScore',
            targetValue: 100,
            actualValue: 85,
            projectId: project.id,
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof ObjectiveCannotBePreAchievedError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-07\]/);
          return true;
        }
      );
    });

    it('VALID: creates an Objective scoped to an existing Project or Organization — succeeds', () => {
      const org = kernel.createEntity<Organization>({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'Scope Org',
        code: 'ORG-SCOPE',
      });

      const project = kernel.createEntity<Project>({
        primitiveType: 'Project',
        lifecycleState: 'active',
        name: 'Scope Project',
        code: 'PRJ-SCOPE',
        budgetAmount: 500000,
        currency: 'USD',
        contractValue: 600000,
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        owningUnitId: 'unit_01',
      });

      const obj1 = kernel.createEntity<Objective>({
        primitiveType: 'Objective',
        lifecycleState: 'active',
        title: 'Project Scope Objective',
        description: 'Scoped to Project',
        targetMetric: 'MilestonePassRate',
        targetValue: 100,
        actualValue: 0,
        projectId: project.id,
      });

      const obj2 = kernel.createEntity<Objective>({
        primitiveType: 'Objective',
        lifecycleState: 'active',
        title: 'Org Scope Objective',
        description: 'Scoped to Organization',
        targetMetric: 'ESG_Compliance',
        targetValue: 100,
        actualValue: 0,
        scopeEntityId: org.id,
      });

      assert.equal(obj1.projectId, project.id);
      assert.equal(obj2.scopeEntityId, org.id);
    });

    it('INVALID: attempts to create an Objective with missing or invalid scope entity — throws InvalidObjectiveScopeError', () => {
      const person = kernel.createEntity<Person>({
        primitiveType: 'Person',
        lifecycleState: 'active',
        fullName: 'Jane Doe',
        actorKind: 'human',
        roleIds: [],
      });

      // Non-existent scope ID
      assert.throws(
        () => {
          kernel.createEntity<Objective>({
            primitiveType: 'Objective',
            lifecycleState: 'active',
            title: 'Missing Scope Objective',
            description: 'No valid scope entity',
            targetMetric: 'Metric',
            targetValue: 10,
            actualValue: 0,
            scopeEntityId: 'org_non_existent_123',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidObjectiveScopeError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-07\]/);
          return true;
        }
      );

      // Wrong type scope entity (Person instead of Organization or Project)
      assert.throws(
        () => {
          kernel.createEntity<Objective>({
            primitiveType: 'Objective',
            lifecycleState: 'active',
            title: 'Wrong Scope Type Objective',
            description: 'Scoped to Person instead of Org or Project',
            targetMetric: 'Metric',
            targetValue: 10,
            actualValue: 0,
            scopeEntityId: person.id,
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidObjectiveScopeError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-07\]/);
          return true;
        }
      );
    });
  });

  describe('K-INV-08: Resource Capacity Bounds Invariant', () => {
    it('VALID: creates and adjusts Resource capacity within valid bounds [0, totalCapacity]', () => {
      const res = kernel.createEntity<Resource>({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'Diesel Generator Fleet',
        resourceType: 'PowerEquipment',
        totalCapacity: 100,
        availableCapacity: 80,
        unitOfMeasure: 'kVA',
      });

      assert.equal(res.availableCapacity, 80);
      assert.equal(res.totalCapacity, 100);

      // Adjust capacity by -30
      const adjusted = kernel.adjustResourceCapacity(res.id, -30);
      assert.equal(adjusted.availableCapacity, 50);

      // Adjust capacity by -40
      const adjusted2 = kernel.adjustResourceCapacity(res.id, -40);
      assert.equal(adjusted2.availableCapacity, 10);
    });

    it('INVALID: attempts to set availableCapacity < 0 — throws InvalidResourceCapacityError', () => {
      const res = kernel.createEntity<Resource>({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'Water Tank Truck',
        resourceType: 'FluidTank',
        totalCapacity: 50,
        availableCapacity: 10,
        unitOfMeasure: 'liters',
      });

      // 1. Direct creation with negative availableCapacity
      assert.throws(
        () => {
          kernel.createEntity<Resource>({
            primitiveType: 'Resource',
            lifecycleState: 'active',
            name: 'Invalid Tank',
            resourceType: 'FluidTank',
            totalCapacity: 50,
            availableCapacity: -5,
            unitOfMeasure: 'liters',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidResourceCapacityError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-08\]/);
          return true;
        }
      );

      // 2. Direct mutation with availableCapacity throws DirectCapacityMutationNotAllowedError
      assert.throws(
        () => {
          kernel.mutateEntity<Resource>(res.id, { availableCapacity: 5 });
        },
        (err: unknown) => {
          assert.ok(err instanceof DirectCapacityMutationNotAllowedError);
          assert.match((err as Error).message, /Direct absolute mutation of 'availableCapacity'/);
          return true;
        }
      );

      // 3. Adjustment leading to negative availableCapacity
      assert.throws(
        () => {
          kernel.adjustResourceCapacity(res.id, -20); // 10 - 20 = -10 < 0
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidResourceCapacityError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-08\]/);
          return true;
        }
      );
    });

    it('INVALID: attempts to set availableCapacity > totalCapacity — throws InvalidResourceCapacityError', () => {
      const res = kernel.createEntity<Resource>({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'Crane Rigging Equipment',
        resourceType: 'HeavyLift',
        totalCapacity: 20,
        availableCapacity: 15,
        unitOfMeasure: 'units',
      });

      // 1. Direct creation exceeding totalCapacity
      assert.throws(
        () => {
          kernel.createEntity<Resource>({
            primitiveType: 'Resource',
            lifecycleState: 'active',
            name: 'Overcapacity Crane',
            resourceType: 'HeavyLift',
            totalCapacity: 20,
            availableCapacity: 25,
            unitOfMeasure: 'units',
          });
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidResourceCapacityError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-08\]/);
          return true;
        }
      );

      // 2. Adjustment exceeding totalCapacity
      assert.throws(
        () => {
          kernel.adjustResourceCapacity(res.id, 10); // 15 + 10 = 25 > 20
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidResourceCapacityError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-08\]/);
          return true;
        }
      );

      // 3. Adjustment exceeding totalCapacity
      assert.throws(
        () => {
          kernel.adjustResourceCapacity(res.id, 10); // 15 + 10 = 25 > 20
        },
        (err: unknown) => {
          assert.ok(err instanceof InvalidResourceCapacityError);
          assert.match((err as Error).message, /Kernel Invariant Violation \[K-INV-08\]/);
          return true;
        }
      );
    });

    it('INVALID: attempts direct PATCH/mutation of availableCapacity on Resource — throws DirectCapacityMutationNotAllowedError', () => {
      const res = kernel.createEntity<Resource>({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'Generator Unit A',
        resourceType: 'PowerEquipment',
        totalCapacity: 10,
        availableCapacity: 10,
        unitOfMeasure: 'kVA',
      });

      // 1. Attempting direct mutation of availableCapacity (even in-bounds) throws DirectCapacityMutationNotAllowedError
      assert.throws(
        () => {
          kernel.mutateEntity<Resource>(res.id, { availableCapacity: 5 });
        },
        (err: unknown) => {
          assert.ok(err instanceof DirectCapacityMutationNotAllowedError);
          assert.match((err as Error).message, /Direct absolute mutation of 'availableCapacity' on Resource .* is forbidden/);
          return true;
        }
      );

      // 2. Adjust-capacity still works normally
      const adjusted = kernel.adjustResourceCapacity(res.id, -3);
      assert.equal(adjusted.availableCapacity, 7);

      // 3. Patching an unrelated field (e.g. name) on the same Resource still succeeds
      const patched = kernel.mutateEntity<Resource>(res.id, { name: 'Generator Unit A (Renamed)' });
      assert.equal(patched.name, 'Generator Unit A (Renamed)');
      assert.equal(patched.availableCapacity, 7);
    });
  });
});


