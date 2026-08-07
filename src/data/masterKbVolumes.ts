export interface KbSection {
  title: string;
  content: string;
}

export interface KbVolume {
  id: string;
  title: string;
  subtitle: string;
  version: string;
  sections: KbSection[];
  tags: string[];
  lastUpdated: string;
  status: 'active' | 'draft' | 'experimental';
}

export const MASTER_KB_VOLUMES: KbVolume[] = [
  {
    id: 'vol-0',
    title: 'Volume 0',
    subtitle: 'Executive Overview',
    version: '5.0.0',
    tags: ['Executive', 'Vision', 'Roadmap', 'Strategy'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Core Vision',
        content: 'Establish CivilizationOS as a unified, structured, and resilient intelligence framework designed to serve as the foundational cognitive operating system for human-AI co-evolution.'
      },
      {
        title: 'Mission Statement',
        content: 'Systematically eliminate information fragmentation and context decay across human-machine interfaces.'
      },
      {
        title: 'Strategic Objectives',
        content: 'Power all AS Group operations (Robotics, Defense, Mining, Education) with a singular, interconnected knowledge graph.'
      }
    ]
  },
  {
    id: 'vol-1',
    title: 'Volume 1',
    subtitle: 'Founder Operating System',
    version: '5.0.0',
    tags: ['Founder', 'OS', 'Philosophy', 'Decisions'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Decision-Making Framework',
        content: 'Filter actions through reversibility, context integrity, and leverage multipliers.'
      },
      {
        title: 'Extreme Architecture Doctrine',
        content: 'Never leave a structure undocumented. Decompose every module into strict inputs, states, and outputs.'
      },
      {
        title: 'Solo-Founder Operational Rules',
        content: 'As a single founder, avoid scaling horizontal features. Deepen vertical execution loops instead.'
      }
    ]
  },
  {
    id: 'vol-2',
    title: 'Volume 2',
    subtitle: 'AS Group Architecture',
    version: '5.0.0',
    tags: ['AS Group', 'Holding', 'Governance', 'Business Model'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Corporate Holding Structure',
        content: 'AS Group acts as a deep tech and strategic industrial holding company providing capital and software standards.'
      },
      {
        title: 'Departmental Breakdown',
        content: 'Operations divided into Cognitive Swarms, Heavy Industry Automation, Sovereign Engineering, and Academic Pipelines.'
      },
      {
        title: 'Subsidiary Synchronization Rules',
        content: 'Each subsidiary must synchronize local state back to the Master Knowledge Base weekly.'
      }
    ]
  },
  {
    id: 'vol-3',
    title: 'Volume 3',
    subtitle: 'BraqMind Core',
    version: '5.0.0',
    tags: ['Core', 'BraqMind', 'Cognitive', 'Orchestrator'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Cognitive Engine Architecture',
        content: 'Provides ontological abstractions and context-stamping modules for sovereign reasoning.'
      },
      {
        title: 'Dynamic Graph Compilation',
        content: 'Translates unstructured logs into canonical nodes and edges inside the civilization graph.'
      },
      {
        title: 'System Boundary Enforcers',
        content: 'Ensures data streams adhere strictly to privacy boundaries and cross-domain access levels.'
      }
    ]
  },
  {
    id: 'vol-4',
    title: 'Volume 4',
    subtitle: 'Products',
    version: '5.0.0',
    tags: ['Products', 'Applications', 'Deployments'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'CivilizationOS Framework',
        content: 'A local-first, multi-module operation suite encompassing swarm, twin, graph, and economic ledgers.'
      },
      {
        title: 'TASIN Grader Suite',
        content: 'Secure sandbox environment parsing student software compile paths and logical code assertions.'
      },
      {
        title: 'AS-MINER Telemetry Suite',
        content: 'Ruggedized edge telemetry parser integrating mining scraper and drill coordinate trackers.'
      }
    ]
  },
  {
    id: 'vol-5',
    title: 'Volume 5',
    subtitle: 'Technical Architecture',
    version: '5.0.0',
    tags: ['Technical', 'Tech Stack', 'Standards'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'UI Design Token System',
        content: 'Defines typography (Inter/Space Grotesk/Mono) and responsive spacing classes.'
      },
      {
        title: 'State Routing Mechanics',
        content: 'Decoupled routing pipelines relying on browser URL search query parameters as declarative state.'
      },
      {
        title: 'Execution Sanitizers',
        content: 'Continuous automated syntax and type checkers ensuring Zero-Drift codebase compilations.'
      }
    ]
  },
  {
    id: 'vol-6',
    title: 'Volume 6',
    subtitle: 'Research Library',
    version: '5.0.0',
    tags: ['Research', 'Sovereign', 'Systems'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Subsurface Electromagnetic Research',
        content: 'Propagation analysis of RF bands inside deep metallic mineralization layers.'
      },
      {
        title: 'Autonomous Swarm Collaboration',
        content: 'Formal proofs for distributed task negotiation without centralized brokers.'
      },
      {
        title: 'Context Decay Control Equations',
        content: 'Mathematical formulations ensuring context semantic density persists across iterative model invocations.'
      }
    ]
  },
  {
    id: 'vol-7',
    title: 'Volume 7',
    subtitle: 'Business',
    version: '5.0.0',
    tags: ['Business', 'Strategy', 'Commercial'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Sovereign License Models',
        content: 'Distributing CivilizationOS nodes under strict local hardware execution contracts.'
      },
      {
        title: 'Baluchistan Mining Joint Ventures',
        content: 'Capital allocation tables and joint exploration rights for mineral-dense zones.'
      },
      {
        title: 'Deep Tech Talent Funnels',
        content: 'Cooperative frameworks funding local university research fellowships.'
      }
    ]
  },
  {
    id: 'vol-8',
    title: 'Volume 8',
    subtitle: 'Execution System',
    version: '5.0.0',
    tags: ['Execution', 'Sprint', 'Cadence'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: '12-Week Sprint Schedules',
        content: 'Structuring objectives into high-stress, fully dedicated vertical delivery epochs.'
      },
      {
        title: 'Solo Developer Engineering Guidelines',
        content: 'Prohibits horizontal feature bloat and mandates strict modular isolation.'
      },
      {
        title: 'Continuous Verification Sprints',
        content: 'Mandatory end-of-week compilation and zero-issue code audits.'
      }
    ]
  },
  {
    id: 'vol-9',
    title: 'Volume 9',
    subtitle: 'Knowledge Repository',
    version: '5.0.0',
    tags: ['Knowledge', 'Wiki', 'Taxonomy'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Ontological Primitive Index',
        content: 'Canonical index of all system entities, activities, and operational guidelines.'
      },
      {
        title: 'Taxonomic Classification Rules',
        content: 'Guidelines for sorting research entries into core and pattern classifications.'
      },
      {
        title: 'Skeptical Audit Records',
        content: 'Historical database of rejected ideas and deconstructed competitors.'
      }
    ]
  },
  {
    id: 'vol-10',
    title: 'Volume 10',
    subtitle: 'Roadmaps',
    version: '5.0.0',
    tags: ['Roadmaps', 'Timeline', 'Future'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Multi-Agent Autonomous Mines',
        content: 'Roadmap for fully self-coordinating underground drone fleets in Chagai.'
      },
      {
        title: 'Karachi Aerospace Enclaves',
        content: 'Target timelines for local software telemetry hubs supporting local drone assemblies.'
      },
      {
        title: 'Unified Education Core',
        content: 'Phased launch of AST sandboxes across regional IT universities.'
      }
    ]
  },
  {
    id: 'vol-11',
    title: 'Volume 11',
    subtitle: 'University',
    version: '5.0.0',
    tags: ['University', 'Education', 'Talent'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Systems Software Curriculum',
        content: 'Curriculum designed for compiling high-performance, localizable OS abstractions.'
      },
      {
        title: 'Sovereign Lab Protocols',
        content: 'Rules for university lab networks connecting to BraqMind educational nodes.'
      },
      {
        title: 'Collaborative Sandbox Guidelines',
        content: 'Enabling student sandbox tests without exposing sensitive corporate assets.'
      }
    ]
  },
  {
    id: 'vol-12',
    title: 'Volume 12',
    subtitle: 'Resources',
    version: '5.0.0',
    tags: ['Resources', 'Assets', 'Directories'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Server and Infrastructure Inventory',
        content: 'Directory of air-gapped regional container host nodes and memory cells.'
      },
      {
        title: 'API Endpoint Specifications',
        content: 'Strict contract layout for local gateway endpoints and reverse-proxy routes.'
      },
      {
        title: 'Open Source Abstraction Index',
        content: 'Index of trusted public modules and exact compiled versions approved for integration.'
      }
    ]
  },
  {
    id: 'vol-13',
    title: 'Volume 13',
    subtitle: 'Standard Operating Procedures',
    version: '5.0.0',
    tags: ['SOP', 'Operations', 'Compliance'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Emergency Containment Protocols',
        content: 'SOP for immediate container shutdown upon detection of network anomaly.'
      },
      {
        title: 'Deployment Security Checks',
        content: 'SOP verifying local hashes before pushing modules to live enclaves.'
      },
      {
        title: 'Inter-Agent Conflict Resolution',
        content: 'SOP for rolling back contradictory directives using constitution criteria.'
      }
    ]
  },
  {
    id: 'vol-14',
    title: 'Volume 14',
    subtitle: 'AI Instructions',
    version: '5.0.0',
    tags: ['AI Instructions', 'Prompts', 'System Prompt'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'System Prompt Blueprint',
        content: 'Universal instruction template injected into all server-side reasoning nodes.'
      },
      {
        title: 'Response Structure Mandates',
        content: 'Mandates strict object structure outputs and complete suppression of conversational clutter.'
      },
      {
        title: 'Context Injection Rules',
        content: 'Controls how files and local states are injected into agent memory windows.'
      }
    ]
  },
  {
    id: 'vol-15',
    title: 'Volume 15',
    subtitle: 'Progress Ledger',
    version: '5.0.0',
    tags: ['Progress', 'Audit', 'Ledger'],
    lastUpdated: '2026-07-19',
    status: 'active',
    sections: [
      {
        title: 'Weekly Deliverable Log',
        content: 'Chronological timeline of system builds, database updates, and compliance checks.'
      },
      {
        title: 'Lessons Learned Archive',
        content: 'Failures, bottlenecks, and corresponding architectural corrections documented weekly.'
      },
      {
        title: 'Outstanding Goals Tracker',
        content: 'Backlog of strategic and hardware vertical implementations for subsequent 12-week cycles.'
      }
    ]
  }
];
