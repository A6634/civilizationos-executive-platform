# BRAQMIND REFERENCE ARCHITECTURE
## Specification Version 1.0.0
**Status:** RATIFIED & CURRENT IMPLEMENTATION STACK  
**Security Level:** CORE-OPERATIONAL  
**Release Date:** 2026-07-20  
**Custodian:** Lead Reference Implementer & AS Group Systems Division  

---

## §1 PURPOSE & MAPPING STRATEGY

This Reference Architecture defines **HOW** the technology-agnostic *BraqMind Canonical Architecture v1.0* is mapped to concrete, high-performance technology stacks. While the Canonical Architecture is permanent and independent of implementation, this Reference Architecture describes our production-ready stack designed for rapid execution, durability, and multi-agent coordination.

### 1.1 CANONICAL-TO-PHYSICAL MAPPING MATRIX

| Canonical Layer / Component | Reference Technology Stack | Role & Integration Pattern |
| :--- | :--- | :--- |
| **L0: Hardware Enclave** | GCP Cloud Run Enclaves / Docker | Bounded, secure execution sandboxes. |
| **L1: Sovereign Kernel** | Node.js (v20+ ESM) + TypeScript | Strong type checks; asynchronous IO; fast event loop. |
| **L2: Agent Planning** | Multi-Agent Coordination Engine | Parallelized, state-isolated agent threads. |
| **L3: Memory Substrate** | Google Firestore / PostgreSQL / Redis | Triple-tier persistence: local cache, fast cache, persistent. |
| **L4: Compliance Boundary**| TypeScript Schema Validators (Zod) | Compile-time and runtime blocking validation gates. |
| **L5: Domain Adapters** | Express API Controllers / WebSockets | Bidirectional JSON translation boundaries. |
| **L6: User / HITL Interface**| React v18+ / Vite / Tailwind CSS | High-contrast, responsive dashboard presentation. |
| **L7: Sovereign Network** | REST / gRPC Node Communication | Multi-node ledger synchronization and secure payloads. |

---

## §2 PHYSICAL LAYER DEPLOYMENT SPECIFICATIONS

### 2.1 THE CLIENT-SIDE PRESENTATION (React & Vite)
Our user and human-in-the-loop (HITL) interface is implemented as a single-page application (SPA) built with React and Vite.

*   **Vite Configuration:** Custom configuration serving as the entry point, bundling modules with esbuild into optimized production assets (`/dist`).
*   **Styling Engine:** Tailwind CSS utilizing modern `@import "tailwindcss";` in global stylesheets. Responsive grids (`sm:`, `md:`, `lg:`) are used for desktop-first layouts with mobile-fluid scaling.
*   **Icon Library:** High-contrast icons imported exclusively from `lucide-react`.
*   **Animation System:** Declarative, smooth UI transitions powered by the `motion` (formerly `framer-motion`) package, imported from `motion/react`.
*   **Data Visualization:** Custom D3 and Recharts components used to map the multi-dimensional knowledge graph and outcome scorecard metrics.

### 2.2 THE FULL-STACK APPLICATION SERVER (Express + Node.js)
To prevent API key exposure and handle secure backend operations, the application uses an Express-based proxy server.

*   **Dev Mode Execution:** Dev server executed directly via `tsx server.ts` binding to host `0.0.0.0` on port `3000`.
*   **Production Build & Standalone Run:** 
    *   Vite processes static web assets.
    *   `esbuild` compiles `server.ts` into a bundled, standalone CommonJS CJS file: `dist/server.cjs` via:
        `vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs`
    *   Launched in production using native Node: `node dist/server.cjs`.
*   **Vite Middleware:** Express mounts Vite in development mode using `createServer({ server: { middlewareMode: true }, appType: "spa" })`, ensuring hot asset reloading without port fragmentation.

### 2.3 DATA PERSISTENCE & STORAGE MATRIX (Firebase / SQL)
Our multi-tiered memory substrate relies on cloud-native persistence:

*   **Primary Database (Firestore):** Selected for rapid document reads, real-time sync, and scalable schema flexibility. Used for agent logs, user activity, and the dynamic civilization graph.
*   **Relational Database (PostgreSQL / Cloud SQL):** Used where the user explicitly requests strict relational constraints or SQL auditing capabilities. Managed using Drizzle ORM schemas in `/src/db/schema.ts`.
*   **State-Saving (localStorage):** Local client caching is used for transient UI configurations (collapsed state, active tab, role preferences) but never for core systemic ledgers.

---

## §3 REFERENCE ENVIRONMENT VARIABLE DECLARATIONS
All required environment variables must be declared in `.env.example`. Live secrets are managed outside the codebase via system environment variables.

```env
# .env.example
# The server port (MUST always be 3000)
PORT=3000

# Server-side Gemini API Access Key
GEMINI_API_KEY=

# Primary Database Connection URI (If PostgreSQL SQL is requested)
DATABASE_URL=

# Public Client Configurations
VITE_APP_NAME="BraqMind Master Knowledge Base"
VITE_ENVIRONMENT=production
```

---

## §4 ARCHITECTURE DECISION RECORD MAPPING
Downstream technical decisions map directly back to Canonical ADRs:

*   **Node.js tsx/esbuild bundling** implements **ADR-001 (Downward Acyclic Layering)** by keeping backend compiler structures completely separate from client bundle artifacts.
*   **Express proxy routes (`/api/*`)** implement **ADR-002 (Domain Adapter Isolation)** by keeping API tokens hidden from client runtimes.
*   **TypeScript type-checking & Zod schemas** implement **ADR-003 (16 Universal Primitives Constraint)**, preventing schema corruption.
*   **Isolated Express middleware simulators** implement **ADR-004 (Blocking Invariant Simulation)**, checking request safety before SQL/Firestore writes.
*   **Durable Cloud-hosted databases** implement **ADR-005 (Decoupled Memory Substrate)**, backing up state snapshots with zero-latency caching.

---
**RATIFIED REFERENCE IMPLEMENTATION MODEL**  
*AS-GROUP SYSTEMS ARCHITECTURE DIVISION*
