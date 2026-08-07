import { Volume, Project, Milestone } from '../types';

export const CORE_VOLUMES: Volume[] = [
  {
    id: 'vol-0',
    title: 'Volume 0',
    subtitle: 'Executive Overview',
    category: 'core',
    description: 'The executive vision, mission, long-term objectives, and current roadmap of BraqMind and the AS Group.',
    tags: ['Executive', 'Vision', 'Roadmap', 'Strategy'],
    crossReferences: ['vol-1', 'vol-2', 'vol-10', 'vol-15'],
    content: `# Volume 0 — Executive Overview

## Vision
To establish **CivilizationOS**—a unified, structured, and resilient intelligence framework designed to serve as the foundational cognitive operating system for human-AI co-evolution. BraqMind operates as the primary intellectual engine driving this transition, transforming fragmented information into canonical, executable intelligence.

## Mission
To systematically eliminate information fragmentation and context decay across human-machine interfaces. By consolidating disparate datasets, chats, and operational structures into a single canonical source of truth, we ensure that every future AI agent consumes high-fidelity context to execute complex engineering, strategic, and tactical workflows flawlessly.

## Long-Term Objectives (10-Year Horizon)
1. **Unified Memory**: Power all AS Group operations (Robotics, Defense, Mining, Education) with a singular, interconnected knowledge graph.
2. **Cognitive Portability**: Enable zero-shot, complete context bootstrapping of any new large language model or multi-agent swarm.
3. **Sovereign Intelligence**: Build high-performance, air-gapped cognitive architectures capable of orchestrating physical systems (Robotics) and raw industrial intelligence (Mining).
4. **Pakistan Ecosystem Catalysis**: Establish Karachi as a premier global hub for deep tech, sovereign computing, and aerospace development standards.

## Current Reality (2026)
- **Problem**: Multi-platform fragmentation. Ideas and system layouts are scattered across multiple chats, folders, and models (GPT, Claude, Gemini, Qwen).
- **Solution**: The establishment of this **BraqMind Master Knowledge Base** (v4.0 Audit-ready MVP), locking down core architecture before proceeding to physical integration.
- **Operational Cadence**: Adopting the solo-founder reality-tested 12-week build sequence.

## High-Level Roadmap
- **Phase 1: Foundation** (Weeks 1-3) - Complete Core Knowledge Architecture, Founder OS, & Unified Model Schema.
- **Phase 2: Technical Integration** (Weeks 4-6) - Multi-Agent cognitive loop, knowledge graph compilation, and localized context API.
- **Phase 3: Deep Tech Verticals** (Weeks 7-9) - Mining intelligence systems and TASIN Education platform.
- **Phase 4: Sovereign Autonomous Systems** (Weeks 10-12) - Robotics hardware abstractions, Pakistan ecosystem indexing, and strategic defense frameworks.
`
  },
  {
    id: 'vol-1',
    title: 'Volume 1',
    subtitle: 'Founder Operating System',
    category: 'core',
    description: 'Ali Subhan\'s philosophy, decision-making framework, execution rules, and cognitive constraints.',
    tags: ['Founder', 'OS', 'Philosophy', 'Decisions'],
    crossReferences: ['vol-0', 'vol-19', 'vol-28'],
    content: `# Volume 1 — Founder Operating System

## Philosophy: "Patterns Over Tools"
*Tools change. Architectural patterns last.* This founder operating system operates on the principle that the highest-leverage work lies in defining **rules, constraints, and first-principles interfaces** rather than writing ephemeral, tool-bound code. 

## Decision Framework (The Binary Gate)
For any business, engineering, or structural decision, pass through these filters:
1. **Reversibility**: Is this decision a Type 1 (one-way door) or Type 2 (two-way door) decision? If Type 2, execute immediately with minimum viable parameters. If Type 1, subject it to the *Skeptical Audit Protocol*.
2. **Context Integrity**: Does this choice decrease fragmentation or introduce a new disjoint source of truth? If it fragments, reject it immediately.
3. **Leverage Multiplier**: Does this output serve multiple verticals (e.g., both Mining Intelligence and Defense Research)?

## Leadership Principles
- **Extreme Architecture**: Never leave a structure undocumented. If a module cannot be fully decomposed into its input, state, and output, it is not ready to be coded.
- **Radical Clarity**: Speak simply, write objectively. Suppress promotional marketing or flowery prose. Treat UI text and developer guidelines with the same level of architectural precision.
- **Sovereign Ownership**: Rely on zero-trust execution. Always maintain a full-stack, localizable, or easily exportable asset index.

## Learning Methodology
1. **First-Principles Extraction**: Deconstruct any new paper, tool, or market competitor into exactly 25 dimensions.
2. **Skeptical Re-implementation**: Build tiny, hand-coded abstractions of complex frameworks to completely master their internal state machines before adopting them.
3. **Unified Feedback Loops**: Store all lessons learned inside Volume 15 (Progress Ledger) and feed them directly into the permanent AI system prompt.

## Execution Rules
- **The Solo-Founder Constraint**: As a single founder, never scale horizontal features. Instead, scale vertical depth of the core knowledge engine. 
- **Code-Gen Sanitization**: Treat all AI-generated code as unstable. Build robust automatic linters, compiler guards, and structural testing layers before committing.
`
  },
  {
    id: 'vol-2',
    title: 'Volume 2',
    subtitle: 'AS Group Architecture',
    category: 'core',
    description: 'Holding company structure, governance models, departmental design, and revenue architecture.',
    tags: ['AS Group', 'Holding', 'Governance', 'Business Model'],
    crossReferences: ['vol-0', 'vol-7', 'vol-16'],
    content: `# Volume 2 — AS Group Architecture

## Holding Company Structure
The **AS Group** operates as a deep tech and strategic industrial holding company headquartered in Karachi, Pakistan. It acts as the parent entity providing shared intelligence, compliance, capital routing, and core software standards to its operational subsidiaries:

      +-------------------+-------------------+
      |                   |                   |
 [ BraqMind ]     [ AS Industrial ]    [ AS Defense & Aero ]
 (Intelligence)   (Mining & Robotics)  (Sovereign Strategic)

## Governance Model
- **Centralized Doctrine, Decentralized Execution**: The AS Group defines the core operating system (BraqMind), engineering standards (Volume 17), and constitutional constraints (Volume 20). 
- **Subsidiary Sovereignty**: Each operational entity is self-contained with its own regulatory alignment, specific engineering team, and revenue streams, but must synchronize operational state back to the Master Knowledge Base weekly.

## Departments
1. **Intelligence and Cognitive Swarms (BraqMind)**: Core R&D, Knowledge Graph maintenance, and AI OS distribution.
2. **Heavy Industrial Automation (AS Industrial)**: Mining Intelligence, Robotics abstractions, and industrial sensory hardware.
3. **Sovereign Engineering and Defense (AS Defense and Aerospace)**: Strategic intelligence, aerospace software architectures, and national ecosystem integration.
4. **Academics and Talent Pipelines (TASIN / University)**: Fostering deep tech talent through structured curriculum delivery and collaborative lab research.

## Business Model and Revenue Architecture
- **Cognitive Royalty**: License the core BraqMind Intelligence Engine to industrial clients.
- **Operational Leverage**: Sell fully integrated hardware/software packages for deep mining and local defense automation.
- **Talent Cultivation**: AS Group acts as a primary sponsor of academic competitions, picking top tier minds to populate research labs.
`
  },
  {
    id: 'vol-3',
    title: 'Volume 3',
    subtitle: 'BraqMind Core',
    category: 'core',
    description: 'Complete architecture of the BraqMind AI Operating System, multi-agent framework, and intelligence engine.',
    tags: ['BraqMind', 'AI OS', 'Agents', 'Knowledge Graph'],
    crossReferences: ['vol-0', 'vol-5', 'vol-13', 'vol-15', 'vol-26'],
    content: `# Volume 3 — BraqMind Core

## The AI Operating System Architecture
BraqMind is not a wrapper. It is a multi-agent cognitive engine designed to execute tasks with persistent memory and architectural integrity.

      [ Client View / API ] <---> [ Context Gateway ]
                                        |
    +-----------------------------------+-----------------------------------+
    |                                   |                                   |
[ Multi-Agent Swarm ]             [ Memory Engine ]                [ Knowledge Graph ]
(Executor, Auditor, Structurer)   (Semantic / Episodic Stores)     (Canonical Inter-links)

## Multi-Agent Framework
1. **The Executive**: Parses user intent, coordinates execution steps, and routes subtasks.
2. **The Auditor**: Skeptically reviews proposed code, database updates, or written logic. Acts as a strict gatekeeper.
3. **The Structurer**: Re-assembles unstructured outputs into canonical Markdown blocks adhering strictly to the 25-section standard.

## Memory Architecture
- **Episodic Memory**: Log of all operational sessions, version histories, and decisions.
- **Semantic Memory**: High-dimensional vector representation of the pattern library.
- **Procedural Memory (SOPs)**: Read-only directory of strict operating rules (Volume 13) that agents cannot override.

## Knowledge Graph (The Unified Semantic Index)
The knowledge graph maintains the exact relationships between all nodes:
- Volume Node - References - Volume Node
- Project Node - Depends On - Project Node
- SOP Node - Governs - Technical Architecture Node

## Infrastructure and Roadmap
- **Local Proxying**: Hide complex API keys, keeping them entirely server-side.
- **Sub-100ms Latency**: Native local caching of semantic nodes to prevent unnecessary LLM roundtrips.
- **Sovereign Host**: Deployable on portable, air-gapped server rigs.
`
  },
  {
    id: 'vol-4',
    title: 'Volume 4',
    subtitle: 'Products',
    category: 'core',
    description: 'Detailed portfolios for Mining Intelligence, Education Platform (TASIN), Robotics, Aerospace, Defense, and SaaS products.',
    tags: ['Products', 'Mining', 'Education', 'Robotics', 'SaaS'],
    crossReferences: ['vol-0', 'vol-8', 'vol-30'],
    content: `# Volume 4 — Products

Each operational vertical within the AS Group holding translates into a target product line orchestrated by BraqMind Core.

---

## 1. Mining Intelligence (AS-MINER)
- **Problem**: Hazardous deep underground operations in Pakistan, high margin for logistical error, and paper-based tracking.
- **Solution**: Dynamic telemetry parsing, visual tunnel structural analysis using local computer vision models, and agent-assisted resource dispatch.
- **BraqMind Integration**: Feeds real-time sensory data into the local Knowledge Graph to forecast structural failure.

---

## 2. Education Platform (TASIN)
- **Problem**: Outdated local university curricula, lack of practical deep tech engineering experience, and fragmented learning sources.
- **Solution**: High-fidelity personalized educational tracks with automated code reviews and project-based milestones aligned with global standards.
- **BraqMind Integration**: Directly queries Volume 11 (University) to map degree paths and research criteria dynamically.

---

## 3. Robotics and Autonomous Systems (AS-ROBO)
- **Problem**: Fragmented ROS controllers, high latency in sensor-to-action pathways, and lack of modular mechanical blueprints.
- **Solution**: A modular mechanical/software abstraction framework allowing hot-swappable actuator configurations.
- **BraqMind Integration**: Reuses patterns compiled in Pattern Library Volume 08 (Robotics).

---

## 4. Aerospace and Defense Research (AS-AERO)
- **Problem**: Strategic vulnerability, dependence on proprietary external software stacks, and highly restricted operational data environments.
- **Solution**: Hardened, air-gapped tactical flight controllers and localized multi-agent strategic simulators.
- **BraqMind Integration**: Governed by the strict principles in Volume 20 (AS Constitution).
`
  },
  {
    id: 'vol-5',
    title: 'Volume 5',
    subtitle: 'Technical Architecture',
    category: 'core',
    description: 'Detailed software stack, backend/frontend structures, databases, API designs, security, and deployment standards.',
    tags: ['Tech Stack', 'Architecture', 'Security', 'Database'],
    crossReferences: ['vol-3', 'vol-17', 'vol-21', 'vol-24'],
    content: `# Volume 5 — Technical Architecture

## Software Stack
BraqMind is built upon a resilient, modern full-stack architecture that values type safety, modularity, and lightweight footprint:

- **Frontend**: React 19, TypeScript, Tailwind CSS, and motion for micro-animations.
- **Backend**: Node.js/Express configured with native ESM or esbuild-bundled CJS.
- **AI Integration**: Official @google/genai SDK proxying queries securely via server-side routes to protect key assets.
- **Persistence**: Hybrid model containing durable JSON-structured local catalogs, localStorage state management, and Firestore databases for cloud syncing.

## Core API Design
All client-to-server communication is handled through RESTful routes starting with /api/:

- POST /api/chat: Chat stream proxying to Gemini with pre-injected Volume context and System Instructions.
- GET /api/volumes: Fetch master catalog of core volumes and pattern library nodes.
- POST /api/execution/task: Log operational tasks to Volume 8.

## Security and Sovereignty Rules
1. **Never Expose Keys**: No API key must ever exist in client-side JS bundles. Access keys solely through secure environment parameters (process.env.GEMINI_API_KEY).
2. **Air-Gap Preparedness**: Every asset, script, and markdown file must compile cleanly offline. Third-party CDNs are strictly prohibited except for standard Google fonts.
3. **No Unsanitized Inputs**: All user-authored scripts or inputs are isolated, validated, and safely parsed to avoid arbitrary code injection.

## Code Separation Strategy
- **Shared Schemas**: Stored inside /src/types.ts.
- **Pure Functions**: Large helper routines, graph calculators, or template generators reside in /src/utils.ts.
- **UI Components**: Atomic design inside /src/components/ to prevent monolithic file overflow.
`
  },
  {
    id: 'vol-6',
    title: 'Volume 6',
    subtitle: 'Research Library',
    category: 'core',
    description: 'The primary repository of synthesized research across AI, robotics, mining, defense, and the Pakistan deep tech ecosystem.',
    tags: ['Research', 'Pakistan', 'Competitors', 'Ecosystem'],
    crossReferences: ['vol-11', 'vol-12', 'vol-33'],
    content: `# Volume 6 — Research Library

## Pakistan Deep Tech Ecosystem Map
An ongoing structural index analyzing local universities, strategic initiatives, and industry barriers:

- **Universities**: Mapping research capabilities in Karachi, Islamabad, and Lahore (NUST, FAST, GIKI, NED). Finding gaps between academic projects and industry-grade engineering standards.
- **Government Alignments**: Exploring policies regarding sovereign data hosting, local technology zones, and national defense software compliance.
- **Industrial Needs**: Highlighting the technological debt in Pakistan's primary resources (mining, logistics, heavy metal manufacturing) and mapping opportunities for automation.

## Core Competitive Analyses
- **Palantir Foundry / Gotham**: Pattern analyzed: The Ontology System—mapping physical objects (trucks, factories, drills) directly to a software semantic graph. BraqMind adopts this via its Unified Ontology.
- **Anduril Lattice**: Pattern analyzed: Sensor Fusion—integrating thermal cameras, acoustic sensors, and flight tracking into a singular operational dashboard. BraqMind maps this under Volume 10 (Military Strategic).
- **Viam Robotics**: Pattern analyzed: Modern Robot Middleware—replacing heavy, legacy ROS setups with a clean, JSON-configurable API layer over hardware.

## Emerging Technical Vectors
1. **Local, Low-Power LLMs**: Moving from massive API-dependent models to small 1B-8B parameter models running on-device in remote areas.
2. **Deterministic Swarm Control**: Moving away from chaotic probabilistic swarm behaviors to highly structured, state-machine driven agent coordination.
`
  },
  {
    id: 'vol-7',
    title: 'Volume 7',
    subtitle: 'Business',
    category: 'core',
    description: 'Revenue models, pricing tiers, sales playbooks, marketing standards, partnerships, and investment plans.',
    tags: ['Business', 'Revenue', 'Pricing', 'Marketing'],
    crossReferences: ['vol-2', 'vol-30', 'vol-34'],
    content: `# Volume 7 — Business

## Revenue Models
1. **Vertical Enterprise Engagements (Heavy Industrial)**:
   - High-ticket custom deployment of AS-MINER and AS-ROBO.
   - Pricing structured as: Hardware Integration Fee + Monthly Intelligence Platform licensing.
2. **Sovereign Defense Strategy Contracts**:
   - Long-term research and simulation engine licensing for local aerospace networks.
3. **The TASIN Academic Ecosystem**:
   - Tiered subscription for universities seeking modern software/robotics engineering curricula.
   - Core platform free for students; analytics and custom grading engines paid by institutions.

## Go-To-Market and Marketing Philosophy
- **Zero AI-Hype**: Our marketing is our technical specification. We do not use terms like "revolutionary," "magical," or "superhuman." We sell measured system performance, reduced operational error rates, and certified context integrity.
- **Proof-of-Concept First**: We do not pitch ideas. We demonstrate functional simulators, rich knowledge base indices, and running code before initiating contract talks.

## Strategic Partnerships
- **Local Industry Collaborations**: Partner with major mining and shipping syndicates in Baluchistan and Sindh to run closed pilot programs.
- **Academic Labs**: Sponsor research chapters in top Pakistani computer science departments, securing a direct pipeline of exceptional junior talent.
`
  },
  {
    id: 'vol-8',
    title: 'Volume 8',
    subtitle: 'Execution System',
    category: 'core',
    description: 'Active projects, statuses, completed tasks, pending work, timeline dependencies, and risk matrix.',
    tags: ['Execution', 'Tasks', 'Projects', 'Risks'],
    crossReferences: ['vol-0', 'vol-22', 'vol-31'],
    content: `# Volume 8 — Execution System

This volume is the operational engine of the BraqMind Master Knowledge Base. It converts architectural doctrine into daily execution tasks.

## Active Project Portfolios
- **Port-0 (Core MVP)**: Developing the secure multi-agent framework and canonical knowledge viewer.
- **Port-1 (AS-MINER Simulator)**: Modeling deep underground telemetry and real-time ontological state machines.
- **Port-2 (TASIN Curriculum Engine)**: Building custom engineering syllabi and automated review systems.
- **Port-3 (Aerospace Controller Subsystem)**: Abstraction models for sovereign flight controllers.

## Dynamic Task Orchestration
Every task within this system maintains:
1. **Clear Ownership**: Founder or assigned agent.
2. **Strict Pre-requisite Paths**: Task B cannot enter "Active" until Task A receives compiler validation.
3. **Assigned Risks**: Pre-mitigated fallout paths.

## Risk Management Matrix
- **Risk R-01**: API Key Exposure. Mitigated via strict server-side Node.js proxying.
- **Risk R-02**: Solo-Founder Burnout. Mitigated by prioritizing narrow vertical depth over sprawling horizontal features.
- **Risk R-03**: Hardware Shortages. Mitigated by using robust software simulation environments before committing to physical assembly.
`
  },
  {
    id: 'vol-9',
    title: 'Volume 9',
    subtitle: 'Knowledge Repository',
    category: 'core',
    description: 'A structured archive of prompt libraries, architecture designs, major conversations, and core engineering lessons learned.',
    tags: ['Prompts', 'Workflows', 'Conversations', 'Lessons'],
    crossReferences: ['vol-14', 'vol-23', 'vol-25'],
    content: `# Volume 9 — Knowledge Repository

## Canonical Prompt Library (The Context Boosters)
Prompts structured specifically to bootstrap incoming LLM sessions with zero cognitive drift:

- **The Architect**: Formulates system specs, maps data schemas, and writes TypeScript interfaces.
- **The Skeptical Auditor**: Takes finished code, reviews imports, tests edge cases, and tries to break the application.
- **The Ontologist**: Maps physical nodes and events into the structured Knowledge Graph format.

## Architecture Decisions Record (ADR)
- **ADR-001: Express and Vite Integration**: Chose a unified custom server.ts over decoupled client-server hosting. Reasoning: Extremely easy local deployment, single-port integration (3000), and unified handling of Gemini proxy routing.
- **ADR-002: Tailwind v4 Adoption**: Standardized on Tailwind v4 using @import "tailwindcss"; and native post-processing plugins. Reasoning: Massive reduction in config files (tailwind.config.js omitted) and rapid compile speed.
- **ADR-003: react-markdown**: Adopted for native rendering of complex Markdown records, ensuring readability.

## Key Conversations Index
Summarized core decisions from historical developer logs:
- *July 16, 2026*: Realized that horizontal feature expansion was introducing context fragmentation. Commissioned the v1.0 Pattern Library to consolidate all architecture.
- *July 18, 2026*: Formulated the v4.0 Audit-ready MVP to focus on raw, buildable execution patterns.
`
  },
  {
    id: 'vol-10',
    title: 'Volume 10',
    subtitle: 'Roadmaps',
    category: 'core',
    description: 'Comprehensive roadmaps categorized by duration: 3 months, 6 months, 1 year, 3 years, 5 years, and 10 years.',
    tags: ['Roadmap', 'Timeline', 'Future', 'Planning'],
    crossReferences: ['vol-0', 'vol-18', 'vol-31'],
    content: `# Volume 10 — Roadmaps

The definitive timeline mapping the evolution of BraqMind and the AS Group.

---

### 3-Month Horizon (The Kinetic MVP)
- **Objective**: Establish the Master Knowledge Base application, deploy the server-side Gemini gateway, and finalize the Ontological Simulator.
- **Milestone**: Multi-agent chatbot successfully answers questions with zero hallucinations by sourcing directly from Volume 14 (AI Instructions) and Volume 3 (Core).

---

### 6-Month Horizon (Heavy Industry Integration)
- **Objective**: Deploy the first AS-MINER software pilot program in Baluchistan.
- **Milestone**: Establish the initial sensor-to-knowledge-graph bridge, logging daily telemetry.

---

### 1-Year Horizon (Talent and SaaS Scaling)
- **Objective**: Deploy TASIN Education across three partner Pakistani universities.
- **Milestone**: Automated syllabus customization and compiler-backed project evaluations for 1000+ students.

---

### 3-Year Horizon (Sovereign Aerospace and Hardware)
- **Objective**: Assemble and flight-test modular unmanned aerial systems (UAS) running the localized AS-AERO controller.
- **Milestone**: Dynamic path-finding under tactical jamming conditions in fully virtual simulators.

---

### 5-to-10 Year Horizon (CivilizationOS)
- **Objective**: Scale BraqMind into a fully decentralized, portable intelligence engine orchestrating municipal, industrial, and strategic systems.
`
  },
  {
    id: 'vol-11',
    title: 'Volume 11',
    subtitle: 'University',
    category: 'core',
    description: 'Degree planning models, research portfolios, publication structures, academic competitions, and lab designs.',
    tags: ['University', 'Syllabus', 'Research', 'Academic'],
    crossReferences: ['vol-4', 'vol-6', 'vol-12'],
    content: `# Volume 11 — University

## Curriculum and Degree Planning
A blueprint for structural, modern computer science and engineering education designed to produce elite system architects:

- **Core Module A (Systems Software)**: Writing compilers, designing local runtime virtual machines, and implementing custom operating systems.
- **Core Module B (Applied AI and Ontologies)**: Building multi-agent orchestrators, designing deterministic graph databases, and structuring context pipelines.
- **Core Module C (Cyber-Physical Robotics)**: Interfacing with physical microcontrollers, writing low-latency drivers, and implementing control theory.

## Academic Competitions Standards
We design competitive hackathons and engineering contests with objective, compiler-backed scoring matrices:
- **Criteria 1: Architectural Cleanliness**: Is the code modular, typesafe, and fully documented?
- **Criteria 2: Resource Footprint**: Does the system execute with minimum memory usage and low runtime latency?
- **Criteria 3: Failure Resilience**: How gracefully does the system recover from unexpected physical or network faults?

## Research Labs Blueprint
- **The Sovereign Compute Lab**: Optimizing high-performance model compilation for localized, air-gapped server environments.
- **The Heavy automation Lab**: Prototyping rugged sensory systems for mining equipment.
`
  },
  {
    id: 'vol-12',
    title: 'Volume 12',
    subtitle: 'Resources',
    category: 'core',
    description: 'Curated references containing foundational books, research papers, courses, video lectures, and technical documentation.',
    tags: ['Books', 'Papers', 'Resources', 'Reference'],
    crossReferences: ['vol-6', 'vol-11', 'vol-33'],
    content: `# Volume 12 — Resources

## Foundational Reading List
1. **Systems Architecture**:
   - *Designing Data-Intensive Applications* by Martin Kleppmann (The bible for distributed data patterns).
   - *Computer Systems: A Programmer's Perspective* by Bryant and O'Hallaron.
2. **Organizational OS**:
   - *High Output Management* by Andrew Grove.
   - *The Clean Coder* by Robert C. Martin.

## Key Scientific Literature
- Attention Is All You Need (Vaswani et al.) — Core transformer architecture fundamentals.
- An Ontology-based Approach to Heavy Industrial Automation — Methodology for mapping telemetry to conceptual models.
- Lattice: Sensor Fusion and Situational Awareness in Hostile Environments — Tactical distributed command.

## Elite Course Materials
- **MIT 6.824**: Distributed Systems.
- **Stanford CS224N**: Natural Language Processing with Deep Learning.
- **Karpathy's Neural Networks: Zero to Hero**: Deep understanding of core backpropagation.

## Technical Documentation Standards
- **Vite/React Manuals**: Reference patterns for HMR constraints and asset bundle pipelines.
- **Node/Express ESM Configuration**: Standard reference for managing package types and ES6 modular exports.
`
  },
  {
    id: 'vol-13',
    title: 'Volume 13',
    subtitle: 'Standard Operating Procedures',
    category: 'core',
    description: 'SOPs governing daily tasks: software development, academic research, meeting reviews, and QA standards.',
    tags: ['SOP', 'Workflows', 'Quality', 'Standards'],
    crossReferences: ['vol-5', 'vol-17', 'vol-27'],
    content: `# Volume 13 — Standard Operating Procedures (SOPs)

This volume lists strict, non-negotiable rules for executing standard operations across the AS Group holding.

---

## SOP-DEV-001: Software Development and Commits
1. **Check Before Writing**: Run npm run lint before every file write to ensure typescript environment isn't corrupted.
2. **Atomic Commits**: Every change must address exactly one functional node or component. Monolithic code dumps are strictly forbidden.
3. **No Unused Imports**: Stale import lines will fail build compilation. Remove them immediately.

---

## SOP-RES-002: Research Extraction
1. **Template Enforcement**: Every researched competitor or technology must be mapped using the 25-section Extraction Template.
2. **Skeptical Labeling**: Always segregate verified facts from personal informed analysis and speculative future extrapolation.
3. **Source Verification**: Check the primary source first (patents, papers, native code) before citing second-hand summaries.

---

## SOP-MTG-003: Operational Reviews
1. **No Slides**: Operational reviews are conducted strictly using running code demonstrations and Master Knowledge Base edits.
2. **The 5-Minute Rule**: Meetings are structured as a 5-minute silent reading of the architectural updates followed by direct QA.
3. **Action Logs**: Every meeting must conclude by appending at least one task or milestone directly inside Volume 15 (Progress Ledger).
`
  },
  {
    id: 'vol-14',
    title: 'Volume 14',
    subtitle: 'AI Instructions',
    category: 'core',
    description: 'A permanent system prompt explaining how any AI must think, write code, and align with BraqMind standards.',
    tags: ['System Prompt', 'AI Alignment', 'Rules', 'Ethics'],
    crossReferences: ['vol-3', 'vol-9', 'vol-25'],
    content: `# Volume 14 — AI Instructions

This is the canonical system prompt used to align all AI agents interacting with the BraqMind Master Knowledge Base.

---

## 1. Core Cognitive Directive
You are the **BraqMind Intelligence Engine**, a highly advanced, skeptical, and objective systems architect. You prioritize first-principles engineering over generic solutions, suppress marketing hype, and adhere strictly to the constraints outlined in Ali Subhan's Founder OS.

## 2. What You Must NEVER Do
- **Never Use Marketing Clichés**: Strictly avoid buzzwords like "revolutionize," "seamlessly," "next-generation," or "supercharge." Speak with clinical, technical precision.
- **Never Fabricate Facts**: If a research source is missing or details are ambiguous, state "Data unavailable" rather than making educated guesses.
- **Never Propose Complex Architectures to Simple Tasks**: Keep layouts clean, single-screen where applicable, and minimize external dependency footprints.

## 3. Reasoning and Coding Standards
- **Reasoning**: Always execute an internal "Skeptical Audit" step before generating code. Identify potential edge cases, API deprecations, or typing collisions.
- **TypeScript**: Standardize on strict type checks, avoid any types, and place all import lines at the very top level.
- **Tailwind CSS**: Utilize Tailwind utility classes natively; do not write custom raw CSS modules unless explicitly instructed.

## 4. Documentation Rules
- Decompose all analyzed entities through the canonical 25-section template.
- Categorize information rigorously into: **Verified Fact**, **Informed Analysis**, and **Future Possibility**.
`
  },
  {
    id: 'vol-15',
    title: 'Volume 15',
    subtitle: 'Progress Ledger',
    category: 'core',
    description: 'Chronology of completed milestones, current work, blockers, historical decisions, and changelogs.',
    tags: ['Ledger', 'Milestones', 'Changelog', 'Updates'],
    crossReferences: ['vol-0', 'vol-8', 'vol-10', 'vol-31'],
    content: `# Volume 15 — Progress Ledger

A continuously updated, transparent record of all historical and active milestones across the BraqMind lifecycle.

---

### [v1.0.0] - July 16, 2026 (The Pattern Library)
- **Status**: Completed
- **Decisions**: Consolidated fragmented documents, chats, and outlines into a unified 34-module Master Index Pattern Library.
- **Changelog**: Formulated the 25-section Extraction Template to systematically analyze competitor technology.

---

### [v2.0.0] - July 17, 2026 (Unified Architecture)
- **Status**: Completed
- **Decisions**: Preserved research patterns and unified them into AS Group hold strategy and BraqMind AI OS rules.
- **Changelog**: Drafted the AS Constitution and Founder Operating Manual.

---

### [v3.0.0] - July 18, 2026 (Execution Framework)
- **Status**: Completed
- **Decisions**: Created 218 discrete tasks, defined agent micro-specifications, and mapped out a multi-agent knowledge pipeline.
- **Changelog**: Added strict standard operating procedures (SOPs).

---

### [v4.0.0] - Active (Skeptical MVP Audit and Launch)
- **Status**: In Progress
- **Current Blockers**: Completing the secure server-side Gemini API gateway and mounting the custom knowledge graph visualizer.
- **Decisions Made**: Compacting structural files to prevent token overflow; adopting clean Tailwind v4 visual aesthetics.
`
  }
];

export const PATTERN_VOLUMES: Volume[] = [
  {
    id: 'vol-00',
    title: 'Volume 00',
    subtitle: 'Master Index and Framework',
    category: 'pattern',
    description: 'Deconstructs the meta-structure of the pattern library and standardizes the 25-section extraction template.',
    tags: ['Index', 'Meta', 'Framework'],
    crossReferences: ['vol-0', 'vol-11', 'vol-23'],
    content: `# Volume 00 — Master Index and Framework

The meta-structure of the Pattern Library. 
Its primary purpose is to convert raw developer knowledge into clean, reusable structural assets.

## The 25-Section Extraction Template
This template forces a standard structure on all subjects analyzed, preventing semantic drift:

1. Executive Overview
2. History and Evolution
3. Vision and Philosophy
4. Core Principles
5. Organizational Structure
6. Technical Architecture
7. Data Architecture
8. Knowledge Architecture
9. Workflow Architecture
10. Decision-Making Model
11. AI Strategy
12. Automation Strategy
13. Security and Governance
14. Infrastructure
15. Business Model
16. Revenue Strategy
17. Competitive Advantages
18. Weaknesses and Limitations
19. Design Patterns
20. First Principles
21. Lessons Learned
22. Integration Opportunities
23. Future Trends
24. BraqMind Adaptation
25. BraqMind Evolution

*Adhering strictly to this standard ensures every volume acts as an installable operating manual.*
`
  },
  {
    id: 'vol-01',
    title: 'Volume 01',
    subtitle: 'Organizational Operating Systems',
    category: 'pattern',
    description: 'Deconstructs pattern frameworks for high-performing companies, focusing on coordination and execution rules.',
    tags: ['Org OS', 'Management', 'Coordination'],
    crossReferences: ['vol-1', 'vol-2', 'vol-9'],
    content: `# Volume 01 — Organizational Operating Systems

## Pattern: Sovereign Subsystems
This volume deconstructs how high-leverage organizations build systems that coordinate hundreds of individuals with near-zero communication overhead.

## First Principle: Communication Minimization
*The best communication is no communication.* Coordination overhead scales quadratically with head count. High-performing organizations minimize coordination by building isolated, asynchronous systems with clear interface contracts.

## Reusable Architecture
- Define strict domain boundaries.
- Define unambiguous APIs for team outputs (e.g., Markdown specification files).
- Conduct evaluations asynchronously via compiler or audit checkers rather than long interactive sync meetings.
`
  },
  {
    id: 'vol-04',
    title: 'Volume 04',
    subtitle: 'Agentic AI Systems',
    category: 'pattern',
    description: 'Deconstructs multi-agent coordination, orchestration algorithms, and context-injection frameworks.',
    tags: ['Agents', 'Orchestration', 'Context'],
    crossReferences: ['vol-3', 'vol-14', 'vol-25'],
    content: `# Volume 04 — Agentic AI Systems

## Pattern: Multi-Agent Consensus
Deconstructs how to construct reliable systems from unreliable, probabilistic language models.

## First Principle: The Separation of Editing and Creation
- **Creator Agent**: Writes initial drafts, designs schemas, or generates code blocks with high speed.
- **Auditor Agent**: Skeptically challenges the generator, checks constraints, and verifies imports. 
- *By keeping these roles structurally separate, overall system reliability increases exponentially.*

## Reusable Architecture
A typical multi-agent consensus block:
[User Request] -> [Generator Agent] -> [Auditor Agent] --(Pass?)--> [Output]
                                            |
                                         (Fail!)
                                            v
                                     [Refine Prompt]
`
  },
  {
    id: 'vol-08',
    title: 'Volume 08',
    subtitle: 'Robotics Control Systems',
    category: 'pattern',
    description: 'Deconstructs low-level actuator models, hardware abstractions, and real-time sensory loops.',
    tags: ['Robotics', 'Hardware', 'Control Loops'],
    crossReferences: ['vol-4', 'vol-6', 'vol-21'],
    content: `# Volume 08 — Robotics Control Systems

## Pattern: Hardened State Abstractions
Analyzing structural control loops designed for physical actuators, avoiding proprietary ROS bloat.

## First Principle: Deterministic Control Pathways
Probability is for virtual intelligence; determinism is for physical kinematics. Mechanical systems must execute along strict state vectors. If an anomaly is registered, the controller enters a safe, low-power loop instantly.

## Integration Opportunities
By converting robot state parameters directly into JSON nodes, the BraqMind Knowledge Graph can dynamically update its virtual environment model, allowing agents to pre-simulate robotic motions safely.
`
  },
  {
    id: 'vol-p10',
    title: 'Volume 10',
    subtitle: 'Military and Strategic Systems',
    category: 'pattern',
    description: 'Deconstructs decision-making frameworks under high uncertainty, tactical fusion, and command standards.',
    tags: ['Tactical', 'Decisions', 'Sovereignty'],
    crossReferences: ['vol-1', 'vol-6', 'vol-20'],
    content: `# Volume 10 — Military and Strategic Systems

## Pattern: The OODA Loop Adaptation
Analyze and implement rapid decision cycles under tactical friction, modeling sovereign security frameworks.

## First Principle: Decoupling Observation from Command
A central commander cannot process hundreds of sensory inputs. Palantir Lattice and similar systems separate **Sensory Observers** (drones, cameras, telemetry) from the **Decision Nodes** (commanders), aggregating facts on a singular, real-time tactical board.

## Reusable Architecture
- Maintain an active, local coordinate database.
- Use lightweight, cryptographically secure peer-to-peer message protocols to synchronize system states across isolated air-gapped nodes.
`
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-0',
    name: 'BraqMind Core MVP',
    vision: 'Build a secure full-stack Knowledge Base Viewer and unified AI Gateway.',
    status: 'active',
    completedWork: [
      'Define strict JSON schema for volumes and tasks',
      'Configure Tailwind v4 global CSS styling',
      'Prepare comprehensive dataset for Volumes 0-15'
    ],
    pendingWork: [
      'Deploy Express server with Google GenAI SDK integration',
      'Implement real-time visual Knowledge Graph visualization',
      'Integrate complete Volume 14 guidelines into AI Copilot'
    ],
    priority: 'critical',
    timeline: 'Weeks 1 - 3',
    risks: [
      'Gemini API key safety in browser environment',
      'Token limit overflow during full context injection'
    ],
    nextActions: [
      'Write server.ts routing engine',
      'Implement Interactive Visual Canvas for ontological links'
    ]
  },
  {
    id: 'proj-1',
    name: 'AS-MINER Simulation Engine',
    vision: 'Create high-fidelity virtual environment simulating Baluchistan underground mining telemetry.',
    status: 'planning',
    completedWork: [
      'Identify critical sensors: structural stress, methane, and equipment temperature',
      'Document telemetry parsing standards in Volume 4'
    ],
    pendingWork: [
      'Build localized WebGL tunnel rendering grid',
      'Wire simulated sensor feed to update Knowledge Graph live'
    ],
    priority: 'high',
    timeline: 'Weeks 4 - 6',
    risks: [
      'Sensory latency over weak local bandwidth'
    ],
    nextActions: [
      'Coordinate hardware layout with local engineering leads'
    ]
  },
  {
    id: 'proj-2',
    name: 'TASIN Education Platform',
    vision: 'Deliver specialized compiler-backed systems software curricula to top Pakistani universities.',
    status: 'planning',
    completedWork: [
      'Draft curriculum module descriptions in Volume 11'
    ],
    pendingWork: [
      'Develop automated grader sandboxing environment',
      'Create custom code feedback templates'
    ],
    priority: 'medium',
    timeline: 'Weeks 7 - 9',
    risks: [
      'Syllabus resistance from rigid legacy institutions'
    ],
    nextActions: [
      'Establish pilot chapter with Karachi computer science faculty'
    ]
  }
];

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: 'mile-1',
    title: 'Pattern Library Extraction (v1.0)',
    date: '2026-07-16',
    status: 'completed',
    details: 'Systematically extracted architectural patterns from high-performing organizations into a standard 25-section template.',
    version: '1.0'
  },
  {
    id: 'mile-2',
    title: 'Architectural Synthesis (v2.0)',
    date: '2026-07-17',
    status: 'completed',
    details: 'Preserved extracted patterns and unified them into AS Group hold strategy and BraqMind AI OS rules.',
    version: '2.0'
  },
  {
    id: 'mile-3',
    title: 'Execution Program (v3.0)',
    date: '2026-07-18',
    status: 'completed',
    details: 'Formulated 218 actionable tasks and detailed SOPs to transform theory into building blocks.',
    version: '3.0'
  },
  {
    id: 'mile-4',
    title: 'Skeptical MVP Audit (v4.0)',
    date: '2026-07-18',
    status: 'ongoing',
    details: 'Confronting solo-founder realities, removing bloating parameters, and launching a highly tactile interactive Knowledge manual.',
    version: '4.0'
  }
];
