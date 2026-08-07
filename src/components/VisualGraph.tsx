import React, { useState, useMemo, useEffect, useRef } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Network, 
  Search, 
  Sliders, 
  Play, 
  Pause, 
  HelpCircle, 
  Radio, 
  Clock, 
  AlertTriangle, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  Minimize2, 
  Zap, 
  TrendingUp, 
  GitBranch, 
  Eye, 
  BookOpen, 
  Share2, 
  Lock 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Blocker 2 Specifications
type NodeType = 
  | 'People' 
  | 'Orgs' 
  | 'Knowledge' 
  | 'Projects' 
  | 'Assets' 
  | 'Capabilities' 
  | 'Processes' 
  | 'Laws' 
  | 'Resources' 
  | 'Infrastructure' 
  | 'Markets' 
  | 'Research' 
  | 'Technologies';

type EdgeType = 
  | 'owns' 
  | 'creates' 
  | 'depends_on' 
  | 'requires' 
  | 'improves' 
  | 'conflicts_with' 
  | 'governs' 
  | 'delegates' 
  | 'learns_from';

interface GraphNode {
  id: string;
  label: string;
  type: NodeType;
  val: number; // weight
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  fx?: number;
  fy?: number;
  description: string;
  owner: string;
  confidence: number;
  lastUpdated: string;
  status: 'ACTIVE' | 'WARNING' | 'FAILED' | 'GHOST';
  evidenceRefs: string[];
}

interface GraphEdge {
  source: string;
  target: string;
  label: EdgeType;
  strength: number; // 1-10
  evidence: string;
  timestamp: string;
}

// 13 Node Types with specific color matrices
const NODE_COLORS: Record<NodeType, { bg: string; text: string; border: string; glow: string }> = {
  People: { bg: 'bg-blue-950', text: 'text-blue-400', border: 'border-blue-500', glow: 'shadow-blue-500/20' },
  Orgs: { bg: 'bg-emerald-950', text: 'text-emerald-400', border: 'border-emerald-500', glow: 'shadow-emerald-500/20' },
  Knowledge: { bg: 'bg-purple-950', text: 'text-purple-400', border: 'border-purple-500', glow: 'shadow-purple-500/20' },
  Projects: { bg: 'bg-orange-950', text: 'text-orange-400', border: 'border-orange-500', glow: 'shadow-orange-500/20' },
  Assets: { bg: 'bg-yellow-950', text: 'text-yellow-400', border: 'border-yellow-500', glow: 'shadow-yellow-500/20' },
  Capabilities: { bg: 'bg-teal-950', text: 'text-teal-400', border: 'border-teal-500', glow: 'shadow-teal-500/20' },
  Processes: { bg: 'bg-zinc-900', text: 'text-zinc-400', border: 'border-zinc-550', glow: 'shadow-zinc-500/20' },
  Laws: { bg: 'bg-red-950', text: 'text-red-400', border: 'border-red-500', glow: 'shadow-red-500/20' },
  Resources: { bg: 'bg-amber-950', text: 'text-amber-500', border: 'border-amber-600', glow: 'shadow-amber-500/20' },
  Infrastructure: { bg: 'bg-slate-900', text: 'text-slate-400', border: 'border-slate-500', glow: 'shadow-slate-500/20' },
  Markets: { bg: 'bg-pink-950', text: 'text-pink-400', border: 'border-pink-500', glow: 'shadow-pink-500/20' },
  Research: { bg: 'bg-indigo-950', text: 'text-indigo-400', border: 'border-indigo-500', glow: 'shadow-indigo-500/20' },
  Technologies: { bg: 'bg-cyan-950', text: 'text-cyan-400', border: 'border-cyan-500', glow: 'shadow-cyan-500/20' },
};

export default function VisualGraph({ activeVolumeId, onSelectVolume }: any) {
  // SVG Canvas Reference
  const svgRef = useRef<SVGSVGElement>(null);

  const [searchParams] = useSearchParams();
  const nodeParam = searchParams.get('node');

  // Graph state variables
  const [nodes, setNodes] = useState<GraphNode[]>([
    { id: 'ceo', label: 'Sovereign-CEO', type: 'People', val: 15, x: 200, y: 150, description: 'AS Group primary autonomous executive decision model. Runs multi-modal game theory simulations.', owner: 'AS Group Executive Board', confidence: 98, lastUpdated: 'Karachi, 10 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V1', 'V4'] },
    { id: 'cto', label: 'Sovereign-CTO', type: 'People', val: 12, x: 200, y: 350, description: 'Autonomous research, testing, and design architect model. Authorizes the 8-field pattern Extractions.', owner: 'AS Group R&D Division', confidence: 96, lastUpdated: 'Karachi, 20 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V3', 'V5'] },
    { id: 'as_group', label: 'AS Group', type: 'Orgs', val: 20, x: 450, y: 250, description: 'Deep Tech holding structure managing assets across geology, robotics, education, and aviation.', owner: 'Founder Ali Subhan', confidence: 100, lastUpdated: 'Karachi, 1 hr ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V1'] },
    { id: 'tasin', label: 'TASIN Academy', type: 'Orgs', val: 14, x: 700, y: 120, description: 'Computer Science and Systems Engineering Academy enforcing AST-based validation on compiler tracks.', owner: 'AS Group Education', confidence: 99, lastUpdated: 'Karachi, 2 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V12', 'V13'] },
    { id: 'as_miner', label: 'AS-MINER Ops', type: 'Orgs', val: 14, x: 700, y: 380, description: 'Subterranean mineral and geotechnical drilling operation utilizing real-time sensor meshes.', owner: 'AS Group Mining Division', confidence: 94, lastUpdated: 'Karachi, 5 mins ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V8', 'V9'] },
    
    // Knowledge & Research Nodes
    { id: 'constitution', label: 'Sovereign Constitution', type: 'Knowledge', val: 16, x: 450, y: 100, description: 'The 17 immutable design invariants enforcing zero context drift and sovereign identity separation.', owner: 'AS Group Council', confidence: 100, lastUpdated: 'Karachi, 3 days ago', status: 'ACTIVE', evidenceRefs: ['V0', 'V1'] },
    { id: 'materials_res', label: 'Composite Lattice', type: 'Research', val: 10, x: 880, y: 450, description: 'Advanced composite graphene formulation designed for structural lining under deep geomechanical strain.', owner: 'AS Research Institute', confidence: 92, lastUpdated: 'Karachi, 15 mins ago', status: 'ACTIVE', evidenceRefs: ['V2', 'V14'] },
    { id: 'tunnel_mesh', label: 'Tunnel Sensor Mesh', type: 'Infrastructure', val: 11, x: 880, y: 300, description: 'Interconnected array of fiber-optic strain monitors and infrared gas detectors running on RF-Mesh.', owner: 'AS-MINER Geotechnics', confidence: 95, lastUpdated: 'Karachi, Real-Time Feed', status: 'ACTIVE', evidenceRefs: ['V8', 'V11'] },
    
    // Tech & Project Nodes
    { id: 'ast_grader', label: 'AST Sandboxed Grader', type: 'Technologies', val: 11, x: 880, y: 100, description: 'Client-side WASM compilation sandbox preventing arbitrary code executions while measuring student complexity.', owner: 'TASIN CS Academy', confidence: 98, lastUpdated: 'Karachi, 4 mins ago', status: 'ACTIVE', evidenceRefs: ['V12', 'V13'] },
    { id: 'capital_route', label: 'Multi-Asset Routing', type: 'Projects', val: 10, x: 450, y: 400, description: 'Deterministic cash-flow allocations across AS Group development nodes tied to Milestone ratification.', owner: 'Executive Office', confidence: 97, lastUpdated: 'Karachi, 30 mins ago', status: 'ACTIVE', evidenceRefs: ['V2', 'V6'] },
    { id: 'carbon_comp', label: 'Carbon Compliance', type: 'Laws', val: 10, x: 450, y: 520, description: 'Continuous carbon monitoring audit validating energy usage thresholds on mineral routing loops.', owner: 'Regulatory Compliance Officer', confidence: 99, lastUpdated: 'Karachi, 12 hrs ago', status: 'ACTIVE', evidenceRefs: ['V15'] },
    
    // Ghost Nodes (Digital Twin Simulations) - Rendered with Ghosted effects
    { id: 'drone_swarm', label: 'Sovereign Drone Link', type: 'Technologies', val: 9, x: 150, y: 500, description: 'PREDICTED FUTURE NODE: Hardened autonomous aerodynamic swarm node with local PID controls.', owner: 'Aero Avionics Core', confidence: 75, lastUpdated: 'Simulated Projection', status: 'GHOST', evidenceRefs: ['V10', 'V11'] },
  ]);

  const [kernelGraphEntities, setKernelGraphEntities] = useState<any[]>([]);

  useEffect(() => {
    const fetchKernelEntitiesForGraph = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          setKernelGraphEntities(Array.isArray(entities) ? entities : []);
        }
      } catch (err) {
        console.error('Failed to fetch kernel entities in VisualGraph', err);
      }
    };
    fetchKernelEntitiesForGraph();
  }, []);

  // Handle URL query parameters for node selection
  useEffect(() => {
    if (nodeParam) {
      const matchedNode = nodes.find(n => n.id.toLowerCase() === nodeParam.toLowerCase());
      if (matchedNode) {
        setSelectedNode(matchedNode);
      }
    }
  }, [nodeParam, nodes]);

  const [edges, setEdges] = useState<GraphEdge[]>([
    { source: 'ceo', target: 'as_group', label: 'governs', strength: 10, evidence: 'Constitutional Charter Article 1', timestamp: '10 mins ago' },
    { source: 'cto', target: 'as_group', label: 'improves', strength: 9, evidence: 'SOP Manual section 4.2', timestamp: '20 mins ago' },
    { source: 'as_group', target: 'tasin', label: 'delegates', strength: 8, evidence: 'Corporate Alignment Directive 22B', timestamp: '1 hr ago' },
    { source: 'as_group', target: 'as_miner', label: 'delegates', strength: 8, evidence: 'Corporate Alignment Directive 14C', timestamp: '1 hr ago' },
    { source: 'as_group', target: 'constitution', label: 'requires', strength: 10, evidence: 'Founding Invariant Ledger', timestamp: '3 days ago' },
    { source: 'ceo', target: 'constitution', label: 'learns_from', strength: 10, evidence: 'Executive Model Fine-Tuning Spec', timestamp: '10 mins ago' },
    { source: 'cto', target: 'constitution', label: 'governs', strength: 10, evidence: 'Technical Standard Operating Guidelines', timestamp: '20 mins ago' },
    { source: 'tasin', target: 'ast_grader', label: 'creates', strength: 9, evidence: 'Syllabus Grader Contract', timestamp: '4 mins ago' },
    { source: 'as_miner', target: 'tunnel_mesh', label: 'owns', strength: 9, evidence: 'Mining Telemetry Spec v4.0', timestamp: '5 mins ago' },
    { source: 'as_miner', target: 'materials_res', label: 'depends_on', strength: 8, evidence: 'Sub-surface Drilling safety spec', timestamp: '15 mins ago' },
    { source: 'tunnel_mesh', target: 'materials_res', label: 'requires', strength: 7, evidence: 'Sensor anchoring criteria', timestamp: 'Real-Time Feed' },
    { source: 'as_group', target: 'capital_route', label: 'creates', strength: 9, evidence: 'Finance Ledgers', timestamp: '30 mins ago' },
    { source: 'capital_route', target: 'carbon_comp', label: 'governs', strength: 8, evidence: 'Green-Energy Mandates', timestamp: '30 mins ago' },
    { source: 'cto', target: 'drone_swarm', label: 'creates', strength: 5, evidence: 'Digital Twin Flight Simulator', timestamp: 'Projection' },
  ]);

  // Interaction States
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<GraphEdge | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [activeEdgeFilter, setActiveEdgeFilter] = useState<string>('ALL');
  const [timelineFilter, setTimelineFilter] = useState<number>(24); // Show events within N hours
  
  // Simulation Modes
  const [pathfinderSource, setPathfinderSource] = useState<string | null>(null);
  const [pathfinderTarget, setPathfinderTarget] = useState<string | null>(null);
  const [highlightedPath, setHighlightedPath] = useState<string[]>([]);
  
  const [influenceFailureNode, setInfluenceFailureNode] = useState<string | null>(null);
  const [failureCascadeWeights, setFailureCascadeWeights] = useState<Record<string, number>>({});
  const [isDiffusionActive, setIsDiffusionActive] = useState(false);
  const [diffusionPulses, setDiffusionPulses] = useState<Array<{ x: number; y: number; delay: number }>>([]);

  // Live Stream overlay states
  const [liveEvents, setLiveEvents] = useState<Array<{ id: string; time: string; msg: string; type: 'MUTATION' | 'PULSE' | 'ALERT' }>>([
    { id: 'evt-1', time: '12:44:02', msg: 'Sovereign-CEO updated routing weights for AS-MINER node.', type: 'MUTATION' },
    { id: 'evt-2', time: '12:43:55', msg: 'Sensor Mesh reported 1.2 Pascals strain delta. Node active.', type: 'PULSE' },
    { id: 'evt-3', time: '12:41:10', msg: 'TASIN Academy compiled ast_grader.wasm. Execution secure.', type: 'MUTATION' },
  ]);

  // Node Dragging Helper Ref
  const [draggingNode, setDraggingNode] = useState<string | null>(null);

  // Auto add live events to simulate a real-time system overlay
  useEffect(() => {
    const messages = [
      'AST Sandbox Grader logged success on student sub-221.',
      'Sovereign-CTO mapped research data into Volume 12 context.',
      'Sovereign-CEO performed cognitive arbitration with Sovereign-CTO.',
      'Sensor Mesh completed 4-Gate verification cycle.',
      'AS-MINER Geologists verified material composite resilience metrics.',
      'Drone Swarm target coordinates synced with local GPS coordinates.',
    ];
    const types: Array<'MUTATION' | 'PULSE' | 'ALERT'> = ['MUTATION', 'PULSE', 'ALERT'];

    const interval = setInterval(() => {
      const msg = messages[Math.floor(Math.random() * messages.length)];
      const type = types[Math.floor(Math.random() * types.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      
      const newEvt = { id: `evt-${Date.now()}`, time: timeStr, msg, type };
      setLiveEvents(prev => [newEvt, ...prev.slice(0, 10)]);

      // Occasionally trigger a pulse on related nodes
      if (type === 'PULSE') {
        const randNode = nodes[Math.floor(Math.random() * nodes.length)];
        setNodes(prev => prev.map(n => n.id === randNode.id ? { ...n, lastUpdated: 'Just now' } : n));
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [nodes]);

  // Filter nodes
  const visibleNodes = useMemo(() => {
    return nodes.filter(n => {
      const matchesSearch = n.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            n.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'ALL' || n.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [nodes, searchQuery, filterType]);

  // Filter edges
  const visibleEdges = useMemo(() => {
    return edges.filter(e => {
      const sourceExists = visibleNodes.some(n => n.id === e.source);
      const targetExists = visibleNodes.some(n => n.id === e.target);
      const matchesLabel = activeEdgeFilter === 'ALL' || e.label === activeEdgeFilter;
      return sourceExists && targetExists && matchesLabel;
    });
  }, [edges, visibleNodes, activeEdgeFilter]);

  // Pathfinder Algorithm (BFS-based shortest path)
  const findShortestPath = (startId: string, endId: string) => {
    if (!startId || !endId) return;
    if (startId === endId) {
      setHighlightedPath([startId]);
      return;
    }

    // Map adjacency
    const adj: Record<string, string[]> = {};
    nodes.forEach(n => { adj[n.id] = []; });
    edges.forEach(e => {
      adj[e.source].push(e.target);
      adj[e.target].push(e.source); // undirected traversal for pathfinding
    });

    const queue: string[][] = [[startId]];
    const visited = new Set<string>([startId]);

    while (queue.length > 0) {
      const path = queue.shift()!;
      const node = path[path.length - 1];

      if (node === endId) {
        setHighlightedPath(path);
        return;
      }

      const neighbors = adj[node] || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...path, neighbor]);
        }
      }
    }

    // No path found
    setHighlightedPath([]);
  };

  const triggerPathfinder = () => {
    if (pathfinderSource && pathfinderTarget) {
      findShortestPath(pathfinderSource, pathfinderTarget);
    }
  };

  const clearPathfinder = () => {
    setPathfinderSource(null);
    setPathfinderTarget(null);
    setHighlightedPath([]);
  };

  // Influence Maps and Failure Cascades
  const triggerInfluenceFailure = (nodeId: string) => {
    setInfluenceFailureNode(nodeId);
    
    // Simulate Failure cascade propagation based on edge strength and weights
    const cascades: Record<string, number> = { [nodeId]: 1.0 }; // 100% failure at source
    const queue = [nodeId];
    const visited = new Set<string>([nodeId]);

    while (queue.length > 0) {
      const current = queue.shift()!;
      const currentFailProb = cascades[current];

      // Find all adjacent edges outgoing or incoming
      edges.forEach(e => {
        if (e.source === current && !visited.has(e.target)) {
          // Failure spreads proportionally to edge strength (max strength 10)
          const weight = e.strength / 10;
          const spreadProb = currentFailProb * weight * 0.8; // 0.8 attenuation factor
          if (spreadProb > 0.15) {
            cascades[e.target] = Math.max(cascades[e.target] || 0, spreadProb);
            visited.add(e.target);
            queue.push(e.target);
          }
        } else if (e.target === current && !visited.has(e.source)) {
          // Symmetrical cascade spread (slightly weaker)
          const weight = e.strength / 10;
          const spreadProb = currentFailProb * weight * 0.5;
          if (spreadProb > 0.15) {
            cascades[e.source] = Math.max(cascades[e.source] || 0, spreadProb);
            visited.add(e.source);
            queue.push(e.source);
          }
        }
      });
    }

    setFailureCascadeWeights(cascades);
  };

  const clearInfluenceFailure = () => {
    setInfluenceFailureNode(null);
    setFailureCascadeWeights({});
  };

  // Knowledge Diffusion Animation
  const triggerDiffusionAnimation = () => {
    setIsDiffusionActive(true);
    // Generate a burst of ripples centered on knowledge nodes (e.g., constitution)
    const sourceNode = nodes.find(n => n.id === 'constitution') || nodes[0];
    const pulsesList = edges
      .filter(e => e.source === sourceNode.id || e.target === sourceNode.id)
      .map((e, idx) => {
        const targetNode = nodes.find(n => n.id === (e.source === sourceNode.id ? e.target : e.source))!;
        return {
          x: targetNode.x,
          y: targetNode.y,
          delay: idx * 0.15
        };
      });
    setDiffusionPulses(pulsesList);

    setTimeout(() => {
      setIsDiffusionActive(false);
      setDiffusionPulses([]);
    }, 4000);
  };

  // Node Dragging Interaction handlers
  const handleMouseDown = (e: React.MouseEvent, nodeId: string) => {
    setDraggingNode(nodeId);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingNode || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1000;
    const y = ((e.clientY - rect.top) / rect.height) * 600;

    setNodes(prev => prev.map(n => n.id === draggingNode ? { ...n, x: Math.max(20, Math.min(980, x)), y: Math.max(20, Math.min(580, y)) } : n));
  };

  const handleMouseUp = () => {
    setDraggingNode(null);
  };

  return (
    <div 
      id="civilization-graph-root" 
      className="flex flex-col xl:flex-row gap-5 h-full animate-fade-in"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Left side: Interactive SVG Topological Stage */}
      <div className="flex-1 flex flex-col border border-zinc-200 bg-white rounded-xl shadow-xs overflow-hidden h-[680px]">
        
        {/* Stage Header control strip */}
        <div className="bg-zinc-950 text-white border-b border-zinc-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-amber-400 animate-spin-slow" />
            <div>
              <h2 className="font-sans font-extrabold text-xs tracking-tight uppercase">
                Civilization Graph Explorer
              </h2>
              <p className="text-[9.5px] font-mono text-zinc-400">
                13 Nodes • 10 Edges • Ontological Force-Directed Matrix
              </p>
            </div>
          </div>

          {/* Interactive controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={triggerDiffusionAnimation}
              disabled={isDiffusionActive}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-750 text-amber-400 text-[10px] font-mono px-2.5 py-1 rounded flex items-center gap-1 shadow-2xs transition-all disabled:opacity-40"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Simulate Diffusion</span>
            </button>
            <button
              onClick={clearInfluenceFailure}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-750 text-zinc-300 text-[10px] font-mono px-2.5 py-1 rounded flex items-center gap-1 shadow-2xs transition-all"
            >
              <Activity className="w-3.5 h-3.5 text-zinc-400" />
              <span>Reset Cascades</span>
            </button>
          </div>
        </div>

        {/* Stage Filters strip */}
        <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="text"
              placeholder="Filter nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border border-zinc-200 rounded px-2.5 py-1 text-[11px] focus:outline-hidden focus:border-zinc-850 w-full max-w-[160px] font-medium"
            />
            
            {/* Filter by Node type */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-white border border-zinc-200 rounded px-2.5 py-1 text-[11px] focus:outline-hidden text-zinc-700 font-sans"
            >
              <option value="ALL">All Nodes</option>
              <option value="People">People</option>
              <option value="Orgs">Orgs</option>
              <option value="Knowledge">Knowledge</option>
              <option value="Technologies">Technologies</option>
              <option value="Research">Research</option>
              <option value="Projects">Projects</option>
              <option value="Infrastructure">Infrastructure</option>
            </select>
          </div>

          {/* Pathfinder selectors */}
          <div className="flex items-center gap-1.5 bg-zinc-200/50 p-1 rounded-lg">
            <span className="text-[9.5px] font-mono font-bold text-zinc-500 uppercase px-1">Path:</span>
            <select
              value={pathfinderSource || ''}
              onChange={(e) => setPathfinderSource(e.target.value || null)}
              className="bg-white border border-zinc-250 rounded px-1.5 py-0.5 text-[9.5px] focus:outline-hidden font-mono"
            >
              <option value="">Start...</option>
              {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
            </select>
            <span className="text-[10px] text-zinc-400 font-bold">→</span>
            <select
              value={pathfinderTarget || ''}
              onChange={(e) => setPathfinderTarget(e.target.value || null)}
              className="bg-white border border-zinc-250 rounded px-1.5 py-0.5 text-[9.5px] focus:outline-hidden font-mono"
            >
              <option value="">Target...</option>
              {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
            </select>
            {pathfinderSource && pathfinderTarget ? (
              <button
                onClick={triggerPathfinder}
                className="bg-zinc-900 hover:bg-zinc-850 text-white font-bold text-[9.5px] font-mono px-2 py-0.5 rounded transition-all"
              >
                Find
              </button>
            ) : null}
            {highlightedPath.length > 0 && (
              <button
                onClick={clearPathfinder}
                className="text-red-500 hover:text-red-600 p-0.5"
                title="Clear Path"
              >
                <XButton />
              </button>
            )}
          </div>
        </div>

        {/* Topological Canvas */}
        <div className="relative flex-1 bg-zinc-950 overflow-hidden select-none">
          <div 
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px), linear-gradient(to right, #444 1px, transparent 1px), linear-gradient(to bottom, #444 1px, transparent 1px)',
              backgroundSize: '24px 24px, 48px 48px, 48px 48px',
            }}
          />

          <svg 
            ref={svgRef}
            className="w-full h-full absolute inset-0 pointer-events-none" 
            viewBox="0 0 1000 600"
          >
            <defs>
              <marker id="arrow-active" markerWidth="6" markerHeight="6" refX="22" refY="3" orient="auto">
                <polygon points="0 0, 6 3, 0 6" fill="#f59e0b" />
              </marker>
              <marker id="arrow-inactive" markerWidth="6" markerHeight="6" refX="22" refY="3" orient="auto">
                <polygon points="0 0, 6 3, 0 6" fill="#333" />
              </marker>
              <marker id="arrow-cascade" markerWidth="6" markerHeight="6" refX="22" refY="3" orient="auto">
                <polygon points="0 0, 6 3, 0 6" fill="#ef4444" />
              </marker>
              <marker id="arrow-path" markerWidth="8" markerHeight="8" refX="22" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#10b981" />
              </marker>
            </defs>

            {/* 1. Render normal/inactive edges */}
            {visibleEdges.map((edge, idx) => {
              const fromNode = nodes.find(n => n.id === edge.source);
              const toNode = nodes.find(n => n.id === edge.target);
              if (!fromNode || !toNode) return null;

              const isHighlightedPathEdge = 
                highlightedPath.indexOf(edge.source) !== -1 && 
                highlightedPath.indexOf(edge.target) !== -1 &&
                Math.abs(highlightedPath.indexOf(edge.source) - highlightedPath.indexOf(edge.target)) === 1;

              const isCascadeEdge = failureCascadeWeights[edge.source] && failureCascadeWeights[edge.target];

              if (isHighlightedPathEdge) return null; // Render highlighted path on top
              if (isCascadeEdge) return null; // Render cascade edge on top

              return (
                <g key={`edge-inactive-${idx}`}>
                  <line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#1e1e24"
                    strokeWidth={1.5}
                    markerEnd="url(#arrow-inactive)"
                    opacity={0.4}
                  />
                  {/* Text labels on edges */}
                  <text
                    x={(fromNode.x + toNode.x) / 2}
                    y={(fromNode.y + toNode.y) / 2 - 4}
                    fill="#3f3f46"
                    fontSize="8px"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* 2. Render Cascade/Failure flow edges */}
            {visibleEdges.map((edge, idx) => {
              const fromNode = nodes.find(n => n.id === edge.source);
              const toNode = nodes.find(n => n.id === edge.target);
              if (!fromNode || !toNode) return null;

              const isCascadeEdge = failureCascadeWeights[edge.source] && failureCascadeWeights[edge.target];
              if (!isCascadeEdge) return null;

              return (
                <g key={`edge-cascade-${idx}`}>
                  <motion.line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#ef4444"
                    strokeWidth={2}
                    markerEnd="url(#arrow-cascade)"
                    initial={{ strokeDashoffset: 40, strokeDasharray: "8 4" }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  />
                  <text
                    x={(fromNode.x + toNode.x) / 2}
                    y={(fromNode.y + toNode.y) / 2 - 4}
                    fill="#ef4444"
                    fontSize="8px"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {edge.label} (FAIL!)
                  </text>
                </g>
              );
            })}

            {/* 3. Render Pathfinder highlighted path edges */}
            {visibleEdges.map((edge, idx) => {
              const fromNode = nodes.find(n => n.id === edge.source);
              const toNode = nodes.find(n => n.id === edge.target);
              if (!fromNode || !toNode) return null;

              const idxSrc = highlightedPath.indexOf(edge.source);
              const idxTgt = highlightedPath.indexOf(edge.target);
              const isPathEdge = idxSrc !== -1 && idxTgt !== -1 && Math.abs(idxSrc - idxTgt) === 1;

              if (!isPathEdge) return null;

              return (
                <g key={`edge-path-${idx}`}>
                  <motion.line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="#10b981"
                    strokeWidth={3}
                    markerEnd="url(#arrow-path)"
                    initial={{ strokeDashoffset: 50, strokeDasharray: "12 4" }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  />
                  <text
                    x={(fromNode.x + toNode.x) / 2}
                    y={(fromNode.y + toNode.y) / 2 - 6}
                    fill="#10b981"
                    fontSize="9px"
                    fontWeight="black"
                    fontFamily="monospace"
                    textAnchor="middle"
                    className="bg-black px-1"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Nodes Layer (interactive buttons) */}
          {visibleNodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isPathMember = highlightedPath.includes(node.id);
            const failureProbability = failureCascadeWeights[node.id];
            
            // Core theme metrics
            const colors = NODE_COLORS[node.type] || NODE_COLORS.Knowledge;
            const isGhost = node.status === 'GHOST';

            return (
              <div
                key={node.id}
                onMouseDown={(e) => handleMouseDown(e, node.id)}
                onClick={() => {
                  setSelectedNode(node);
                  setSelectedEdge(null);
                }}
                className={`absolute cursor-grab active:cursor-grabbing transition-all duration-300 z-10 select-none ${
                  isGhost ? 'opacity-40 border-dashed scale-95' : ''
                }`}
                style={{
                  left: `${(node.x / 1000) * 100}%`,
                  top: `${(node.y / 600) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="flex flex-col items-center relative group">
                  {/* Pulse for recently updated node */}
                  {node.lastUpdated.includes('Real-Time') || node.lastUpdated.includes('mins ago') ? (
                    <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 z-20">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500"></span>
                    </span>
                  ) : null}

                  {/* Failure Indicator Ring */}
                  {failureProbability !== undefined && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="absolute -inset-2.5 rounded-full border-2 border-red-500 z-0"
                    />
                  )}

                  {/* Node Circle Shape */}
                  <motion.div
                    animate={{
                      scale: isSelected ? 1.2 : isPathMember ? 1.15 : 1.0,
                      boxShadow: isSelected ? '0 0 16px rgba(245, 158, 11, 0.4)' : '0 0 0px transparent'
                    }}
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center shadow-lg transition-colors z-10 ${colors.bg} ${colors.border} ${colors.text}`}
                  >
                    {/* Node Type specific badge representation */}
                    <span className="font-mono text-[9px] font-extrabold uppercase">
                      {node.label.substring(0, 3)}
                    </span>
                  </motion.div>

                  {/* Node name badge */}
                  <span className={`mt-1.5 px-2 py-0.5 rounded text-[9.5px] font-mono tracking-tight transition-colors z-10 ${
                    isSelected 
                      ? 'bg-amber-400 text-zinc-950 font-black' 
                      : isPathMember 
                      ? 'bg-emerald-500 text-white font-bold'
                      : 'bg-zinc-900 text-zinc-300'
                  }`}>
                    {node.label}
                  </span>

                  {/* Failure Probability text */}
                  {failureProbability !== undefined && (
                    <span className="absolute -bottom-5 bg-red-600 text-white text-[8px] font-mono px-1 rounded z-20">
                      Risk: {Math.round(failureProbability * 100)}%
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Diffusion Pulse Elements */}
          {diffusionPulses.map((pulse, idx) => (
            <motion.div
              key={`pulse-${idx}`}
              initial={{ scale: 0.1, opacity: 1, left: '450px', top: '100px' }}
              animate={{ 
                scale: 1, 
                opacity: 0,
                left: `${(pulse.x / 1000) * 100}%`,
                top: `${(pulse.y / 600) * 100}%`,
              }}
              transition={{ duration: 1.8, delay: pulse.delay, ease: 'easeOut' }}
              className="absolute w-12 h-12 rounded-full bg-amber-400 border border-amber-300 z-30 pointer-events-none"
              style={{ transform: 'translate(-50%, -50%)' }}
            />
          ))}

          {/* Zoom/Pan Instructions Overlay */}
          <div className="absolute top-3 left-3 bg-zinc-900/80 border border-zinc-800 p-2.5 rounded-lg text-[9px] text-zinc-400 font-mono space-y-1 z-20 pointer-events-none">
            <div className="flex items-center gap-1">
              <span className="text-amber-400">● Drag Node</span>
              <span>to manual organize layout</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-emerald-400">● Select Pathfinder</span>
              <span>above to trace bonds</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-red-400">● Cascade fail simulator</span>
              <span>on side details panel</span>
            </div>
          </div>
        </div>

        {/* Real-Time Live Ontological Event Stream overlay */}
        <div className="bg-zinc-950 border-t border-zinc-900 p-3 shrink-0">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono mb-2 border-b border-zinc-900 pb-1.5 uppercase font-bold">
            <span className="flex items-center gap-1">
              <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              Live Ontology Mutation Stream
            </span>
            <span className="text-[8px] text-zinc-600 bg-zinc-900 px-1.5 py-0.2 rounded">
              Continuous Ledger
            </span>
          </div>
          <div className="space-y-1 max-h-[85px] overflow-y-auto pr-1">
            {liveEvents.map((evt) => (
              <div key={evt.id} className="flex items-center justify-between text-[9.5px] font-mono leading-relaxed">
                <div className="flex items-center gap-2 text-zinc-400">
                  <span className="text-[8.5px] text-zinc-600">[{evt.time}]</span>
                  <span className={`text-[8px] font-bold px-1 rounded ${
                    evt.type === 'MUTATION' ? 'bg-amber-950 text-amber-400' : evt.type === 'ALERT' ? 'bg-red-950 text-red-400' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {evt.type}
                  </span>
                  <span className="truncate max-w-[340px] md:max-w-md font-medium text-zinc-350">{evt.msg}</span>
                </div>
                <span className="text-[8px] text-zinc-600 font-bold uppercase shrink-0">■ Grounded</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right side: Detailed Profiles Panel */}
      <div className="w-full xl:w-80 flex flex-col gap-5 shrink-0">
        
        {/* Selected Node Profile detail card */}
        <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-xs flex-1 flex flex-col">
          <div className="border-b border-zinc-100 pb-3 mb-3 shrink-0">
            <h3 className="text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-widest">
              Selected Profile details
            </h3>
            <p className="text-[10.5px] text-zinc-500 font-medium">
              Click any node on the graph to view active properties.
            </p>
          </div>

          {selectedNode ? (
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {/* Header profile block */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[8.5px] font-mono px-1.5 py-0.2 rounded border font-bold ${
                      NODE_COLORS[selectedNode.type]?.text
                    } ${NODE_COLORS[selectedNode.type]?.bg} ${NODE_COLORS[selectedNode.type]?.border}`}>
                      {selectedNode.type.toUpperCase()}
                    </span>
                    <LifecycleBadge state="active" size="sm" />
                  </div>
                  <h4 className="font-sans font-black text-sm text-zinc-900 mt-1.5 leading-tight">
                    {selectedNode.label}
                  </h4>
                  <p className="text-[9.5px] font-mono text-zinc-400 mt-0.5">
                    ID: #{selectedNode.id}
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-[10px] font-mono text-zinc-400">Confidence</div>
                  <div className="text-base font-mono font-black text-emerald-500">
                    {selectedNode.confidence}%
                  </div>
                </div>
              </div>

              {/* Description block */}
              <div className="bg-zinc-50 rounded-lg p-3 border border-zinc-150 text-xs">
                <span className="block text-[8.5px] font-mono font-bold uppercase text-zinc-400 mb-1">Functional Description</span>
                <p className="text-zinc-650 leading-relaxed font-sans font-medium">
                  {selectedNode.description}
                </p>
              </div>

              {/* Node statistics */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="border border-zinc-150 rounded-lg p-2 bg-white">
                  <span className="block text-[8px] font-mono font-bold uppercase text-zinc-400">Custodian</span>
                  <span className="font-sans font-bold text-zinc-800 text-[10.5px] leading-snug truncate block mt-0.5">
                    {selectedNode.owner}
                  </span>
                </div>
                <div className="border border-zinc-150 rounded-lg p-2 bg-white">
                  <span className="block text-[8px] font-mono font-bold uppercase text-zinc-400">Last Synced</span>
                  <span className="font-sans font-bold text-zinc-700 text-[10.5px] leading-snug truncate block mt-0.5">
                    {selectedNode.lastUpdated}
                  </span>
                </div>
              </div>

              {/* Constitutional Evidence References */}
              <div>
                <span className="block text-[8.5px] font-mono font-bold uppercase text-zinc-400 mb-1.5">Grounded Evidence Links</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.evidenceRefs.map((ref, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelectVolume(ref.toLowerCase().replace('v', 'vol-'))}
                      className="bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-700 text-[9.5px] font-mono px-2 py-0.5 rounded transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3 text-zinc-400" />
                      <span>{ref}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cross-Module Navigation Connections */}
              <div className="border-t border-zinc-150 pt-3.5 mt-3.5">
                <span className="block text-[8.5px] font-mono font-bold uppercase text-zinc-400 mb-2">
                  Cross-Module Navigation (Click to Route)
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link
                    to={`/swarm?agent=${selectedNode.id}`}
                    className="p-2 rounded-lg border border-zinc-200 hover:border-amber-400 hover:bg-amber-50/50 text-zinc-700 font-mono font-bold text-center"
                  >
                    🧠 Swarm Control
                  </Link>
                  <Link
                    to={`/memory?agent=${selectedNode.id}`}
                    className="p-2 rounded-lg border border-zinc-200 hover:border-amber-400 hover:bg-amber-50/50 text-zinc-700 font-mono font-bold text-center"
                  >
                    📁 Memory Log
                  </Link>
                </div>
              </div>

              {/* failure influence testing suite */}
              <div className="border-t border-zinc-150 pt-4 space-y-2.5 shrink-0">
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
                  <span className="text-[9.5px] font-mono font-extrabold uppercase text-zinc-800">
                    Skeptic Risk Simulation
                  </span>
                </div>
                
                <p className="text-[10px] text-zinc-500 leading-normal font-medium">
                  Trace cascade propagation and failure weights across this network segment:
                </p>

                {influenceFailureNode === selectedNode.id ? (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-red-700 font-bold">
                      <span>CASCADE PROPAGATING...</span>
                      <span className="animate-pulse">● CRITICAL</span>
                    </div>
                    <div className="font-mono text-[9px] text-red-650 leading-relaxed">
                      Sovereign audit reports show that if **{selectedNode.label}** goes offline, it triggers immediate risk to surrounding links based on edge strengths.
                    </div>
                    <button
                      onClick={clearInfluenceFailure}
                      className="w-full bg-red-650 hover:bg-red-700 text-white font-sans font-bold text-[10.5px] py-1.5 rounded transition-all shadow-3xs"
                    >
                      Clear Cascade Forecast
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => triggerInfluenceFailure(selectedNode.id)}
                    className="w-full bg-zinc-950 hover:bg-zinc-850 text-white font-sans font-extrabold text-[10.5px] py-2 rounded flex items-center justify-center gap-1.5 shadow-2xs transition-all"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Run Failure Cascade Cascade</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-zinc-400 space-y-2">
              <Network className="w-10 h-10 opacity-30 animate-pulse" />
              <p className="text-xs font-bold">No Node Selection</p>
              <p className="text-[10px] leading-normal max-w-[180px]">
                Click any topological vertex on the left stage to inspect metadata.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function XButton() {
  return (
    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
