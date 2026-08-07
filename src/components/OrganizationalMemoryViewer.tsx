import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Database, 
  Clock, 
  Search, 
  Network, 
  ShieldCheck, 
  FileText, 
  Activity, 
  ArrowRight, 
  RefreshCw,
  Layers,
  Cpu
} from 'lucide-react';

interface EntityMemory {
  id: string;
  primitiveType: string;
  name: string;
  lifecycleState: string;
  createdAt: string;
  updatedAt: string;
  attributes: Record<string, any>;
  events: any[];
  decisions: any[];
  evidence: any[];
  connectedEntities: any[];
}

export default function OrganizationalMemoryViewer() {
  const [activeTab, setActiveTab] = useState<'memory' | 'timeline' | 'twin'>('memory');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedEntityId, setSelectedEntityId] = useState<string>('');
  const [entityMemory, setEntityMemory] = useState<EntityMemory | null>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [twinGraph, setTwinGraph] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial timeline and twin graph
  const loadOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const [timeRes, twinRes] = await Promise.all([
        fetch('/api/braqmind/memory/timeline?limit=50'),
        fetch('/api/braqmind/digital-twin')
      ]);
      if (timeRes.ok) {
        const data = await timeRes.json();
        setTimeline(data.timeline || []);
        if (data.timeline && data.timeline.length > 0 && !selectedEntityId) {
          setSelectedEntityId(data.timeline[0].entityId);
        }
      }
      if (twinRes.ok) {
        const twinData = await twinRes.json();
        setTwinGraph(twinData);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load memory overview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  // Search entities
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    try {
      const res = await fetch(`/api/braqmind/memory/search?q=${encodeURIComponent(searchQuery)}`);
      if (res.ok) {
        const data = await res.json();
        setSearchResults(data.matches || []);
        if (data.matches && data.matches.length > 0) {
          setSelectedEntityId(data.matches[0].id);
        }
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const [kernelEntityEvents, setKernelEntityEvents] = useState<any[]>([]);

  // Fetch entity memory and real kernel events when selectedEntityId changes
  useEffect(() => {
    if (!selectedEntityId) return;
    const fetchEntityMemory = async () => {
      try {
        const [bmRes, kRes] = await Promise.all([
          fetch(`/api/braqmind/memory/entity/${selectedEntityId}`),
          fetch(`/api/kernel/entities/${selectedEntityId}/events`)
        ]);

        if (bmRes.ok) {
          const data = await bmRes.json();
          setEntityMemory(data);
        }

        if (kRes.ok) {
          const kEvents = await kRes.json();
          setKernelEntityEvents(Array.isArray(kEvents) ? kEvents : []);
        }
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchEntityMemory();
  }, [selectedEntityId]);

  return (
    <div className="p-8 max-w-7xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-slate-800 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
              MODULE 5 & 12
            </span>
            <span className="text-xs font-mono text-slate-400">Organizational Memory & Digital Twin</span>
          </div>
          <h1 className="text-3xl font-bold font-sans tracking-tight text-white flex items-center gap-3">
            <Database className="w-8 h-8 text-purple-400" />
            Organizational Memory & Digital Twin Hub
          </h1>
          <p className="text-sm text-slate-400 mt-1 font-sans">
            Episodic memory traversal, invariant event ledger replay, and live topological Digital Twin synchronization.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadOverview}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-xs font-mono bg-purple-600 hover:bg-purple-500 text-white rounded-lg border border-purple-500 transition shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Sync Twin & Memory
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-300 text-sm font-mono shadow-lg">
          {error}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 mb-8 border-b border-slate-800 pb-4">
        <button
          onClick={() => setActiveTab('memory')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 ${
            activeTab === 'memory' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Database className="w-4 h-4" />
          Entity Episodic Memory
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 ${
            activeTab === 'timeline' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          Global Event Ledger Timeline ({timeline.length})
        </button>
        <button
          onClick={() => setActiveTab('twin')}
          className={`px-4 py-2 text-xs font-mono rounded-lg transition flex items-center gap-2 ${
            activeTab === 'twin' 
              ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30 font-bold' 
              : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
          }`}
        >
          <Network className="w-4 h-4" />
          Digital Twin Graph ({twinGraph?.nodeCount || 0} Nodes, {twinGraph?.edgeCount || 0} Edges)
        </button>
      </div>

      {/* TAB 1: ENTITY MEMORY */}
      {activeTab === 'memory' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Search & Selector Column */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-sm font-bold font-mono text-white uppercase tracking-wider flex items-center gap-2">
              <Search className="w-4 h-4 text-purple-400" />
              Search Kernel Entities
            </h2>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                placeholder="Search by name, ID, or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-mono transition"
              >
                Search
              </button>
            </form>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              <div className="text-[11px] font-mono text-slate-400 uppercase">Recent Entities & Matches</div>
              {searchResults.length > 0 ? (
                searchResults.map((ent) => (
                  <div
                    key={ent.id}
                    onClick={() => setSelectedEntityId(ent.id)}
                    className={`p-3 rounded-xl border transition cursor-pointer ${
                      selectedEntityId === ent.id 
                        ? 'bg-purple-950/40 border-purple-500/50 text-white' 
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-800 text-purple-300 rounded">
                        {ent.primitiveType}
                      </span>
                      <LifecycleBadge state={ent.lifecycleState} size="sm" />
                    </div>
                    <div className="text-xs font-bold font-sans truncate">{ent.name || ent.title || ent.id}</div>
                  </div>
                ))
              ) : (
                timeline.slice(0, 15).map((ev, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedEntityId(ev.entityId)}
                    className={`p-3 rounded-xl border transition cursor-pointer ${
                      selectedEntityId === ev.entityId 
                        ? 'bg-purple-950/40 border-purple-500/50 text-white' 
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-800 text-purple-300 rounded">
                        {ev.eventType}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {new Date(ev.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="text-xs font-mono truncate text-slate-300">Entity: {ev.entityId}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Entity Episodic Detail Column */}
          <div className="lg:col-span-2 space-y-6">
            {entityMemory ? (
              <>
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
                          {entityMemory.primitiveType}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-300 rounded">
                          State: {entityMemory.lifecycleState}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold font-sans text-white">{entityMemory.name}</h2>
                      <div className="text-xs font-mono text-slate-400 mt-1">ID: {entityMemory.id}</div>
                    </div>
                    <div className="text-right text-xs font-mono text-slate-400">
                      <div>Created: {new Date(entityMemory.createdAt).toLocaleString()}</div>
                      <div>Updated: {new Date(entityMemory.updatedAt).toLocaleString()}</div>
                    </div>
                  </div>

                  {/* Attributes JSON */}
                  <div className="mb-6">
                    <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Entity Attributes</h3>
                    <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-purple-300 overflow-x-auto">
                      {JSON.stringify(entityMemory.attributes, null, 2)}
                    </pre>
                  </div>

                  {/* Associated Events */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
                      <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-purple-400" />
                        Event Ledger History ({entityMemory.events.length})
                      </h3>
                      <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {entityMemory.events.map((ev, i) => (
                          <div key={i} className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-lg text-xs font-mono">
                            <div className="flex justify-between text-purple-400 font-bold mb-1">
                              <span>{ev.eventType}</span>
                              <span className="text-[10px] text-slate-500">{new Date(ev.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <div className="text-slate-400 text-[11px]">Actor: {ev.actorPersonId}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
                      <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Network className="w-4 h-4 text-blue-400" />
                        Connected Entities ({entityMemory.connectedEntities.length})
                      </h3>
                      <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                        {entityMemory.connectedEntities.map((conn, i) => (
                          <div 
                            key={i} 
                            onClick={() => setSelectedEntityId(conn.id)}
                            className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-lg text-xs font-mono cursor-pointer hover:border-blue-500/50 transition"
                          >
                            <div className="flex justify-between text-blue-400 font-bold mb-1">
                              <span>{conn.primitiveType}</span>
                              <span className="text-[10px] text-slate-500">{conn.lifecycleState}</span>
                            </div>
                            <div className="text-white truncate">{conn.name}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-16 text-center text-slate-400 bg-slate-900/40 border border-slate-800 rounded-2xl">
                <Database className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <div className="text-sm font-mono text-white">Select an entity to inspect episodic memory and relational traversal.</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-lg font-bold font-sans text-white mb-6 flex items-center gap-3">
            <Clock className="w-5 h-5 text-purple-400" />
            Global Invariant Event Ledger Replay ({timeline.length} Events)
          </h2>
          <div className="space-y-3">
            {timeline.map((ev, i) => (
              <div key={i} className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
                      {ev.eventType}
                    </span>
                    <span className="text-xs font-mono text-slate-400">Entity ID: <span className="text-white font-semibold">{ev.entityId}</span></span>
                  </div>
                  <div className="text-xs font-mono text-slate-400">Actor: <span className="text-slate-300">{ev.actorPersonId}</span></div>
                </div>
                <div className="text-right text-xs font-mono text-slate-400">
                  <div>{new Date(ev.timestamp).toLocaleDateString()}</div>
                  <div className="text-purple-400">{new Date(ev.timestamp).toLocaleTimeString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: DIGITAL TWIN GRAPH */}
      {activeTab === 'twin' && twinGraph && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Digital Twin Nodes</div>
              <div className="text-2xl font-bold font-mono text-purple-400">{twinGraph.nodeCount}</div>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Topological Edges</div>
              <div className="text-2xl font-bold font-mono text-blue-400">{twinGraph.edgeCount}</div>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl shadow-md">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">Sync Status</div>
              <div className="text-2xl font-bold font-mono text-emerald-400">Fully Synchronized</div>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-bold font-sans text-white mb-4">Topological Graph Entity Map</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2">
              {twinGraph.nodes.map((node: any) => (
                <div key={node.id} className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
                      {node.type}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{node.state}</span>
                  </div>
                  <div className="text-sm font-bold font-sans text-white truncate">{node.label}</div>
                  <div className="text-[10px] font-mono text-slate-500 truncate">ID: {node.id}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
