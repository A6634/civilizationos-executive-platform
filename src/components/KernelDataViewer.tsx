import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';

interface KernelEntity {
  id: string;
  primitiveType: string;
  lifecycleState: string;
  createdAt: string;
  [key: string]: any;
}

interface KernelEvent {
  id: string;
  eventType: string;
  targetEntityId: string;
  targetEntityType: string;
  actorPersonId?: string;
  payload: any;
  timestamp: string;
}

const CANONICAL_PRIMITIVES = [
  'Organization',
  'Person',
  'Unit',
  'Role',
  'Capability',
  'Relationship',
  'Project',
  'WorkPackage',
  'Task',
  'Milestone',
  'Objective',
  'Contract',
  'Requirement',
  'Assumption',
  'Constraint',
  'Risk',
  'Decision',
  'Evidence',
  'Artifact',
  'Asset',
] as const;

export default function KernelDataViewer() {
  const [entities, setEntities] = useState<KernelEntity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedPrimitive, setSelectedPrimitive] = useState<string>('ALL');

  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [entityEvents, setEntityEvents] = useState<KernelEvent[]>([]);
  const [entityEventsLoading, setEntityEventsLoading] = useState<boolean>(false);
  const [entityEventsError, setEntityEventsError] = useState<string | null>(null);

  const [recentEvents, setRecentEvents] = useState<KernelEvent[]>([]);
  const [recentEventsLoading, setRecentEventsLoading] = useState<boolean>(false);
  const [recentEventsError, setRecentEventsError] = useState<string | null>(null);

  const fetchEntitiesAndEvents = async () => {
    setLoading(true);
    setRecentEventsLoading(true);
    setError(null);
    setRecentEventsError(null);

    try {
      const [entitiesRes, eventsRes] = await Promise.all([
        fetch('/api/kernel/entities'),
        fetch('/api/kernel/events/recent'),
      ]);

      if (!entitiesRes.ok) {
        throw new Error(`Entities HTTP ${entitiesRes.status}: ${entitiesRes.statusText}`);
      }
      const entitiesData = await entitiesRes.json();
      setEntities(Array.isArray(entitiesData) ? entitiesData : []);

      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        setRecentEvents(Array.isArray(eventsData) ? eventsData : []);
      } else {
        setRecentEventsError(`Recent Events HTTP ${eventsRes.status}`);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch kernel data');
    } finally {
      setLoading(false);
      setRecentEventsLoading(false);
    }
  };

  useEffect(() => {
    fetchEntitiesAndEvents();
  }, []);

  const handleSelectEntity = async (id: string) => {
    setSelectedEntityId(id);
    setEntityEventsLoading(true);
    setEntityEventsError(null);
    try {
      const res = await fetch(`/api/kernel/entities/${id}/events`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data = await res.json();
      setEntityEvents(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setEntityEventsError(err.message || 'Failed to fetch entity events');
    } finally {
      setEntityEventsLoading(false);
    }
  };

  // Compute primitive counts for all 20 canonical primitives
  const primitiveCounts = CANONICAL_PRIMITIVES.reduce<Record<string, number>>((acc, prim) => {
    acc[prim] = entities.filter((e) => e.primitiveType === prim).length;
    return acc;
  }, {});

  // Filter entities by selected primitive
  const filteredEntities = selectedPrimitive === 'ALL'
    ? entities
    : entities.filter((e) => e.primitiveType === selectedPrimitive);

  return (
    <div className="p-8 max-w-7xl mx-auto text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold font-mono tracking-tight text-white">
            CivilizationOS Kernel — Canonical v0.2
          </h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            Read-Only Inspector for Canonical Kernel Primitives, Entity Store, and Invariant Event Ledger
          </p>
        </div>
        <button
          onClick={fetchEntitiesAndEvents}
          className="px-3 py-1.5 text-xs font-mono bg-blue-600 hover:bg-blue-500 text-white rounded border border-blue-500 transition shadow-sm"
        >
          Refresh Data
        </button>
      </div>

      {loading && (
        <div className="p-6 text-center text-xs font-mono text-slate-400 bg-slate-900/50 rounded-lg border border-slate-800">
          Loading CivilizationOS kernel entities & event ledger...
        </div>
      )}

      {error && (
        <div className="p-4 mb-6 text-xs font-mono bg-rose-950/40 text-rose-300 rounded-lg border border-rose-800">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-8">
          {/* Primitive Count Summary */}
          <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold font-mono text-slate-300 uppercase tracking-wider">
                Primitive Counts Summary ({entities.length} Total Entities)
              </h2>
              <span className="text-[11px] font-mono text-slate-500">20 Canonical Types</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedPrimitive('ALL')}
                className={`px-2.5 py-1 text-xs font-mono rounded border transition ${
                  selectedPrimitive === 'ALL'
                    ? 'bg-blue-600 text-white border-blue-500 font-bold'
                    : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                ALL ({entities.length})
              </button>
              {CANONICAL_PRIMITIVES.map((prim) => {
                const count = primitiveCounts[prim] || 0;
                const isSelected = selectedPrimitive === prim;
                return (
                  <button
                    key={prim}
                    onClick={() => setSelectedPrimitive(prim)}
                    className={`px-2.5 py-1 text-xs font-mono rounded border transition ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-500 font-bold'
                        : count > 0
                        ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                        : 'bg-slate-950/50 text-slate-500 border-slate-800/80 hover:bg-slate-900 hover:text-slate-400'
                    }`}
                  >
                    {prim} <span className={count > 0 ? 'text-blue-300 font-semibold' : 'text-slate-600'}>({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Entities Table with Filter Bar */}
            <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-4 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-xs font-semibold font-mono text-slate-300 uppercase tracking-wider">
                  Entities ({filteredEntities.length})
                </h2>

                {/* Filter Bar */}
                <div className="flex items-center gap-2">
                  <label htmlFor="primitive-filter" className="text-xs font-mono text-slate-400">
                    Filter Primitive:
                  </label>
                  <select
                    id="primitive-filter"
                    value={selectedPrimitive}
                    onChange={(e) => setSelectedPrimitive(e.target.value)}
                    className="bg-slate-950 text-xs font-mono text-slate-200 border border-slate-700 rounded px-2.5 py-1 focus:outline-none focus:border-blue-500"
                  >
                    <option value="ALL">All Primitives ({entities.length})</option>
                    {CANONICAL_PRIMITIVES.map((prim) => (
                      <option key={prim} value={prim}>
                        {prim} ({primitiveCounts[prim] || 0})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredEntities.length === 0 ? (
                <p className="text-xs font-mono text-slate-500 py-8 text-center bg-slate-950/40 rounded border border-slate-800/50">
                  No entities found matching primitive filter '{selectedPrimitive}'.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
                        <th className="p-2.5">ID</th>
                        <th className="p-2.5">Primitive</th>
                        <th className="p-2.5">State</th>
                        <th className="p-2.5">Created At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredEntities.map((entity) => {
                        const isSelected = entity.id === selectedEntityId;
                        return (
                          <tr
                            key={entity.id}
                            onClick={() => handleSelectEntity(entity.id)}
                            className={`cursor-pointer transition hover:bg-slate-800/50 ${
                              isSelected ? 'bg-slate-800/80 text-blue-300 font-semibold' : 'text-slate-300'
                            }`}
                          >
                            <td className="p-2.5 truncate max-w-[140px]" title={entity.id}>
                              {entity.id}
                            </td>
                            <td className="p-2.5">
                              <span className="px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-300 rounded border border-slate-700">
                                {entity.primitiveType}
                              </span>
                            </td>
                            <td className="p-2.5">
                              <LifecycleBadge state={entity.lifecycleState} size="sm" />
                            </td>
                            <td className="p-2.5 text-slate-400 text-[11px]">
                              {new Date(entity.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                              })}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Right Column: Invariant Activity Panel & Selected Entity Inspector */}
            <div className="space-y-6">
              {/* Invariant Activity Panel (Last 20 Recent Ledger Events) */}
              <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xs font-semibold font-mono text-slate-300 uppercase tracking-wider">
                    Invariant Activity Panel (Recent Ledger Events)
                  </h2>
                  <span className="text-[10px] font-mono text-slate-500">Last 20 Events</span>
                </div>

                {recentEventsLoading ? (
                  <p className="text-xs font-mono text-slate-400 py-4">Loading recent ledger events...</p>
                ) : recentEventsError ? (
                  <p className="text-xs font-mono text-rose-400 py-2">{recentEventsError}</p>
                ) : recentEvents.length === 0 ? (
                  <p className="text-xs font-mono text-slate-500 py-4 text-center">No events recorded in ledger.</p>
                ) : (
                  <div className="overflow-x-auto max-h-[320px] overflow-y-auto">
                    <table className="w-full text-left text-[11px] font-mono">
                      <thead className="sticky top-0 bg-slate-950 text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="p-2">Timestamp</th>
                          <th className="p-2">Event Type</th>
                          <th className="p-2">Target Primitive</th>
                          <th className="p-2">Actor ID</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50">
                        {recentEvents.map((evt) => (
                          <tr key={evt.id} className="hover:bg-slate-800/40 text-slate-300">
                            <td className="p-2 text-slate-400 text-[10px]">
                              {new Date(evt.timestamp).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit',
                              })}
                            </td>
                            <td className="p-2 font-semibold text-blue-400">{evt.eventType}</td>
                            <td className="p-2">
                              <span className="px-1.5 py-0.5 text-[10px] bg-slate-950 text-slate-300 rounded border border-slate-800">
                                {evt.targetEntityType}
                              </span>
                            </td>
                            <td className="p-2 text-slate-400 text-[10px] truncate max-w-[100px]" title={evt.actorPersonId || 'system'}>
                              {evt.actorPersonId || 'system'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Entity Event History Inspector */}
              <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-4">
                <h2 className="text-xs font-semibold font-mono text-slate-300 mb-3 uppercase tracking-wider">
                  Selected Entity Ledger {selectedEntityId ? `(${selectedEntityId})` : ''}
                </h2>

                {!selectedEntityId ? (
                  <p className="text-xs font-mono text-slate-500 py-6 text-center bg-slate-950/40 rounded border border-slate-800/50">
                    Select an entity row on the left to inspect its append-only ledger payload history.
                  </p>
                ) : entityEventsLoading ? (
                  <p className="text-xs font-mono text-slate-400 py-4">Fetching event ledger...</p>
                ) : entityEventsError ? (
                  <div className="p-3 text-xs font-mono bg-rose-950/40 text-rose-300 rounded border border-rose-800">
                    Error loading events: {entityEventsError}
                  </div>
                ) : entityEvents.length === 0 ? (
                  <p className="text-xs font-mono text-slate-500 py-4">No events found for this entity.</p>
                ) : (
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                    {entityEvents.map((evt) => (
                      <div
                        key={evt.id}
                        className="p-3 bg-slate-950/60 rounded-lg border border-slate-800/80 text-xs font-mono"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-semibold text-blue-400">{evt.eventType}</span>
                          <span className="text-[10px] text-slate-500">
                            {new Date(evt.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 mb-1">
                          <span className="text-slate-500">Actor:</span> {evt.actorPersonId || 'system'}
                        </div>
                        <div className="bg-slate-900/80 p-2 rounded border border-slate-800/50 text-[11px] font-mono text-slate-300 overflow-x-auto">
                          <pre>{JSON.stringify(evt.payload, null, 2)}</pre>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
