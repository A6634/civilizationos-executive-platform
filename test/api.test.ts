import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { AddressInfo } from 'node:net';
import fs from 'node:fs';
import { Organization } from '../src/kernel/primitives';

describe('Kernel REST API Integration Suite', () => {
  let app: any;
  let kernelDb: any;
  let server: any;
  let baseUrl: string;

  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.KERNEL_DB_PATH = './kernel_test_api.db';

    const serverModule = await import('../server');
    app = serverModule.app;
    kernelDb = serverModule.kernelDb;

    await new Promise<void>((resolve) => {
      server = app.listen(0, () => {
        const address = server.address() as AddressInfo;
        baseUrl = `http://127.0.0.1:${address.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      if (typeof server.closeAllConnections === 'function') {
        server.closeAllConnections();
      }
      await new Promise<void>((resolve) => server.close(resolve));
    }
    kernelDb.close();
    ['./kernel_test_api.db', './kernel_test_api.db-wal', './kernel_test_api.db-shm'].forEach((p) => {
      if (fs.existsSync(p)) {
        try {
          fs.unlinkSync(p);
        } catch {}
      }
    });
  });

  it('POST a valid entity, confirm 201/200 and retrievable via GET', async () => {
    // 1. POST valid entity
    const postRes = await fetch(`${baseUrl}/api/kernel/entities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primitiveType: 'Organization',
        lifecycleState: 'active',
        name: 'API Test Mining Corp',
        code: 'ORG-API-001',
      }),
    });

    assert.ok(postRes.status === 201 || postRes.status === 200, `Expected 201 or 200, got ${postRes.status}`);
    const createdEntity = (await postRes.json()) as Organization;
    assert.ok(createdEntity.id);
    assert.equal(createdEntity.name, 'API Test Mining Corp');

    // 2. GET entity by ID
    const getRes = await fetch(`${baseUrl}/api/kernel/entities/${createdEntity.id}`);
    assert.equal(getRes.status, 200);
    const fetchedEntity = (await getRes.json()) as Organization;
    assert.equal(fetchedEntity.id, createdEntity.id);
    assert.equal(fetchedEntity.name, 'API Test Mining Corp');
  });

  it('POST a Decision with no evidenceIds, confirm 422 with MissingEvidenceForDecisionError in body', async () => {
    const postRes = await fetch(`${baseUrl}/api/kernel/entities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primitiveType: 'Decision',
        lifecycleState: 'active',
        title: 'Unauthorized Emergency Evacuation',
        rationale: 'No sensor evidence provided',
        evidenceIds: [], // Missing evidence!
      }),
    });

    assert.equal(postRes.status, 422);
    const body = (await postRes.json()) as { error: string; message: string };
    assert.equal(body.error, 'MissingEvidenceForDecisionError');
    assert.match(body.message, /Kernel Invariant Violation \[K-INV-03\]/);
  });

  it('PATCH a terminal entity, confirm 422 with TerminalEntityMutationError', async () => {
    // 1. Create a terminal entity (e.g. Organization in terminal state)
    const postRes = await fetch(`${baseUrl}/api/kernel/entities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primitiveType: 'Organization',
        lifecycleState: 'terminal', // Terminal state
        name: 'Legacy Terminated Corp',
        code: 'ORG-TERM-999',
      }),
    });

    assert.ok(postRes.status === 201 || postRes.status === 200);
    const terminalEntity = (await postRes.json()) as Organization;

    // 2. Attempt to PATCH terminal entity
    const patchRes = await fetch(`${baseUrl}/api/kernel/entities/${terminalEntity.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Illegal Mutation Attempt Name',
      }),
    });

    assert.equal(patchRes.status, 422);
    const body = (await patchRes.json()) as { error: string; message: string };
    assert.equal(body.error, 'TerminalEntityMutationError');
    assert.match(body.message, /Kernel Invariant Violation \[K-INV-02\]/);
  });

  it('POST /api/kernel/entities/:id/adjust-capacity, confirm valid relative adjustment and K-INV-08 422 error on bounds violation', async () => {
    // 1. Create a Resource
    const createRes = await fetch(`${baseUrl}/api/kernel/entities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'API Resource Mixer',
        resourceType: 'HeavyEquipment',
        totalCapacity: 10,
        availableCapacity: 10,
        unitOfMeasure: 'units',
      }),
    });

    assert.ok(createRes.status === 201 || createRes.status === 200);
    const resource = await createRes.json();

    // 2. Adjust capacity by -4
    const adjust1 = await fetch(`${baseUrl}/api/kernel/entities/${resource.id}/adjust-capacity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delta: -4 }),
    });

    assert.equal(adjust1.status, 200);
    const adjBody1 = await adjust1.json();
    assert.equal(adjBody1.availableCapacity, 6);

    // 3. Attempt adjustment by -10 (6 - 10 = -4 < 0) -> expect 422 InvalidResourceCapacityError
    const adjust2 = await fetch(`${baseUrl}/api/kernel/entities/${resource.id}/adjust-capacity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delta: -10 }),
    });

    assert.equal(adjust2.status, 422);
    const errBody = await adjust2.json();
    assert.equal(errBody.error, 'InvalidResourceCapacityError');
    assert.match(errBody.message, /Kernel Invariant Violation \[K-INV-08\]/);
  });

  it('PATCH resource availableCapacity directly, confirm 422 with DirectCapacityMutationNotAllowedError', async () => {
    const createRes = await fetch(`${baseUrl}/api/kernel/entities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        primitiveType: 'Resource',
        lifecycleState: 'active',
        name: 'API Patch Resource',
        resourceType: 'PowerEquipment',
        totalCapacity: 20,
        availableCapacity: 20,
        unitOfMeasure: 'kVA',
      }),
    });

    assert.ok(createRes.status === 201 || createRes.status === 200);
    const resource = await createRes.json();

    const patchRes = await fetch(`${baseUrl}/api/kernel/entities/${resource.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ availableCapacity: 10 }),
    });

    assert.equal(patchRes.status, 422);
    const body = await patchRes.json();
    assert.equal(body.error, 'DirectCapacityMutationNotAllowedError');
    assert.match(body.message, /Direct absolute mutation of 'availableCapacity'/);
  });
});
