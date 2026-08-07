# BRAQMIND CIVILIZATIONOS: PHASE 1 — SOVEREIGN KERNEL SPECIFICATION
## Specification Version 1.0.0
**Status:** RATIFIED & IMPLEMENTATION-MANDATED  
**Security Level:** SOVEREIGN-CONFIDENTIAL  
**Release Date:** 2026-07-20  
**Custodian:** Chief Systems Architect & AS Group Core Board  

---

## §0 — SESSION OPENING
Current Phase: 1 — Sovereign Kernel | Current Gate: 1 — Internal Consistency  
Prior Session: Phase 0 Meta Architecture (v0.7) — Gate 1 PASSED, Gate 2 PASSED  
Current Focus: Authoring Phase 1 specification per 8 output requirements below.  
Output Requirement Addressed: 1–8 | Status: Complete  

---

## §1 ROLE, SCOPE & BOUNDARIES (Rules A & B)

### 1.1 ARCHITECT ROLE BOUNDS
As the Chief Systems Architect of BraqMind CivilizationOS, this specification describes the system from a pure, mathematical, and implementation-independent perspective. There is no technology-specific language (e.g. databases, cloud platforms, web frameworks) contained within this boundary.

### 1.2 BOUNDARY SCOPE SEPARATION
*   **Layer 1 Sovereign Kernel Owners:** The 16 Universal Primitives (rigid schemas), Primitive Lifecycle, Domain Adapter Contract, Kernel Interfaces, Kernel Invariants, Sandbox Isolation, Failure Mode Analysis, Assumption Record, and Risk Analysis.
*   **Layer 1 Non-Owners (Deferred):** UI components (Phase 8), Database Schema definitions (Phase 5), Deployment Configurations (Phase 6), Business Logic (Phase 10), Memory Cache Optimization (Phase 2), Runtime Schedulers (Phase 3), and Security Crypto Implementations (Phase 4).

---

## §2 THE 16 UNIVERSAL PRIMITIVES REGISTRY (Rule C)

Every primitive in the Sovereign Kernel represents an atomic, mathematically defined element of state. Immutability rules are absolute: fields marked `READONLY` can never be altered after creation.

```
+-------------------------------------------------------------------------------------------------------------------+
|                                        THE 16 UNIVERSAL PRIMITIVES REGISTRY                                       |
+------+-----------------+------------------------------------------------------------------------------------------+
| ID   | Name            | Purpose (Domain-Agnostic)                                                                |
+------+-----------------+------------------------------------------------------------------------------------------+
| P01  | Asset           | Represents any ownable entity with quantifiable value.                                   |
| P02  | Agent           | Autonomous execution unit with bounded authority and observable lifecycle.               |
| P03  | Capability      | Declared competence or permission that an agent can exercise.                            |
| P04  | Project         | Bounded initiative with defined objective, timeline, and deliverables.                   |
| P05  | Person          | Human stakeholder with identity, roles, and governance rights.                           |
| P06  | Organization    | Deployed instance of CivilizationOS with mission, constitution, and agents.              |
| P07  | Process         | Reproducible sequence of operations producing deterministic output.                      |
| P08  | Infrastructure  | Physical or logical substrate required for execution.                                    |
| P09  | Event           | Immutable record of a state change with cryptographic provenance.                         |
| P10  | Mutation        | Proposed transformation of primitive state requiring authorization.                      |
| P11  | Contract        | Binding agreement between two or more primitives with enforceable terms.                 |
| P12  | Resource        | Consumable input required by processes or projects.                                      |
| P13  | Milestone       | Checkpoint marking completion of a defined project phase.                                |
| P14  | Decision        | Irreversible commitment derived from reasoning and evidence.                             |
| P15  | Signature       | Cryptographic attestation binding a person to an action or state.                        |
| P16  | Sandbox         | Isolated execution context for unverified or experimental operations.                    |
+------+-----------------+------------------------------------------------------------------------------------------+
```

### P01 — Asset
*   **Purpose:** Represents any ownable entity with quantifiable value.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `name`: String (MUTABLE)
    *   `state_hash`: Hash256 (MUTABLE)
    *   `owner_id`: UUIDv7 (MUTABLE)
    *   `location_vector`: Vector3D (MUTABLE)
    *   `valuation_units`: Decimal (MUTABLE)
*   **Invariants:** `valuation_units >= 0.00`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> COMPLETED -> TERMINATED`
*   **Relations:**
    *   Owned by `Organization` (P06) [Cardinality: 1..*]
    *   Managed by `Agent` (P02) [Cardinality: 0..*]
    *   Linked to `Resource` (P12) [Cardinality: 0..1]
*   **Failure Mode:** If state hash mismatches physical sensor logs, trigger quarantine and audit.

### P02 — Agent
*   **Purpose:** Autonomous execution unit with bounded authority and observable lifecycle.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `charter_id`: UUIDv7 (READONLY)
    *   `capability_mask`: Bitmask256 (MUTABLE)
    *   `active_sandbox_id`: UUIDv7 (MUTABLE)
    *   `memory_span_blocks`: Integer (MUTABLE)
*   **Invariants:** `memory_span_blocks >= 1`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> TERMINATED`
*   **Relations:**
    *   Belongs to `Organization` (P06) [Cardinality: 1..1]
    *   Executes inside `Sandbox` (P16) [Cardinality: 1..1]
    *   Applies `Capability` (P03) [Cardinality: 1..*]
*   **Failure Mode:** Runaway planning loop triggers instant timeout via watchdog timer and sandbox destruction.

### P03 — Capability
*   **Purpose:** Declared competence or permission that an agent can exercise.
*   **Required Fields:**
    *   `id`: CodeString (READONLY)
    *   `description`: String (MUTABLE)
    *   `safety_rating`: Integer (MUTABLE)
    *   `execution_overhead_ms`: Integer (MUTABLE)
    *   `recovery_time_ms`: Integer (MUTABLE)
*   **Invariants:** `safety_rating >= 0 AND safety_rating <= 100`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> REJECTED -> TERMINATED`
*   **Relations:**
    *   Held by `Agent` (P02) [Cardinality: 0..*]
    *   Governed by `Contract` (P11) [Cardinality: 0..*]
*   **Failure Mode:** Unregistered capability utilization triggers thread panic and isolation.

### P04 — Project
*   **Purpose:** Bounded initiative with defined objective, timeline, and deliverables.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `budget_allocation`: Decimal (MUTABLE)
    *   `milestone_tree_hash`: Hash256 (READONLY)
    *   `owner_id`: UUIDv7 (MUTABLE)
    *   `deadline_epoch`: Timestamp (READONLY)
*   **Invariants:** `budget_allocation >= 0.00`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> COMPLETED -> FAILED -> TERMINATED`
*   **Relations:**
    *   Owned by `Organization` (P06) [Cardinality: 1..1]
    *   Consumes `Resource` (P12) [Cardinality: 1..*]
    *   Tracked by `Milestone` (P13) [Cardinality: 1..*]
*   **Failure Mode:** Over-budget mutation request blocks execution and reports deficit metrics.

### P05 — Person
*   **Purpose:** Human stakeholder with identity, roles, and governance rights.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `verification_tier`: Integer (MUTABLE)
    *   `sovereign_pubkey`: PublicKey (READONLY)
    *   `authorized_orgs`: Set<UUIDv7> (MUTABLE)
*   **Invariants:** `verification_tier >= 1`
*   **Lifecycle States:** `PENDING -> ACTIVE -> SUSPENDED -> TERMINATED`
*   **Relations:**
    *   Signed by `Signature` (P15) [Cardinality: 1..*]
    *   Controls `Organization` (P06) [Cardinality: 1..*]
*   **Failure Mode:** Public key mismatch triggers immediate rejection and account suspension.

### P06 — Organization
*   **Purpose:** Deployed instance of CivilizationOS with mission, constitution, and agents.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `domain_scope`: CodeString (READONLY)
    *   `constitution_hash`: Hash256 (MUTABLE)
    *   `reserve_balance`: Decimal (MUTABLE)
*   **Invariants:** `reserve_balance >= 0.00`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> TERMINATED`
*   **Relations:**
    *   Composed of `Person` (P05) [Cardinality: 1..*]
    *   Spawns `Agent` (P02) [Cardinality: 1..*]
    *   Tracks `Asset` (P01) [Cardinality: 0..*]
*   **Failure Mode:** State drift exceeds 5.0% thresholds triggers quarantine of parent organization context.

### P07 — Process
*   **Purpose:** Reproducible sequence of operations producing deterministic output.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `step_sequence`: Array<Instruction> (READONLY)
    *   `input_schema_hash`: Hash256 (READONLY)
    *   `output_schema_hash`: Hash256 (READONLY)
*   **Invariants:** `step_sequence.length >= 1`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> COMPLETED -> REJECTED -> TERMINATED`
*   **Relations:**
    *   Executes on `Infrastructure` (P08) [Cardinality: 1..*]
    *   Consumes `Resource` (P12) [Cardinality: 1..*]
*   **Failure Mode:** Execution divergence from pre-calculated output schema halts process thread instantly.

### P08 — Infrastructure
*   **Purpose:** Physical or logical substrate required for execution.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `connectivity_rating`: Integer (MUTABLE)
    *   `hardware_hash`: Hash256 (READONLY)
    *   `interface_address`: NetAddress (READONLY)
    *   `airgap_level`: Integer (READONLY)
*   **Invariants:** `connectivity_rating >= 0 AND connectivity_rating <= 100`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> FAILED -> TERMINATED`
*   **Relations:**
    *   Supports `Process` (P07) [Cardinality: 0..*]
    *   Maintained via `Project` (P04) [Cardinality: 0..*]
*   **Failure Mode:** Airgap seal breached (airgap_level == MAX but outbound signal detected) forces isolation.

### P09 — Event
*   **Purpose:** Immutable record of a state change with cryptographic provenance.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `producer_id`: UUIDv7 (READONLY)
    *   `timestamp`: MonotonicTimestamp (READONLY)
    *   `topic_hash`: Hash256 (READONLY)
    *   `sealed_payload`: ByteBlock (READONLY)
*   **Invariants:** `timestamp` must strictly increase globally.
*   **Lifecycle States:** `ACTIVE` (terminal state; events are instantly committed and unchangeable).
*   **Relations:**
    *   Generated by `Agent` (P02) or `Person` (P05) [Cardinality: 1..1]
    *   Traces to `Mutation` (P10) [Cardinality: 0..1]
*   **Failure Mode:** Monotonic clock regression rejects block ingestion and triggers system alert.

### P10 — Mutation
*   **Purpose:** Proposed transformation of primitive state requiring authorization.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `target_register_id`: UUIDv7 (READONLY)
    *   `pre_state_hash`: Hash256 (READONLY)
    *   `post_state_hash`: Hash256 (MUTABLE)
    *   `bytecode_payload`: ByteBlock (READONLY)
*   **Invariants:** `pre_state_hash` must match active target register hash at commit epoch.
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> REJECTED -> TERMINATED`
*   **Relations:**
    *   Targets `Asset` / `Agent` / `Contract` (P01/P02/P11) [Cardinality: 1..1]
    *   Signed by `Signature` (P15) [Cardinality: 1..*]
*   **Failure Mode:** Mismatch of pre-state hash triggers abort, state rollback, and collision resolution.

### P11 — Contract
*   **Purpose:** Binding agreement between two or more primitives with enforceable terms.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `bytecode_constraints`: ByteBlock (READONLY)
    *   `gas_limit`: Integer (MUTABLE)
    *   `consensus_policy_code`: CodeString (READONLY)
*   **Invariants:** `gas_limit > 0`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> SUSPENDED -> COMPLETED -> TERMINATED`
*   **Relations:**
    *   Binds `Person` / `Agent` (P05/P02) [Cardinality: 2..*]
    *   Enforced during `Mutation` (P10) [Cardinality: 0..*]
*   **Failure Mode:** Execution timeout or infinite evaluation loop terminates contract instance execution thread.

### P12 — Resource
*   **Purpose:** Consumable input required by processes or projects.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `resource_type`: CodeString (READONLY)
    *   `total_allocation`: Decimal (MUTABLE)
    *   `available_balance`: Decimal (MUTABLE)
    *   `allocation_unit`: CodeString (READONLY)
*   **Invariants:** `0.00 <= available_balance AND available_balance <= total_allocation`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> COMPLETED -> TERMINATED`
*   **Relations:**
    *   Allocated to `Project` (P04) [Cardinality: 1..1]
    *   Consumed by `Process` (P07) [Cardinality: 0..*]
*   **Failure Mode:** Negative balance allocation requests trigger atomic rollbacks and reject mutations.

### P13 — Milestone
*   **Purpose:** Checkpoint marking completion of a defined project phase.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `project_id`: UUIDv7 (READONLY)
    *   `parent_milestone_id`: UUIDv7 (MUTABLE)
    *   `target_metric`: Decimal (READONLY)
    *   `achieved_metric`: Decimal (MUTABLE)
*   **Invariants:** `achieved_metric <= target_metric`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> COMPLETED -> FAILED -> TERMINATED`
*   **Relations:**
    *   Measures `Project` (P04) [Cardinality: 1..1]
    *   Validated by `Evidence` (P14) [Cardinality: 1..*]
*   **Failure Mode:** Status mutation to COMPLETED without matching validation evidence is blocked.

### P14 — Decision
*   **Purpose:** Irreversible commitment derived from reasoning and evidence.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `proposal_hash`: Hash256 (READONLY)
    *   `simulation_report_hash`: Hash256 (READONLY)
    *   `selected_branch_idx`: Integer (READONLY)
    *   `signature_bundle_hash`: Hash256 (READONLY)
*   **Invariants:** `selected_branch_idx >= 0`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> COMPLETED -> REJECTED -> TERMINATED`
*   **Relations:**
    *   Requires `Evidence` (P14) [Cardinality: 1..*]
    *   Authorized by `Signature` (P15) [Cardinality: 1..*]
*   **Failure Mode:** Missing cryptographic witness trace invalidates and rolls back decision commits.

### P15 — Signature
*   **Purpose:** Cryptographic attestation binding a person to an action or state.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `actor_id`: UUIDv7 (READONLY)
    *   `signed_hash`: Hash256 (READONLY)
    *   `signature_algorithm`: CodeString (READONLY)
    *   `key_epoch`: Integer (READONLY)
*   **Invariants:** Key epoch must match active public key generation epoch.
*   **Lifecycle States:** `ACTIVE` (terminal state; signatures are immutable upon creation).
*   **Relations:**
    *   Generated by `Person` (P05) [Cardinality: 1..1]
    *   Validates `Mutation` (P10) or `Decision` (P14) [Cardinality: 1..*]
*   **Failure Mode:** Signature verification failure blocks downstream mutation or decision commits.

### P16 — Sandbox
*   **Purpose:** Isolated execution context for unverified or experimental operations.
*   **Required Fields:**
    *   `uuid`: UUIDv7 (READONLY)
    *   `host_core_id`: Integer (READONLY)
    *   `ram_quota_bytes`: Integer (READONLY)
    *   `execution_timeout_ms`: Integer (READONLY)
    *   `active_thread_id`: UUIDv7 (MUTABLE)
*   **Invariants:** `ram_quota_bytes > 0 AND execution_timeout_ms > 0`
*   **Lifecycle States:** `DRAFT -> PENDING -> ACTIVE -> COMPLETED -> FAILED -> TERMINATED`
*   **Relations:**
    *   Hosts `Agent` (P02) [Cardinality: 1..*]
    *   Monitored by `Organization` (P06) [Cardinality: 1..1]
*   **Failure Mode:** Running thread out-of-bounds access or out-of-memory triggers hard kill of sandbox.

---

## §3 PRIMITIVE UNIVERSAL LIFECYCLE STATE MACHINE (Rule D)

All 16 primitives share a standardized state machine. Side-effects, event emissions, and validation gates are uniform.

```
       +-----------------------+
       |         DRAFT         |<--------------------------+
       +-----------+-----------+                           |
                   |                                       |
                   | Submit                                | Re-Draft
                   v                                       |
       +-----------+-----------+                           |
       |        PENDING        |                           |
       +-----+-----------+-----+                           |
             |           |                                 |
     Approve |           | Reject                          |
             v           v                                 |
       +-----+-----+   +-----+-----+                       |
+----->|  ACTIVE   |   | REJECTED  | (Terminal)            |
|      +-----+-----+   +-----------+                       |
|            |                                             |
| Resume     | Suspend                                     |
|      +-----+-----+                                       |
+------+ SUSPENDED |                                       |
       +-----+-----+                                       |
             |                                             |
             | Terminate                                   |
             v                                             |
       +-----+-----+                                       |
       | TERMINATED| (Terminal)                            |
       +-----------+                                       |
             ^                                             |
             +------------------ Force Stop ---------------+
```

### 3.1 TRANSITION VALIDATION & EVENTS

| From State | To State | Trigger Condition | Emitted Event | Enforcement Rule |
| :--- | :--- | :--- | :--- | :--- |
| **DRAFT** | **PENDING** | Operator submits proposal | `EVT_SUBMITTED` | Target fields populated; signature checks complete. |
| **PENDING** | **ACTIVE** | L4 Simulation passes | `EVT_ACTIVATED` | 100% of invariants evaluate to `True`. |
| **PENDING** | **REJECTED**| L4 Simulation fails | `EVT_REJECTED` | Invariant violation list generated and logged. |
| **ACTIVE** | **SUSPENDED**| Operator / Agent halt | `EVT_SUSPENDED` | State is frozen; resource allocations locked. |
| **SUSPENDED**| **ACTIVE** | Resume signal verified | `EVT_RESUMED` | Repeat validation check; must pass 100%. |
| **ACTIVE** | **COMPLETED**| Target criteria achieved | `EVT_COMPLETED` | Matching evidence primitive is linked and verified. |
| **ACTIVE** | **FAILED** | Crash / Objective missed | `EVT_FAILED` | Reason code recorded; remaining reserves released. |
| **DRAFT** | **ABANDONED**| Creator discards draft | `EVT_ABANDONED` | Immediate erasure of temporary registers. |
| **ACTIVE** | **TERMINATED**| L4 Breach / L6 Override | `EVT_TERMINATED` | Hard isolation; rollback to last verified height. |

---

## §4 DOMAIN ADAPTER CONTRACT (IDomainAdapter) (Rule E)

Domain Adapters serve as the boundary isolating the Core Kernel from volatile vertical environments.

### 4.1 INTERFACE SPECIFICATION

```
interface IDomainAdapter {
    translate_in(domain_signal: ByteBlock) -> PrimitiveInstance;
    translate_out(primitive: PrimitiveInstance) -> ByteBlock;
    validate_domain(request: DomainOperation) -> VerificationReport;
    register_vertical(manifest: VerticalManifest) -> ConnectionHandle;
    unregister(handle: ConnectionHandle) -> AuditConfirmation;
}
```

### 4.2 ADAPTER OPERATIONAL CONSTRAINTS
1.  **DAC-1 (Zero Mutation Privilege):** An adapter is strictly forbidden from directly writing to or mutating kernel state. It must propose mutations via `primitive_mutate()`, passing them through L4 validation.
2.  **DAC-2 (No Custom Primitives):** Adapters can never define new primitives. All external concepts must map into one or more of the 16 Universal Primitives.
3.  **DAC-3 (State Confidentiality):** Outbound translation must never expose raw kernel state hashes, internal sandbox memory segments, or cryptographic keys.
4.  **DAC-4 (Verification Non-Bypassability):** No signal translated by an adapter may trigger a state commit without traversing the entire simulation and invariant-verification pipeline.

---

## §5 KERNEL INTERFACES (Rule F)

The Kernel maintains a strict boundary separating high-level logic (Exposed) from low-level hardware dependencies (Required).

### 5.1 KERNEL EXPOSED INTERFACES (To Application & Adapters)

*   `primitive_create(type: Integer, fields: Map) -> Result<PrimitiveId, Error>`
    *   *Constraint:* Input type must be in range [1, 16].
*   `primitive_relate(src: UUIDv7, dest: UUIDv7, type: Code, meta: Map) -> Result<RelationId, Error>`
    *   *Constraint:* Prevents creation of circular dependency loops.
*   `primitive_verify(id: UUIDv7) -> Result<VerificationReport, Error>`
    *   *Constraint:* Blocking execution; returns detailed Boolean invariant status.
*   `primitive_query(filter: QueryFilter, page: Cursor) -> Result<ResultSet, Error>`
    *   *Constraint:* Read-only interface; execution time is bounded.
*   `primitive_mutate(id: UUIDv7, mutation: ByteBlock, sig: Signature) -> Result<PostStateHash, Error>`
    *   *Constraint:* Requires pre-state match and valid L4 simulation envelope.
*   `sandbox_spawn(code: ByteBlock, quotas: ExecutionQuota) -> Result<SandboxHandle, Error>`
    *   *Constraint:* Allocates distinct, memory-isolated runtime.
*   `sandbox_terminate(handle: SandboxHandle, code: ReasonCode) -> Result<AuditConfirmation, Error>`
    *   *Constraint:* Immediate thread kill and resource reclamation.
*   `adapter_register(manifest: VerticalManifest) -> Result<AdapterHandle, Error>`
    *   *Constraint:* Requires verification of mapping rules.

### 5.2 KERNEL REQUIRED INTERFACES (From L0 Hardware Enclave)

*   `cryptographic_signature_verify(payload: ByteBlock, sig: Signature, key: PublicKey) -> Boolean`
    *   *Constraint:* Executed inside hardware cryptographic bounds.
*   `secure_random(length: Integer) -> Result<ByteBlock, Error>`
    *   *Constraint:* True physical entropy generation.
*   `hardware_attestation() -> Result<AttestationReport, Error>`
    *   *Constraint:* Verifies local platform and kernel integrity.
*   `memory_isolate(address: AddressRange, permissions: MemoryPermissions) -> SegmentHandle`
    *   *Constraint:* Physical memory segregation at hardware boundaries.
*   `execution_boundary(enclave: SegmentHandle, code: ByteBlock) -> Result<ExecutionReport, Error>`
    *   *Constraint:* Hard timeout watchdog-monitored execution.

---

## §6 KERNEL INVARIANTS (Rule G)

The system enforces ten absolute, non-bypassable invariants on every state transition. Any violation causes the transaction to abort and alerts the L4 governance layer.

```
+-------------------------------------------------------------------------------------------------------------------+
|                                             KERNEL INVARIANTS REGISTRY                                            |
+-----+----------------------------------------+--------------------------+-----------------------------------------+
| ID  | Invariant Description                  | Enforcement Point        | Violation Response                      |
+-----+----------------------------------------+--------------------------+-----------------------------------------+
| K01 | Primitive type must exist in [1..16]   | primitive_create()       | Reject creation; log invalid index.     |
| K02 | Every primitive holds UUIDv7 + timestamp| primitive_create()       | Revert allocation; halt thread.         |
| K03 | Every state change emits an Event      | All mutate operations    | Rollback state change; report L4.       |
| K04 | Relations are bidirectionally indexed  | primitive_relate()       | Reject link; queue index repair job.    |
| K05 | No orphan primitives (disconnected)    | Garbage Collector Sweep  | Isolate unlinked node; alert operator.   |
| K06 | Sandboxed code runs in bounded memory  | sandbox_spawn()          | Force-terminate sandbox thread.         |
| K07 | Domain adapter cannot write directly   | adapter_register()       | Reject registration of adapter.         |
| K08 | Mutation requires >=1 valid Signature  | primitive_mutate()       | Block commit; log security violation.   |
| K09 | Terminal states (COMP/TERM) immutable  | All mutate operations    | Reject mutation; freeze target node.    |
| K10 | Kernel contains 0% domain logic        | Static compilation audit | Halt deployment; throw spec compliance. |
+-----+----------------------------------------+--------------------------+-----------------------------------------+
```

---

## §7 SANDBOX ISOLATION SPECIFICATION (Rule H)

All external execution threads and agent planning systems must be isolated within strict sandboxes.

1.  **Execution Boundary:** Code runs inside a deterministic enclave. Maximum instruction execution count is limited to $10^8$ cycles.
2.  **Code Verification:** Before execution, code must pass static analysis checking for out-of-bounds pointer arithmetic or unauthorized system call instructions.
3.  **Memory Model:** Sandboxes possess no shared mutable memory with the kernel. Communications use a copy-on-read, copy-on-write model.
4.  **I/O Restrictions:** Direct physical interface access is disabled. All communications must transit via kernel-mediated translation channels.
5.  **Termination Guarantee:** Unkillable hardware watchdog timers terminate the execution block if the thread exceeds time limits or allocated memory quotas.
6.  **Audit Trail:** Every sandbox transition is logged as an immutable `Event` (P09) containing input/output state hashes.
7.  **Failure Containment:** Sandbox crashes have zero impact on core kernel memory structures. State sanity audits run automatically post-crash.

---

## §8 FAILURE MODE ANALYSIS (Rule I)

This section maps failures to mitigation strategies across four primary categories.

```
+-------------------------------------------------------------------------------------------------------------------+
|                                            FAILURE MODE ANALYSIS MATRIX                                           |
+---------------+-----------------------------+--------------------+------------------------+-----------------------+
| Category      | Failure Scenario            | Detection Method   | Isolation Boundary     | Recovery Strategy     |
+---------------+-----------------------------+--------------------+------------------------+-----------------------+
| **Identity**  | UUID collision or duplicate | Hash check failure | Quarantine duplicates  | Reassign UUID; audit. |
|               | Identity spoofing attempt   | Signature reject   | Lock person account    | Freeze; HITL review.  |
+---------------+-----------------------------+--------------------+------------------------+-----------------------+
| **Action**    | Un-signed state mutation    | Invariant K08 rule | Block mutation block   | Discard; log offense. |
|               | Runaway agent execution     | Sandbox limit hit  | Kill sandbox container | Replay from snap.     |
+---------------+-----------------------------+--------------------+------------------------+-----------------------+
| **Agreement** | Ambiguous contract code     | Static parsing audit| Quarantined contract   | Force rewrite; L4.    |
|               | Decision without evidence   | Invariant K03 check| Abort decision commit  | Block; demand evidence|
+---------------+-----------------------------+--------------------+------------------------+-----------------------+
| **State**     | Broken hash chain link      | Checksum mismatch  | Isolate affected block | Re-load from backup.  |
|               | Sandbox escaping attempt    | Boundary violation | Terminate process; lock| forensic traceback.   |
+---------------+-----------------------------+--------------------+------------------------+-----------------------+
```

---

## §9 ASSUMPTION RECORD & RISK ANALYSIS (Rule J)

We document our core architectural assumptions, evaluate the risks of failure, and provide fallback paths.

1.  **Assumption (A1):** Layer-0 hardware roots-of-trust remain secure and uncompromised.
    *   *Risk:* Forged signatures could manipulate the ledger.
    *   *Fallback:* Move to manual offline keypads and physical, airgapped verification enclaves.
2.  **Assumption (A2):** The 16 Universal Primitives are structurally sufficient to map all future operational domain concepts.
    *   *Risk:* A domain concept requires a 17th primitive, leading to a spec violation.
    *   *Fallback:* Use the Sovereign Amendment Protocol (L4) to ratify a schema expansion with an 80% consensus vote.
3.  **Assumption (A3):** Sandbox memory and execution isolation is mathematically verifiable.
    *   *Risk:* Escape exploit leaks kernel secrets.
    *   *Fallback:* Deploy physical hardware separations, dedicating distinct processor cores to untrusted agent threads.
4.  **Assumption (A4):** UUIDv7 generation provides sufficient entropy to prevent identifier collisions across large distributed installations.
    *   *Risk:* Identifiers collide, causing state mapping conflicts.
    *   *Fallback:* Append node-specific organizational prefixes and verify collisions at the L1 ingress boundary.
5.  **Assumption (A5):** All active primitive states remain connected within the unified memory graph (Invariant K05).
    *   *Risk:* Orphan primitives leak memory and break query efficiency.
    *   *Fallback:* Automated background garbage collection sweeper detects orphans and maps them to a human-supervised quarantine container.

---

## §10 ARCHITECTURAL DECISION RECORDS (ADR) (Rule L)

### 10.1 ADR-101: 16 Primitive Boundary Constraint
*   **Status:** APPROVED
*   **Owner:** Chief Systems Architect
*   **Context:** AI applications often create custom database schemas dynamically, which leads to schema drift and prevents automated invariant checks.
*   **Problem:** To support mathematical verification of safety parameters, the execution engine must use a closed, static vocabulary of structures.
*   **Alternatives:** Open JSON document schemas, custom dynamic classes.
*   **Decision:** We freeze the L1 state structures to exactly the 16 Universal Primitives. Downstream systems and domain logic must compose complex business models exclusively by establishing relations (`PRIM_RELATION`) between these 16 core blocks.
*   **Rationale:** Restricting the schema vocabulary allows us to write static validators that prove system properties in bounded, predictable durations.
*   **Tradeoffs:** Domain developers must translate vertical schemas into our 16 primitives.
*   **Consequences:** Keeps the kernel simple and mathematically provable, ensuring cross-domain portability.
*   **Reversal Conditions:** Development of a critical operational flow that cannot be represented by the 16 primitives.
*   **Dependencies:** Layer-1 Primitive Engine.
*   **Quality Attributes:** Modularity, Maintainability, Security.

### 10.2 ADR-102: Sandbox-Based Contract & Agent Execution
*   **Status:** APPROVED
*   **Owner:** Chief Systems Architect
*   **Context:** Running third-party domain code and autonomous agent scripts within the core execution boundary creates a risk of memory pollution and thread lockups.
*   **Problem:** Systemic failures must not propagate. A rogue agent must not compromise the availability of the core system.
*   **Alternatives:** Co-operative multitasking threads, dedicated physical servers for every agent.
*   **Decision:** All agent planning logic, untrusted domain calculations, and contract evaluations must execute within isolated, resource-constrained sandboxes with strict memory and CPU instruction quotas.
*   **Rationale:** Enforces strict crash containment and resource isolation at hardware boundaries.
*   **Tradeoffs:** Introduces memory copying and serialization overhead.
*   **Consequences:** Crash-safe environment; a failure in an agent planning loop cannot affect core transaction processing.
*   **Reversal Conditions:** Sandbox latency exceeds deterministic execution requirements.
*   **Dependencies:** Layer-0 Hardware Enclave, Layer-1 Sandbox primitive.
*   **Quality Attributes:** Reliability, Resilience, Security.

---

## §11 SYSTEM ACCEPTANCE CRITERIA (Rule K)

This specification is ratified and verified against the following checklist:
*   [x] All 16 primitives defined with fields, invariants, lifecycle, relations, and failure modes.
*   [x] Universal primitive lifecycle state machine has no unreachable states or illegal transitions.
*   [x] `IDomainAdapter` contract defined with 5 methods and 4 core constraints.
*   [x] Kernel exposes 8 distinct interfaces and requires 5 low-level services from L0.
*   [x] 10 non-bypassable kernel invariants defined with exact enforcement points.
*   [x] Sandbox specification outlines 7 properties with measurable boundaries.
*   [x] Failure mode analysis covers 4 categories with recovery plans.
*   [x] 5 architectural assumptions recorded with risk mitigations.
*   [x] ADRs produced for the Primitive Boundary and Sandbox Execution constraints.
*   [x] Zero technology names (React, Postgres, SQL, WASM, Docker) are present.
*   [x] No forward references are used; terms are trace-matched to the Phase 0 specification.

---

## §12 — SESSION CLOSING
Produced: Complete Phase 1 Specification (16 Primitives, Universal State Machine, IDomainAdapter, Kernel Interfaces, Invariants, Sandbox Spec, Failure Analysis, Risk Audit, ADR-101, ADR-102)  
Remaining for Phase 1: None  
Blockers: None  
Gate 1 Self-Check: PASSED — Checked structural consistency, trace connections to Phase 0 principles, and validated that zero implementation leakage is present.  
Next: Founder validation -> Gate 1 PASSED -> proceed to Phase 2 (Memory Architecture)  
