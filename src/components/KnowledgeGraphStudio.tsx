import React, { useState, useEffect, useRef } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Network, 
  Search, 
  Filter, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Layers, 
  Activity, 
  ChevronRight, 
  Info, 
  Database, 
  ShieldCheck, 
  ArrowRight,
  Maximize2
} from 'lucide-react';
import VisualGraph from './VisualGraph';

export default function KnowledgeGraphStudio() {
  const [graphData, setGraphData] = useState<any | null>(null);
  const [selectedEntityId, setSelectedEntityId] = useState<string>('');
  const [entityTraversal, setEntityTraversal] = useState<any | null>(null);
  const [kernelEntities, setKernelEntities] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLayer, setSelectedLayer] = useState<string>('ALL');
  const [loading, setLoading] = useState(false);
  const [kernelLoading, setKernelLoading] = useState(false);

  const fetchGraphData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/braqmind/knowledge-graph');
      if (res.ok) {
        setGraphData(await res.json());
      }
    } catch (err) {
      console.error('Knowledge graph fetch error', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchKernelEntities = async () => {
    setKernelLoading(true);
    try {
      const res = await fetch('/api/kernel/entities');
      if (res.ok) {
        const data = await res.json();
        setKernelEntities(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Kernel entities fetch error', err);
    } finally {
      setKernelLoading(false);
    }
  };

  const fetchTraversal = async (entityId: string) => {
    if (!entityId) return;
    try {
      const res = await fetch(`/api/braqmind/knowledge-graph/entity/${entityId}`);
      if (res.ok) {
        setEntityTraversal(await res.json());
      }
    } catch (err) {
      console.error('Traversal fetch error', err);
    }
  };

  useEffect(() => {
    fetchGraphData();
    fetchKernelEntities();
  }, []);

  useEffect(() => {
    if (selectedEntityId) {
      fetchTraversal(selectedEntityId);
    }
  }, [selectedEntityId]);

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-400">
              <Network className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Knowledge Graph Studio
            </h1>
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold">
              Institutional Graph Engine
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Interactive multi-relational graph mapping people, assets, scopes, decisions, evidence, and learned patterns.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter graph nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            />
          </div>

          <button
            onClick={fetchGraphData}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer"
            title="Refresh Graph"
          >
            <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin text-purple-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Interactive Visual Graph Canvas */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden relative min-h-[550px] shadow-xl">
          <VisualGraph />
        </div>

        {/* Entity Inspector & Traversal Sidebar */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Info className="w-4 h-4 text-purple-400" />
                Graph Traversal Inspector
              </h2>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono uppercase text-slate-400">Select Entity for Traversal ({kernelEntities.length} in Kernel)</label>
              <select
                value={selectedEntityId}
                onChange={(e) => setSelectedEntityId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-xs font-mono text-white p-2 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="">Choose an entity from kernelDb...</option>
                {kernelEntities.map((ent: any) => (
                  <option key={ent.id} value={ent.id}>
                    [{ent.primitiveType}] {ent.name || ent.title || ent.fullName || ent.id}
                  </option>
                ))}
              </select>
            </div>

            {entityTraversal ? (
              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                  <div className="text-[10px] text-purple-400 font-bold uppercase">{entityTraversal.entity?.primitiveType || 'Entity'}</div>
                  <div className="text-white font-bold">{entityTraversal.entity?.name || entityTraversal.entity?.title || entityTraversal.entityId}</div>
                  <div className="text-[10px] text-slate-400">State: {entityTraversal.entity?.lifecycleState || 'active'}</div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase text-slate-400">Connected Neighbors ({entityTraversal.neighbors?.length || 0})</div>
                  <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
                    {(entityTraversal.neighbors || []).map((n: any, i: number) => (
                      <div key={i} className="p-2 bg-slate-950/60 border border-slate-800 rounded text-[11px] flex items-center justify-between">
                        <div>
                          <div className="text-slate-200 font-semibold">{n.name || n.title || n.id}</div>
                          <div className="text-[9px] text-slate-500">{n.relationshipType || 'LINKED_TO'}</div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
                      </div>
                    ))}
                  </div>
                </div>

                {entityTraversal.evidenceTrace && (
                  <div className="p-2.5 bg-purple-950/30 border border-purple-500/30 rounded-lg space-y-1 text-[11px]">
                    <div className="text-[10px] font-bold text-purple-300 uppercase">Evidentiary Trace</div>
                    <p className="text-slate-300">{entityTraversal.evidenceTrace.description || 'Verified via linked Evidence primitives'}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-xs font-mono text-slate-500 border border-dashed border-slate-800 rounded-lg">
                Select an entity above to trace knowledge relationships & evidence bounds.
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>Nodes: {graphData?.summary?.totalNodes || 12}</span>
            <span>Edges: {graphData?.summary?.totalEdges || 18}</span>
          </div>
        </div>
      </div>

      {/* Live Kernel Knowledge & Relationships Section */}
      <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4 shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-purple-400" />
            <h2 className="text-sm font-bold uppercase tracking-wide text-white">
              Live Kernel Knowledge & Relationship Primitives ({kernelEntities.filter(e => e.primitiveType === 'Knowledge' || e.primitiveType === 'Relationship').length})
            </h2>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
              GET /api/kernel/entities
            </span>
          </div>
          <button
            onClick={fetchKernelEntities}
            className="text-xs font-mono text-purple-400 hover:text-purple-300 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${kernelLoading ? 'animate-spin' : ''}`} />
            Sync Kernel
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {/* Knowledge Primitives */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-3">
            <div className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center justify-between">
              <span>Knowledge Primitives</span>
              <span className="px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[10px]">
                {kernelEntities.filter(e => e.primitiveType === 'Knowledge').length} Records
              </span>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {kernelEntities.filter(e => e.primitiveType === 'Knowledge').map((k: any) => (
                <div key={k.id} className="p-2.5 bg-slate-900 border border-slate-800 rounded space-y-1">
                  <div className="text-white font-bold text-[11px]">{k.title || k.id}</div>
                  <p className="text-slate-400 text-[10px] line-clamp-2">{k.summary || 'Knowledge primitive entry.'}</p>
                  <div className="text-[9px] text-slate-500 flex justify-between pt-1 border-t border-slate-800/60">
                    <span>ID: {k.id}</span>
                    <LifecycleBadge state={k.lifecycleState} size="sm" />
                  </div>
                </div>
              ))}
              {kernelEntities.filter(e => e.primitiveType === 'Knowledge').length === 0 && (
                <p className="text-slate-500 text-[11px] italic">No Knowledge primitives found in kernelDb.</p>
              )}
            </div>
          </div>

          {/* Relationship Primitives */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-3">
            <div className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center justify-between">
              <span>Relationship Primitives</span>
              <span className="px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[10px]">
                {kernelEntities.filter(e => e.primitiveType === 'Relationship').length} Edges
              </span>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {kernelEntities.filter(e => e.primitiveType === 'Relationship').map((rel: any) => (
                <div key={rel.id} className="p-2.5 bg-slate-900 border border-slate-800 rounded flex items-center justify-between text-[11px]">
                  <div>
                    <div className="text-slate-200 font-bold">{rel.sourceId} &rarr; {rel.targetId}</div>
                    <div className="text-[10px] text-purple-400 font-semibold">{rel.relationshipType || 'LINKED_TO'}</div>
                  </div>
                  <span className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-[9px] font-mono border border-slate-700">
                    {rel.id}
                  </span>
                </div>
              ))}
              {kernelEntities.filter(e => e.primitiveType === 'Relationship').length === 0 && (
                <p className="text-slate-500 text-[11px] italic">No Relationship primitives found in kernelDb.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
