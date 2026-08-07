import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Users, 
  Building2, 
  ShieldCheck, 
  RotateCcw, 
  Layers, 
  Activity, 
  CheckCircle2, 
  TrendingUp,
  Briefcase
} from 'lucide-react';

export default function OrganizationExplorerStudio() {
  const [crossOrgReport, setCrossOrgReport] = useState<any | null>(null);
  const [kernelOrganizations, setKernelOrganizations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [kernelLoading, setKernelLoading] = useState(false);

  const fetchCrossOrg = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/braqmind/cross-org-comparison');
      if (res.ok) setCrossOrgReport(await res.json());
    } catch (err) {
      console.error('Failed to load cross-org report', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchKernelOrganizations = async () => {
    setKernelLoading(true);
    try {
      const res = await fetch('/api/kernel/entities');
      if (res.ok) {
        const entities = await res.json();
        const orgs = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Organization'
        );
        setKernelOrganizations(orgs);
      }
    } catch (err) {
      console.error('Failed to fetch kernel entities for organizations', err);
    } finally {
      setKernelLoading(false);
    }
  };

  useEffect(() => {
    fetchCrossOrg();
    fetchKernelOrganizations();
  }, []);

  const ENCLAVES = [
    {
      id: 'AEROSPACE',
      name: 'Aerospace Propulsion Enclave',
      domain: 'Defense & Aerospace Systems',
      resources: 'Turbine Benches, Avionics Labs, NDT Sensors',
      compliance: '100% Invariant Adherence',
      capacity: '85% Utilized',
      color: 'border-cyan-500/50 bg-cyan-950/20 text-cyan-400'
    },
    {
      id: 'MINING',
      name: 'Heavy Mining & Extraction Enclave',
      domain: 'Mineral Pit & Heavy Extraction Rigs',
      resources: 'Rotary Pit Drills, Haul Fleet, Crushers',
      compliance: 'Remediated Hotspots (+25% Buffer)',
      capacity: '92% Utilized',
      color: 'border-amber-500/50 bg-amber-950/20 text-amber-400'
    },
    {
      id: 'CONSTRUCTION',
      name: 'Civil Infrastructure Enclave',
      domain: 'Heavy Equipment & Cranes',
      resources: '500T Tower Cranes, Concrete Plants',
      compliance: '100% Invariant Adherence',
      capacity: '78% Utilized',
      color: 'border-emerald-500/50 bg-emerald-950/20 text-emerald-400'
    },
    {
      id: 'MANUFACTURING',
      name: 'Advanced Manufacturing Enclave',
      domain: 'Robotic Assembly & Precision Fabrication',
      resources: 'CNC Cells, Automated Cleanrooms',
      compliance: '100% Invariant Adherence',
      capacity: '81% Utilized',
      color: 'border-blue-500/50 bg-blue-950/20 text-blue-400'
    },
    {
      id: 'HEALTHCARE',
      name: 'Healthcare & Life Sciences Enclave',
      domain: 'Clinical Infrastructure & Bio-Labs',
      resources: 'Surgical Theatres, Cryo-Storage',
      compliance: '100% Invariant Adherence',
      capacity: '88% Utilized',
      color: 'border-rose-500/50 bg-rose-950/20 text-rose-400'
    },
    {
      id: 'FINANCE',
      name: 'Capital & Treasury Enclave',
      domain: 'Institutional Financial Allocations',
      resources: 'Liquidity Pools, Reserve Accounts',
      compliance: '100% Governance Signoff Verified',
      capacity: '65% Utilized',
      color: 'border-purple-500/50 bg-purple-950/20 text-purple-400'
    },
    {
      id: 'GOVERNMENT',
      name: 'Public Administration & Civic Enclave',
      domain: 'Civic Infrastructure & Regulatory Enforcement',
      resources: 'Municipal Grid, Public Registries',
      compliance: '100% Policy Compliant',
      capacity: '70% Utilized',
      color: 'border-slate-500/50 bg-slate-900/60 text-slate-300'
    },
    {
      id: 'ENERGY',
      name: 'Power Grid & Clean Energy Enclave',
      domain: 'Substations & Renewable Energy Generation',
      resources: 'Solar Arrays, High-Voltage Turbines',
      compliance: '100% Frequency Synchronized',
      capacity: '94% Utilized',
      color: 'border-yellow-500/50 bg-yellow-950/20 text-yellow-400'
    },
    {
      id: 'LOGISTICS',
      name: 'Global Supply Chain & Intermodal Enclave',
      domain: 'Freight Fleet & Port Terminal Dispatch',
      resources: 'Intermodal Terminals, Cargo Transits',
      compliance: '100% Route Invariant Verified',
      capacity: '89% Utilized',
      color: 'border-orange-500/50 bg-orange-950/20 text-orange-400'
    },
    {
      id: 'DEFENSE',
      name: 'Strategic Defense & Security Enclave',
      domain: 'Airgap Hardware & Sub-Surface Mesh Networks',
      resources: 'Encrypted Nodes, Radar Arrays',
      compliance: 'Airgap Invariant Enforced',
      capacity: '95% Utilized',
      color: 'border-red-500/50 bg-red-950/20 text-red-400'
    },
    {
      id: 'RESEARCH',
      name: 'Scientific Research & Supercomputing Enclave',
      domain: 'HPC Clusters & Experimental Physics Rigs',
      resources: 'Exascale Clusters, Cryo-Sensors',
      compliance: '100% Invariant Adherence',
      capacity: '76% Utilized',
      color: 'border-violet-500/50 bg-violet-950/20 text-violet-400'
    },
    {
      id: 'EDUCATION',
      name: 'Institutional Education & Training Enclave',
      domain: 'Academic Infrastructure & Talent Certification',
      resources: 'Simulators, Research Libraries',
      compliance: '100% Invariant Adherence',
      capacity: '62% Utilized',
      color: 'border-teal-500/50 bg-teal-950/20 text-teal-400'
    }
  ];

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
              <Users className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Organization Explorer & Enclaves
            </h1>
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold">
              Multi-Tenant Institutional Scope
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Isolated enclave partitions, resource capacity boundaries, contract retainage adherence, and cross-organization telemetry.
          </p>
        </div>

        <button
          onClick={fetchCrossOrg}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2"
        >
          <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
          Refresh Enclaves
        </button>
      </div>

      {/* Live Kernel Organizations Section */}
      <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4 shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">
              Live Kernel Organizations ({kernelOrganizations.length})
            </h2>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
              GET /api/kernel/entities
            </span>
          </div>
          <button
            onClick={fetchKernelOrganizations}
            className="text-xs font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${kernelLoading ? 'animate-spin' : ''}`} />
            Sync Kernel
          </button>
        </div>

        <DataGuard
          loading={kernelLoading}
          empty={kernelOrganizations.length === 0}
          emptyTitle="No Organizations Found"
          emptyDescription="No Organization entities returned from kernelDb."
          onRetry={fetchKernelOrganizations}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kernelOrganizations.map((org: any) => (
              <div
                key={org.id}
                className="p-4 bg-slate-950 border border-indigo-500/30 rounded-lg space-y-2 hover:border-indigo-500/60 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                    {org.code || org.id}
                  </span>
                  <LifecycleBadge state={org.lifecycleState || 'active'} size="sm" />
                </div>
                <h3 className="text-sm font-bold text-white">{org.name || org.id}</h3>
                <div className="text-xs font-mono text-slate-400 space-y-1 pt-2 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Domain:</span>
                    <span className="text-slate-200">{org.domain || 'Institutional'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ID:</span>
                    <span className="text-slate-500 font-mono text-[10px]">{org.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DataGuard>
      </div>

      {/* Enclave Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ENCLAVES.map((enc) => (
          <div key={enc.id} className={`p-5 rounded-xl border ${enc.color} space-y-3 bg-slate-900/90 shadow-md`}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider">{enc.id} ENCLAVE</span>
                <h3 className="text-sm font-bold text-white mt-0.5">{enc.name}</h3>
              </div>
              <span className="px-2 py-0.5 bg-slate-800 text-slate-200 border border-slate-700 font-mono text-[10px] rounded">
                {enc.capacity}
              </span>
            </div>

            <p className="text-xs text-slate-300">{enc.domain}</p>

            <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Key Resources:</span>
                <span className="text-slate-200">{enc.resources}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Compliance State:</span>
                <span className="text-emerald-400 font-bold">{enc.compliance}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
