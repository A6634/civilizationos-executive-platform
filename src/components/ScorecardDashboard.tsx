import React, { useState, useMemo, useRef, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import {
  Activity,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
  Sliders,
  Database,
  Cpu,
  Zap,
  Coins,
  Globe,
  FileCheck2,
  CheckCircle2,
  Target,
  Compass,
  Search,
  Lock,
  ArrowUpRight,
  ChevronRight,
  Info,
  RefreshCw,
  Fingerprint,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { dimensions as baseDimensions, OutcomeDimension } from '../data/outcomeDimensions';
import { metrics as baseMetrics, SystemMetric } from '../data/systemMetrics';
import { verticals as initialVerticals, DomainVertical } from '../data/domainAdapters';
import { AuditLog } from '../types';

interface ScorecardDashboardProps {
  onAddAuditLog?: (log: AuditLog) => void;
}

// Mock Evidence Certificates Repository
interface EvidenceCertificate {
  id: string;
  title: string;
  validator: string;
  hash: string;
  blockHeight: number;
  timestamp: string;
  trustScore: string;
  summary: string;
  standards: string[];
}

const mockCertificates: Record<string, EvidenceCertificate> = {
  'V1': {
    id: 'V1',
    title: 'Constitutional Core Integrity Certification',
    validator: 'Invariant-Auditor',
    hash: '0x8f9a2e...11c4b8e',
    blockHeight: 145028,
    timestamp: '2026-07-20 08:12:05 UTC',
    trustScore: '100.0% Perfect Alignment',
    summary: 'Asserts that the active universal kernel runtime memory matches the 17 Constitutional Invariants exactly, without drift.',
    standards: ['DIR-401', 'ISO-27001-Sovereign', 'NIST-800-DualGuard']
  },
  'V2': {
    id: 'V2',
    title: 'Distributed Schema Synchronization Report',
    validator: 'Sovereign-CTO',
    hash: '0x3c2b1e...889f0da',
    blockHeight: 145012,
    timestamp: '2026-07-20 07:45:22 UTC',
    trustScore: '96.4% Compliance',
    summary: 'Verifies the integrity of custom domain schema extensions against volume 2 of the Civilization manuals.',
    standards: ['CIV-VOL-2', 'SchemaLock-v4']
  },
  'V3': {
    id: 'V3',
    title: 'Airgap Isolation Boundaries Verifier',
    validator: 'Invariant-Auditor',
    hash: '0x7e8d9c...554a32b',
    blockHeight: 144990,
    timestamp: '2026-07-20 06:15:01 UTC',
    trustScore: '100.0% Isolated',
    summary: 'Hardware-level diagnostic audit proving that zero network packets bypassed sub-surface safety airgaps.',
    standards: ['AIRGAP-STD-07', 'MIL-SPEC-810G']
  },
  'V4': {
    id: 'V4',
    title: 'Double-Entry Micro-billing Ledger Seal',
    validator: 'Sovereign-CFO',
    hash: '0xa1b2c3...ef01234',
    blockHeight: 144982,
    timestamp: '2026-07-19 23:30:15 UTC',
    trustScore: '99.98% Reconciled',
    summary: 'Mathematical settlement of the sovereign token ledger ensuring no unallocated mining credits are outstanding.',
    standards: ['FIN-SOV-LEDGER', 'GAAP-Acyclic']
  },
  'V5': {
    id: 'V5',
    title: 'Founder Signature & Multi-Sig Audit',
    validator: 'Sovereign-CEO',
    hash: '0xab88d9...33efc21',
    blockHeight: 144970,
    timestamp: '2026-07-19 21:10:45 UTC',
    trustScore: '100.0% Verified',
    summary: 'Confirms that all recent top-level directives hold the cryptographic stamp of Founder Ali Subhan.',
    standards: ['FOUNDER-ROOT-KEY', 'SIG-PROT-4']
  },
  'V6': {
    id: 'V6',
    title: 'Reasoning Path Soundness Certificate',
    validator: 'Sovereign-CTO',
    hash: '0xd7e6f5...bc98aa1',
    blockHeight: 144961,
    timestamp: '2026-07-19 18:40:00 UTC',
    trustScore: '98.5% Soundness',
    summary: 'Verifies that active planning agents successfully processed alternatives and constraints prior to scheduling.',
    standards: ['REASON-PATH-v2', 'COGNITIVE-GATE-4']
  },
  'V7': {
    id: 'V7',
    title: 'Human-in-the-Loop Override Verification',
    validator: 'Sovereign-CEO',
    hash: '0x554433...9900aab',
    blockHeight: 144950,
    timestamp: '2026-07-19 15:30:12 UTC',
    trustScore: '100.0% Sovereignty',
    summary: 'Ensures that every high-priority irreversible physical transceiver change holds manual executive signoff.',
    standards: ['HUMAN-IN-LOOP-GATE', 'CIV-VOL-11']
  },
  'V8': {
    id: 'V8',
    title: 'Ontological compliance log - Volume 8',
    validator: 'Sovereign-CTO',
    hash: '0xff1122...334455a',
    blockHeight: 144941,
    timestamp: '2026-07-19 12:15:33 UTC',
    trustScore: '92.1% Coverage',
    summary: 'Logs tracking temporal metadata synchronization status on deep geomechanical stress grids.',
    standards: ['CIV-VOL-8', 'ONTOLOGY-ALIGN']
  },
  'V10': {
    id: 'V10',
    title: 'Consensus Quorum Seal',
    validator: 'Invariant-Auditor',
    hash: '0x992288...ccdd223',
    blockHeight: 144910,
    timestamp: '2026-07-19 09:10:00 UTC',
    trustScore: '100.0% Council Quorum',
    summary: 'Secures consensus verification signatures from active Sovereign Council executive members for all ratified laws.',
    standards: ['CONSENSUS-QUORUM', 'COUNCIL-v1']
  },
  'V11': {
    id: 'V11',
    title: 'Acyclic Layer Flow Compliance Certification',
    validator: 'Sovereign-CEO',
    hash: '0x123456...bcde001',
    blockHeight: 144895,
    timestamp: '2026-07-19 04:30:00 UTC',
    trustScore: '100.0% Acyclic',
    summary: 'Verifies that zero dependency loops exist across the horizontal L0–L7 layers of the system.',
    standards: ['DAG-ALIGN-3', 'LAYER-ISOLATION']
  },
  'V12': {
    id: 'V12',
    title: 'Transceiver Local Link Efficiency Seal',
    validator: 'Sovereign-COO',
    hash: '0x445566...778899b',
    blockHeight: 144870,
    timestamp: '2026-07-18 22:50:11 UTC',
    trustScore: '99.4% Latency Bound',
    summary: 'Continuous transceiver latency monitoring confirming sub-50ms round-trips for automated excavator telemetry.',
    standards: ['LATENCY-PROT-1', 'GEOPHYS-MESH']
  }
};

export default function ScorecardDashboard({ onAddAuditLog }: ScorecardDashboardProps) {
  // State
  const [verticals, setVerticals] = useState<DomainVertical[]>(() => {
    const saved = localStorage.getItem('braqmind_verticals');
    return saved ? JSON.parse(saved) : initialVerticals;
  });

  const [selectedDimId, setSelectedDimId] = useState<string>('dim_strategic_align');
  const [selectedCert, setSelectedCert] = useState<EvidenceCertificate | null>(null);
  const [searchCertQuery, setSearchCertQuery] = useState('');
  const [kernelObjectives, setKernelObjectives] = useState<any[]>([]);

  useEffect(() => {
    const fetchKernelObjectives = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const objs = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Objective'
          );
          setKernelObjectives(objs);
        }
      } catch (err) {
        console.error('Failed to fetch kernel objectives', err);
      }
    };
    fetchKernelObjectives();
  }, []);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('braqmind_verticals', JSON.stringify(verticals));
  }, [verticals]);

  // Active verticals list
  const activeVerticals = useMemo(() => {
    return verticals.filter(v => v.active);
  }, [verticals]);

  // Dynamically calculate dimension scores after applying active overlays
  const currentDimensions = useMemo<OutcomeDimension[]>(() => {
    return baseDimensions.map(base => {
      let finalScore = base.score;
      activeVerticals.forEach(vert => {
        const overlay = vert.scoresOverlay[base.id];
        if (overlay !== undefined) {
          finalScore += overlay;
        }
      });
      // Cap score between 0 and 100
      finalScore = Math.max(0, Math.min(100, finalScore));

      // Re-calculate trend based on adjusted score vs original base score
      let calculatedTrend = base.trend;
      if (finalScore > base.score) {
        calculatedTrend = 'UP';
      } else if (finalScore < base.score) {
        calculatedTrend = 'DOWN';
      }

      return {
        ...base,
        score: finalScore,
        trend: calculatedTrend
      };
    });
  }, [activeVerticals]);

  // Selected dimension details
  const activeDimension = useMemo(() => {
    return currentDimensions.find(d => d.id === selectedDimId) || currentDimensions[0];
  }, [currentDimensions, selectedDimId]);

  // Dynamic system metrics mapping - adjust slightly based on domain vertical toggles to feel extremely alive!
  const currentMetrics = useMemo<SystemMetric[]>(() => {
    return baseMetrics.map(base => {
      let value = base.current;
      let trend = base.trend;

      if (typeof value === 'number') {
        const baseNum = base.current as number;
        // Mining influences Execution Cost and Response Latency
        if (base.id === 'met_exec_cost') {
          const miningActive = activeVerticals.some(v => v.id === 'vert_mining');
          const energyActive = activeVerticals.some(v => v.id === 'vert_energy');
          let factor = 1.0;
          if (miningActive) factor += 0.25; // mining increases cost
          if (energyActive) factor -= 0.15; // energy lowers cost
          value = Number((baseNum * factor).toFixed(2));
          trend = value < baseNum ? 'DOWN' : value > baseNum ? 'UP' : 'STABLE';
        }
        else if (base.id === 'met_resp_latency') {
          const miningActive = activeVerticals.some(v => v.id === 'vert_mining');
          const geomechActive = activeVerticals.some(v => v.id === 'vert_geomech');
          let latency = baseNum;
          if (miningActive) latency += 12; // mining adds latency due to high transceiver volume
          if (geomechActive) latency -= 6; // geotech speeds up hazard detection processing
          value = latency;
          trend = value < baseNum ? 'DOWN' : value > baseNum ? 'UP' : 'STABLE';
        }
        else if (base.id === 'met_autonomous_ratio') {
          const miningActive = activeVerticals.some(v => v.id === 'vert_mining');
          const geomechActive = activeVerticals.some(v => v.id === 'vert_geomech');
          let ratio = baseNum;
          if (miningActive) ratio += 4.5;
          if (geomechActive) ratio -= 2.0; // geotech requires safety approvals, lowering autonomy
          value = Number(Math.min(100, Math.max(0, ratio)).toFixed(1));
          trend = value > baseNum ? 'UP' : value < baseNum ? 'DOWN' : 'STABLE';
        }
        else if (base.id === 'met_schema_div') {
          const wealthActive = activeVerticals.some(v => v.id === 'vert_wealth');
          let div = baseNum;
          if (wealthActive) div -= 1.2; // wealth standardizes metadata ledger, lowering divergence
          value = Number(Math.max(0, div).toFixed(1));
          trend = value < baseNum ? 'DOWN' : value > baseNum ? 'UP' : 'STABLE';
        }
        else if (base.id === 'met_resource_eff') {
          const energyActive = activeVerticals.some(v => v.id === 'vert_energy');
          const miningActive = activeVerticals.some(v => v.id === 'vert_mining');
          let eff = baseNum;
          if (energyActive) eff += 6.5;
          if (miningActive) eff -= 4.0;
          value = Number(Math.min(100, Math.max(0, eff)).toFixed(1));
          trend = value > baseNum ? 'UP' : value < baseNum ? 'DOWN' : 'STABLE';
        }
      }

      return {
        ...base,
        current: value,
        trend
      };
    });
  }, [activeVerticals]);

  // Aggregate Sovereign Health Score: simple average of all active outcome dimensions
  const aggregateScore = useMemo(() => {
    const total = currentDimensions.reduce((sum, d) => sum + d.score, 0);
    return Math.round(total / currentDimensions.length);
  }, [currentDimensions]);

  // Aggregate trend indicator
  const aggregateTrend = useMemo<'UP' | 'DOWN' | 'STABLE'>(() => {
    const upCount = currentDimensions.filter(d => d.trend === 'UP').length;
    const downCount = currentDimensions.filter(d => d.trend === 'DOWN').length;
    if (upCount > downCount) return 'UP';
    if (downCount > upCount) return 'DOWN';
    return 'STABLE';
  }, [currentDimensions]);

  // Toggle vertical extension
  const toggleVertical = (id: string) => {
    setVerticals(prev => prev.map(v => {
      if (v.id !== id) return v;
      const newState = !v.active;

      if (onAddAuditLog) {
        onAddAuditLog({
          id: `AUDIT-${Date.now()}`,
          action: newState ? 'DOMAIN_ADAPTER_ACTIVATED' : 'DOMAIN_ADAPTER_DEACTIVATED',
          user: 'Sovereign-COO',
          timestamp: new Date().toLocaleTimeString(),
          details: `Domain Vertical Extension "${v.name}" was ${newState ? 'coupled' : 'uncoupled'} on active reality layers.`
        });
      }

      return { ...v, active: newState };
    }));
  };

  // Dimensions details link to index or click handler
  const handleDimensionClick = (id: string) => {
    setSelectedDimId(id);
    const element = document.getElementById(`dim-detail-anchor`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Radar Chart Calculations
  const radarWidth = 340;
  const radarHeight = 340;
  const centerX = radarWidth / 2;
  const centerY = radarHeight / 2;
  const maxRadius = 110;

  const radarPoints = useMemo(() => {
    return currentDimensions.map((dim, index) => {
      const angle = (index * 2 * Math.PI) / 12 - Math.PI / 2;
      
      // Calculate coordinates for grid axes
      const outerX = centerX + maxRadius * Math.cos(angle);
      const outerY = centerY + maxRadius * Math.sin(angle);

      // Active coordinate (applied score)
      const scoreRadius = (dim.score / 100) * maxRadius;
      const x = centerX + scoreRadius * Math.cos(angle);
      const y = centerY + scoreRadius * Math.sin(angle);

      // Base coordinate (without overlays)
      const baseDim = baseDimensions.find(b => b.id === dim.id) || dim;
      const baseRadius = (baseDim.score / 100) * maxRadius;
      const baseX = centerX + baseRadius * Math.cos(angle);
      const baseY = centerY + baseRadius * Math.sin(angle);

      // Short label alignment offsets
      const labelDistance = maxRadius + 22;
      const labelX = centerX + labelDistance * Math.cos(angle);
      const labelY = centerY + labelDistance * Math.sin(angle);

      return {
        dim,
        angle,
        outerX,
        outerY,
        x,
        y,
        baseX,
        baseY,
        labelX,
        labelY
      };
    });
  }, [currentDimensions, centerX, centerY, maxRadius]);

  // Construct polygon point strings
  const activePolygonPoints = useMemo(() => {
    return radarPoints.map(p => `${p.x},${p.y}`).join(' ');
  }, [radarPoints]);

  const basePolygonPoints = useMemo(() => {
    return radarPoints.map(p => `${p.baseX},${p.baseY}`).join(' ');
  }, [radarPoints]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-1.5 md:p-4">
      
      {/* HEADER SECTION */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 md:p-6 shadow-2xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="p-1.5 bg-zinc-950 rounded-lg text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[8px] font-mono text-zinc-400 uppercase font-bold tracking-widest block">
                CivilizationOS Scoreboard & Metrics
              </span>
              <h1 className="text-xl font-sans font-black uppercase text-zinc-900 tracking-tight">
                12D Outcomes & Scorecard
              </h1>
            </div>
          </div>
          <p className="text-xs text-zinc-500 font-sans max-w-2xl leading-relaxed">
            Surface the 12 Universal Outcome Dimensions and 12 System Metrics as a live, self-certified reality monitor. Coupling domain vertical adapters dynamically shifts sovereign performance margins.
          </p>
        </div>

        {/* STATUS BRIEF */}
        <div className="flex flex-wrap items-center gap-3 bg-zinc-50 border border-zinc-150 p-3 rounded-xl w-full md:w-auto shadow-inner">
          <div className="flex items-center gap-2.5 pr-3 border-r border-zinc-200">
            <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">
              Aggregate Score
            </span>
            <span className="text-xl font-sans font-black text-zinc-900">
              {aggregateScore}%
            </span>
            <span className={`text-xs font-bold flex items-center gap-0.5 ${
              aggregateTrend === 'UP' ? 'text-emerald-600' : aggregateTrend === 'DOWN' ? 'text-red-600' : 'text-zinc-500'
            }`}>
              {aggregateTrend === 'UP' ? <TrendingUp className="w-3.5 h-3.5" /> : aggregateTrend === 'DOWN' ? <TrendingDown className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
            </span>
          </div>
          <div className="text-[10px] font-mono text-zinc-400">
            Telemetry standard: <strong className="text-zinc-700">OS-DEC-V0.7</strong>
          </div>
        </div>
      </div>

      {/* CORE DIVISION: SCORECARD RADIAL + DOMAIN COUPLERS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT: 12-DIMENSIONAL RADIAL CORE */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-4 md:p-6 shadow-2xs space-y-6 flex flex-col items-center">
          
          <div className="w-full flex items-center justify-between border-b border-zinc-100 pb-3">
            <div>
              <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
                12D Sovereign Performance Polygon
              </h2>
              <span className="text-[10px] font-mono text-zinc-400 block">
                Interact with any axis node to audit structural metrics.
              </span>
            </div>
            
            <div className="flex items-center gap-4 text-[9px] font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-zinc-200 border border-zinc-300"></span>
                <span className="text-zinc-500">Baseline Score</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500"></span>
                <span className="text-zinc-700 font-bold">Active Overlaid</span>
              </div>
            </div>
          </div>

          {/* THE SVG RADAR CHART */}
          <div className="relative flex items-center justify-center p-2 select-none">
            <svg width={radarWidth} height={radarHeight} className="overflow-visible">
              
              {/* Radial Grid Circles */}
              {[25, 50, 75, 100].map((grid, idx) => {
                const r = (grid / 100) * maxRadius;
                return (
                  <circle
                    key={idx}
                    cx={centerX}
                    cy={centerY}
                    r={r}
                    fill="none"
                    stroke="#e4e4e7"
                    strokeWidth="0.8"
                    strokeDasharray={grid === 100 ? "0" : "3 3"}
                  />
                );
              })}

              {/* Grid Axis Lines */}
              {radarPoints.map((p, index) => (
                <line
                  key={index}
                  x1={centerX}
                  y1={centerY}
                  x2={p.outerX}
                  y2={p.outerY}
                  stroke="#e4e4e7"
                  strokeWidth="0.8"
                />
              ))}

              {/* Baseline Polygon (Dashed representation) */}
              <polygon
                points={basePolygonPoints}
                fill="none"
                stroke="#a1a1aa"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.6"
              />

              {/* Glowing Active Target Performance Polygon */}
              <polygon
                points={activePolygonPoints}
                fill="url(#radarGradient)"
                stroke="#10b981"
                strokeWidth="2.5"
                className="transition-all duration-700 ease-out"
              />

              {/* SVG Gradients definitions */}
              <defs>
                <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.32" />
                </radialGradient>
              </defs>

              {/* Nodes (Active handles) */}
              {radarPoints.map((p, index) => {
                const isSelected = p.dim.id === selectedDimId;
                return (
                  <g key={index} className="cursor-pointer group" onClick={() => handleDimensionClick(p.dim.id)}>
                    {/* Hover hotspot */}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="10"
                      fill="transparent"
                    />
                    
                    {/* Visual glowing circle */}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isSelected ? "6" : "3.5"}
                      fill={isSelected ? "#10b981" : "#ffffff"}
                      stroke="#10b981"
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      className="transition-all duration-300 group-hover:scale-130 shadow-xs"
                    />

                    {/* Short Score callouts */}
                    <text
                      x={p.x}
                      y={p.y - 8}
                      textAnchor="middle"
                      className="text-[9px] font-mono font-black text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity bg-white px-1"
                    >
                      {p.dim.score}%
                    </text>
                  </g>
                );
              })}

              {/* Circular Label Placements */}
              {radarPoints.map((p, index) => {
                const isSelected = p.dim.id === selectedDimId;
                
                // Determine text anchor based on angle to avoid truncation/overlap
                let textAnchor: "start" | "middle" | "end" = "middle";
                if (Math.cos(p.angle) > 0.1) textAnchor = "start";
                else if (Math.cos(p.angle) < -0.1) textAnchor = "end";

                // Adjust label position for neat spacing
                const offsetLabelX = p.labelX + (Math.cos(p.angle) * 2);
                const offsetLabelY = p.labelY + (Math.sin(p.angle) * 4);

                return (
                  <text
                    key={index}
                    x={offsetLabelX}
                    y={offsetLabelY}
                    textAnchor={textAnchor}
                    onClick={() => handleDimensionClick(p.dim.id)}
                    className={`text-[9.5px] font-sans font-extrabold uppercase cursor-pointer hover:fill-zinc-950 transition-colors ${
                      isSelected ? 'fill-zinc-950 font-black scale-102 underline decoration-emerald-400 decoration-2' : 'fill-zinc-400'
                    }`}
                  >
                    {p.dim.name.split(' ').map((word, wIdx) => {
                      if (p.dim.name.split(' ').length > 1 && textAnchor !== "middle") {
                        return (
                          <tspan
                            key={wIdx}
                            x={offsetLabelX}
                            dy={wIdx > 0 ? "9" : "0"}
                          >
                            {word}
                          </tspan>
                        );
                      }
                      return word + " ";
                    })}
                  </text>
                );
              })}

            </svg>

            {/* OVERLAY AGGREGATE CORE CENTER PIECE */}
            <div className="absolute flex flex-col items-center justify-center bg-white border border-zinc-150 rounded-full w-24 h-24 shadow-md pointer-events-none">
              <span className="text-[8px] font-mono text-zinc-400 uppercase font-black tracking-widest block">
                OVERALL
              </span>
              <span className="text-3xl font-sans font-black text-zinc-900 tracking-tighter">
                {aggregateScore}%
              </span>
              <span className="text-[8px] font-mono text-zinc-500 uppercase font-bold">
                OS Health
              </span>
            </div>
          </div>

        </div>

        {/* RIGHT: DOMAIN ADAPTER CONSTRAINTS & COUPLING CONTROL */}
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-5">
          <div>
            <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
              Domain Vertical Adapters (L5)
            </h2>
            <p className="text-[11px] text-zinc-500 font-sans leading-relaxed mt-1">
              Deactivate or couple domain-specific verticals. Activating an adapter modifies the underlying universal outcome dimension score matrices in real-time.
            </p>
          </div>

          <div className="space-y-3">
            {verticals.map(vert => (
              <div
                key={vert.id}
                className={`p-3.5 border rounded-xl transition-all ${
                  vert.active
                    ? 'border-emerald-500 bg-emerald-50/10 shadow-xs'
                    : 'border-zinc-200 bg-zinc-50/50 hover:border-zinc-300'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg border ${
                      vert.active ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-zinc-100 border-zinc-200 text-zinc-500'
                    }`}>
                      {vert.id === 'vert_mining' && <Database className="w-3.5 h-3.5" />}
                      {vert.id === 'vert_geomech' && <Zap className="w-3.5 h-3.5" />}
                      {vert.id === 'vert_energy' && <Cpu className="w-3.5 h-3.5" />}
                      {vert.id === 'vert_wealth' && <Coins className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-xs text-zinc-900 leading-tight">
                        {vert.name}
                      </h3>
                      <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest font-black">
                        {vert.active ? 'COUPLED & VERIFIED' : 'UNCOUPLED STATE'}
                      </span>
                    </div>
                  </div>

                  {/* Toggle Slider */}
                  <button
                    onClick={() => toggleVertical(vert.id)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors relative cursor-pointer ${
                      vert.active ? 'bg-emerald-500' : 'bg-zinc-300'
                    }`}
                  >
                    <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-xs transform transition-transform ${
                      vert.active ? 'translate-x-4.5' : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>

                <p className="text-[10.5px] text-zinc-500 font-sans leading-relaxed mb-3">
                  {vert.description}
                </p>

                {/* Vertical Specific Metrics (Visible when coupled) */}
                {vert.active && (
                  <div className="border-t border-zinc-150 pt-2.5 space-y-2">
                    <span className="text-[8.5px] font-mono font-black text-zinc-400 uppercase tracking-wider block">
                      Vertical Telemetry Loops
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {vert.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="p-2 bg-white border border-zinc-150 rounded-lg">
                          <span className="text-[8.5px] font-sans text-zinc-400 block truncate">{m.name}</span>
                          <div className="flex items-center justify-between gap-1 mt-0.5">
                            <span className="text-xs font-mono font-bold text-zinc-800">{m.value}</span>
                            <span className={`text-[8px] font-mono font-bold ${
                              m.trend === 'UP' ? 'text-emerald-500' : m.trend === 'DOWN' ? 'text-red-500' : 'text-zinc-400'
                            }`}>
                              {m.trend === 'UP' ? '▲' : m.trend === 'DOWN' ? '▼' : '■'}
                            </span>
                          </div>
                          <span className="text-[7.5px] font-mono text-zinc-400 block mt-0.5 truncate">{m.detail}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Score Matrix Overlay Impact Visualizer */}
                    <div className="mt-2 text-[8px] font-mono text-zinc-400 bg-zinc-50/50 p-2 rounded-lg flex flex-wrap gap-x-2.5 gap-y-1 items-center">
                      <span className="font-bold text-zinc-500 uppercase">12D Shifts:</span>
                      {Object.entries(vert.scoresOverlay).map(([dimId, val]) => {
                        const dimObj = baseDimensions.find(d => d.id === dimId);
                        return (
                          <span key={dimId} className={`font-bold ${val > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                            {dimObj?.name.split(' ')[0]}: {val > 0 ? `+${val}` : val}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* OUTCOME DIMENSIONS DETAILED BREAKDOWN & SPARKLINE HISTORY */}
      <div id="dim-detail-anchor" className="bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4">
        <div className="border-b border-zinc-150 pb-3">
          <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
            12 Universal Outcome Dimensions Detailed Breakdown
          </h2>
          <p className="text-[11px] text-zinc-500 font-sans">
            Select any dimension above or in the radial chart to drill down into structural factors, active metrics shifts, and evidence credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT: 12 DIMENSION MINI SELECTORS GRID */}
          <div className="lg:col-span-5 space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {currentDimensions.map(dim => {
              const isSelected = dim.id === selectedDimId;
              const originalDim = baseDimensions.find(b => b.id === dim.id) || dim;
              const hasChanged = dim.score !== originalDim.score;

              return (
                <button
                  key={dim.id}
                  onClick={() => setSelectedDimId(dim.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'border-zinc-950 bg-zinc-50/80 shadow-inner'
                      : 'border-zinc-150 bg-white hover:border-zinc-250'
                  }`}
                >
                  <div className="min-w-0">
                    <h3 className="font-sans font-bold text-xs text-zinc-800 truncate">
                      {dim.name}
                    </h3>
                    <span className="text-[9px] font-mono text-zinc-400 block truncate">
                      Evidence: {dim.evidenceRefs.join(', ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Tiny inline SVG sparkline */}
                    <svg width="34" height="14" className="overflow-visible stroke-zinc-300 stroke-[1.2]">
                      <path
                        fill="none"
                        d={`M 0,${14 - (dim.sparkline[0]/100)*12} L 6,${14 - (dim.sparkline[1]/100)*12} L 12,${14 - (dim.sparkline[2]/100)*12} L 18,${14 - (dim.sparkline[3]/100)*12} L 24,${14 - (dim.sparkline[4]/100)*12} L 30,${14 - (dim.sparkline[5]/100)*12}`}
                      />
                    </svg>

                    <div className="text-right">
                      <span className={`text-xs font-mono font-black ${
                        isSelected ? 'text-zinc-900' : 'text-zinc-600'
                      }`}>
                        {dim.score}%
                      </span>
                      {hasChanged && (
                        <span className={`text-[8px] font-mono font-bold block ${
                          dim.score > originalDim.score ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {dim.score > originalDim.score ? `+${dim.score - originalDim.score}` : `${dim.score - originalDim.score}`}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: DETAILED FOCUS DRILLDOWN */}
          <div className="lg:col-span-7 border border-zinc-150 bg-zinc-50/30 rounded-2xl p-4.5 space-y-4">
            
            <div className="flex items-start justify-between gap-3 border-b border-zinc-150/60 pb-3">
              <div>
                <span className="text-[8px] font-mono text-zinc-400 uppercase font-black tracking-widest block">
                  Active Dimension Drill-down
                </span>
                <h3 className="text-base font-sans font-black uppercase text-zinc-900 tracking-tight">
                  {activeDimension.name}
                </h3>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-mono text-zinc-400 uppercase font-bold block">
                  Current Score
                </span>
                <span className="text-2xl font-sans font-black text-zinc-900">
                  {activeDimension.score}%
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-600 font-sans leading-relaxed">
              "{activeDimension.definition}"
            </p>

            {/* Sparkline Expanded View */}
            <div className="space-y-1.5">
              <span className="text-[8.5px] font-mono font-black text-zinc-400 uppercase tracking-wider block">
                6-Month Trend History (Sparkline)
              </span>
              <div className="p-3 bg-white border border-zinc-150 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-400">
                  <span>Start (T-6m):</span>
                  <strong className="text-zinc-700">{activeDimension.sparkline[0]}%</strong>
                </div>

                <div className="flex-1 max-w-[180px] h-10 relative flex items-end">
                  <svg width="100%" height="100%" className="overflow-visible" viewBox="0 0 100 40">
                    <defs>
                      <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2"/>
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Area fill */}
                    <path
                      d={`M 0,${40 - (activeDimension.sparkline[0]/100)*35} 
                          L 20,${40 - (activeDimension.sparkline[1]/100)*35} 
                          L 40,${40 - (activeDimension.sparkline[2]/100)*35} 
                          L 60,${40 - (activeDimension.sparkline[3]/100)*35} 
                          L 80,${40 - (activeDimension.sparkline[4]/100)*35} 
                          L 100,${40 - (activeDimension.sparkline[5]/100)*35} 
                          L 100,40 L 0,40 Z`}
                      fill="url(#sparkGrad)"
                    />

                    {/* Stroke line */}
                    <path
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      d={`M 0,${40 - (activeDimension.sparkline[0]/100)*35} 
                          L 20,${40 - (activeDimension.sparkline[1]/100)*35} 
                          L 40,${40 - (activeDimension.sparkline[2]/100)*35} 
                          L 60,${40 - (activeDimension.sparkline[3]/100)*35} 
                          L 80,${40 - (activeDimension.sparkline[4]/100)*35} 
                          L 100,${40 - (activeDimension.sparkline[5]/100)*35}`}
                      className="transition-all duration-500"
                    />

                    {/* Nodes */}
                    {activeDimension.sparkline.map((val, vIdx) => (
                      <circle
                        key={vIdx}
                        cx={vIdx * 20}
                        cy={40 - (val/100)*35}
                        r="3"
                        fill="#ffffff"
                        stroke="#10b981"
                        strokeWidth="1.5"
                      />
                    ))}
                  </svg>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-400">
                  <span>Current:</span>
                  <strong className="text-zinc-700">{activeDimension.score}%</strong>
                </div>
              </div>
            </div>

            {/* Contributing Strategic Factors */}
            <div className="space-y-1.5">
              <span className="text-[8.5px] font-mono font-black text-zinc-400 uppercase tracking-wider block">
                Primary Structural Contributing Factors
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeDimension.contributingFactors.map((factor, fIdx) => (
                  <div key={fIdx} className="p-2.5 bg-white border border-zinc-150 rounded-lg flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-[10.5px] font-sans font-bold text-zinc-700">{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Evidence References */}
            <div className="space-y-1.5">
              <span className="text-[8.5px] font-mono font-black text-zinc-400 uppercase tracking-wider block">
                Cryptographic Evidence Credentials
              </span>
              <div className="flex flex-wrap gap-2">
                {activeDimension.evidenceRefs.map((ref, rIdx) => {
                  const cert = mockCertificates[ref];
                  return (
                    <button
                      key={rIdx}
                      onClick={() => {
                        if (cert) {
                          setSelectedCert(cert);
                        }
                      }}
                      className="px-3 py-1.5 bg-white border border-zinc-150 hover:border-zinc-300 rounded-lg text-[10px] font-mono text-zinc-600 flex items-center gap-1.5 transition-all shadow-2xs"
                    >
                      <FileCheck2 className="w-3.5 h-3.5 text-zinc-500" />
                      <span>Evidence ID: <strong className="text-zinc-950">{ref}</strong></span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-400" />
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 12 SYSTEM METRICS VIEWGRID */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4">
        <div className="border-b border-zinc-150 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
              12 Systemic Performance Metrics (L5)
            </h2>
            <p className="text-[11px] text-zinc-500 font-sans">
              Continuous operational telemetry tracking drift limits, safety indices, and execution costs.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[9px] font-mono">
            <span className="animate-ping w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
            <span className="text-zinc-500">POLLING ACTIVE (SYNC 2s)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentMetrics.map(metric => {
            const originalMetric = baseMetrics.find(b => b.id === metric.id) || metric;
            const hasShifted = metric.current !== originalMetric.current;

            // Target calculation progress bar
            let progress = 0;
            if (typeof metric.current === 'number' && typeof metric.target === 'number') {
              if (metric.target > 0) {
                // If lower cost is better, invert progress
                if (metric.id === 'met_exec_cost' || metric.id === 'met_resp_latency' || metric.id === 'met_schema_div') {
                  const worst = originalMetric.current as number * 1.5;
                  const currentNum = metric.current as number;
                  const targetNum = metric.target as number;
                  progress = Math.min(100, Math.max(0, ((worst - currentNum) / (worst - targetNum)) * 100));
                } else {
                  progress = Math.min(100, ((metric.current as number) / (metric.target as number)) * 100);
                }
              }
            }

            return (
              <div
                key={metric.id}
                className={`p-3.5 border rounded-xl bg-zinc-50/20 space-y-2.5 transition-all ${
                  hasShifted ? 'border-emerald-400 shadow-2xs bg-emerald-50/5' : 'border-zinc-150 hover:border-zinc-250'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[8.5px] font-mono text-zinc-400 uppercase tracking-tight block">
                      {metric.id.toUpperCase().replace('MET_', '')}
                    </span>
                    <h3 className="font-sans font-extrabold text-[11px] text-zinc-800 leading-tight block truncate">
                      {metric.name}
                    </h3>
                  </div>

                  <span className={`text-[8px] font-mono font-black px-1.5 py-0.2 rounded border uppercase flex items-center gap-0.5 shrink-0 ${
                    metric.trend === 'UP'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : metric.trend === 'DOWN'
                      ? 'bg-red-50 text-red-700 border-red-150'
                      : 'bg-zinc-100 text-zinc-500 border-zinc-200'
                  }`}>
                    {metric.trend === 'UP' && '▲'}
                    {metric.trend === 'DOWN' && '▼'}
                    {metric.trend === 'STABLE' && '■'}
                    {metric.trend}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2.5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-sans font-black text-zinc-900 leading-none">
                      {metric.current}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {metric.unit}
                    </span>
                  </div>

                  <div className="text-right text-[9px] font-mono text-zinc-400">
                    <span>Target: {metric.target}{metric.unit}</span>
                  </div>
                </div>

                {/* Progress Bar towards Target Compliance */}
                {typeof metric.target === 'number' && (
                  <div className="space-y-1">
                    <div className="w-full bg-zinc-200/60 rounded-full h-1 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          progress >= 95 ? 'bg-emerald-500' : progress >= 75 ? 'bg-zinc-800' : 'bg-amber-500'
                        }`}
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <p className="text-[9.5px] text-zinc-500 font-sans leading-relaxed pt-0.5 line-clamp-2">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* EVIDENCE LOOKUP / SEARCH COMPONENT */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 md:p-5 text-zinc-100 space-y-4">
        
        <div className="border-b border-zinc-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Fingerprint className="w-4.5 h-4.5 text-zinc-500" />
            <div>
              <h2 className="text-xs font-mono font-black uppercase text-zinc-400 tracking-wider">
                Cryptographic Evidence Lookup
              </h2>
              <span className="text-[10px] font-mono text-zinc-500 block">
                Verify absolute trust indices of the active physical and virtual reality layers.
              </span>
            </div>
          </div>

          {/* Search credential */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchCertQuery}
              onChange={e => setSearchCertQuery(e.target.value)}
              placeholder="Search cert IDs e.g. V1..."
              className="w-full pl-8 pr-3 py-2 border border-zinc-800 bg-zinc-950 rounded-xl text-xs text-zinc-200 focus:outline-hidden focus:border-zinc-700 placeholder-zinc-600"
            />
          </div>
        </div>

        {/* SEARCH RESULTS / CERTIFICATES MATRIX */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.values(mockCertificates)
            .filter(cert => {
              return cert.id.toLowerCase().includes(searchCertQuery.toLowerCase()) ||
                cert.title.toLowerCase().includes(searchCertQuery.toLowerCase()) ||
                cert.validator.toLowerCase().includes(searchCertQuery.toLowerCase());
            })
            .slice(0, 6)
            .map(cert => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="p-3 border border-zinc-800 bg-zinc-950 rounded-xl space-y-2 hover:border-zinc-700 transition-all cursor-pointer shadow-inner"
              >
                <div className="flex items-center justify-between gap-2 border-b border-zinc-900 pb-1.5">
                  <span className="px-1.5 py-0.2 bg-zinc-800 text-zinc-400 text-[8.5px] font-mono font-bold rounded">
                    ID: {cert.id}
                  </span>
                  <span className="text-[8.5px] font-mono text-emerald-400 font-bold">
                    {cert.trustScore}
                  </span>
                </div>

                <h4 className="font-sans font-bold text-[11px] text-zinc-200 line-clamp-1">
                  {cert.title}
                </h4>

                <p className="text-[9.5px] text-zinc-500 font-sans leading-relaxed line-clamp-2">
                  {cert.summary}
                </p>

                <div className="flex justify-between items-center text-[8px] font-mono text-zinc-600 pt-1">
                  <span>Block: {cert.blockHeight}</span>
                  <span>Validator: {cert.validator}</span>
                </div>
              </div>
            ))}
        </div>

      </div>

      {/* DETAIL DRAWER / POPUP MODAL FOR SELECTIVE CERTIFICATE */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 max-w-lg w-full space-y-4 text-zinc-200 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-900 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="px-1.5 py-0.2 bg-zinc-800 text-zinc-400 text-[9px] font-mono font-bold rounded">
                      CERTIFICATE REFERENCE: {selectedCert.id}
                    </span>
                    <h3 className="font-sans font-black text-xs uppercase tracking-wide text-zinc-100 mt-1">
                      {selectedCert.title}
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-mono text-emerald-400 font-black shrink-0 px-2.5 py-0.5 border border-emerald-500/20 rounded bg-emerald-500/5">
                  {selectedCert.trustScore}
                </span>
              </div>

              <div className="space-y-3.5">
                <div className="p-3 bg-zinc-900 border border-zinc-850 rounded-xl">
                  <span className="text-[8.5px] font-mono text-zinc-500 uppercase font-black block mb-1">Signed Statement Summary</span>
                  <p className="text-[11px] text-zinc-300 font-sans leading-relaxed">
                    "{selectedCert.summary}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3.5 text-xs font-mono">
                  <div className="p-2.5 bg-zinc-900/50 border border-zinc-900 rounded-lg">
                    <span className="text-[8px] font-mono text-zinc-500 block">VALIDATOR ID</span>
                    <span className="font-sans font-bold text-zinc-300 mt-0.5 block">{selectedCert.validator}</span>
                  </div>

                  <div className="p-2.5 bg-zinc-900/50 border border-zinc-900 rounded-lg">
                    <span className="text-[8px] font-mono text-zinc-500 block">VERIFICATION HEIGHT</span>
                    <span className="text-zinc-300 mt-0.5 block">Block #{selectedCert.blockHeight}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block">Cryptographic Node Signature Hash</span>
                  <div className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-[9.5px] font-mono text-zinc-400 select-all truncate">
                    {selectedCert.hash}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">Compliance Directives</span>
                    <div className="flex flex-wrap gap-1">
                      {selectedCert.standards.map((std, sIdx) => (
                        <span key={sIdx} className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[8.5px] font-mono rounded">
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">Timestamp Block Seal</span>
                    <span className="text-[10px] font-mono text-zinc-400 block">{selectedCert.timestamp}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-900">
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white font-sans font-bold text-[10px] uppercase rounded-lg transition-colors cursor-pointer"
                >
                  Dismiss Certificate
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
