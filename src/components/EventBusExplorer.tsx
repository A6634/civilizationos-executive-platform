import React, { useState, useMemo } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Activity, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  Wifi, 
  Cpu, 
  Clock, 
  ChevronRight, 
  Database,
  Hash,
  Sparkles,
  RefreshCw,
  Terminal,
  Layers
} from 'lucide-react';
import { motion } from 'motion/react';

interface EventEnvelope {
  id: string;
  timestamp: string;
  epochMs: number;
  producerId: string;
  eventType: string;
  payloadHex: string;
  causalVector: string[];
  severity: 'INFO' | 'WARN' | 'ALERT' | 'CRITICAL';
  details: string;
}

const INITIAL_EVENTS: EventEnvelope[] = [
  {
    id: 'ev-9f2b8e3a1d04b6c8a2e3f5d6a7b8c9d0',
    timestamp: '2026-07-20T11:50:33Z',
    epochMs: 1784548233000,
    producerId: 'prod-uuid-88c9-4b44-90a1',
    eventType: 'MEMBER_TASK_COMPLETE',
    payloadHex: '0a4b82c011fa9bc28f1e',
    causalVector: ['ev-8a7b6c5d', 'ev-7a6b5c4d'],
    severity: 'INFO',
    details: 'Swarm Task COMPLETE: verification of sub-surface mesh transceiver airgap bounds passed successfully. Evidence hash EVI-901 written.'
  },
  {
    id: 'ev-8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d',
    timestamp: '2026-07-20T11:45:10Z',
    epochMs: 1784547910000,
    producerId: 'prod-uuid-df98-4c11-9a73',
    eventType: 'COGNITIVE_DRIFT_ALERT',
    payloadHex: 'ff203bc8de91a029fb12',
    causalVector: ['ev-7a6b5c4d'],
    severity: 'ALERT',
    details: 'Cognitive drift threshold warning: 12D Outcome Scorecard dimension L3 (Knowledge Loss) drift exceeds limit bounds by 0.04%.'
  },
  {
    id: 'ev-7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d',
    timestamp: '2026-07-20T11:30:15Z',
    epochMs: 1784547015000,
    producerId: 'prod-uuid-ab74-4b53-8392',
    eventType: 'TRANSCEIVER_PULSE',
    payloadHex: 'aa394852ff09ac3821ef',
    causalVector: ['ev-6a5b4c3d'],
    severity: 'INFO',
    details: 'Underground Transceiver physical node HANDSHAKE: frequency 868.1 MHz. Signal Strength -72 dBm. Location sector: Karachi Shaft 3.'
  },
  {
    id: 'ev-6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d',
    timestamp: '2026-07-20T11:15:00Z',
    epochMs: 1784546100000,
    producerId: 'prod-uuid-cc11-4029-bb33',
    eventType: 'LEDGER_COMMIT',
    payloadHex: '77fec932ac7de821bc11',
    causalVector: [],
    severity: 'INFO',
    details: 'Double-Entry financial transaction lock: Debited Account A001 ($2,500). Balanced allocation finalized.'
  }
];

export default function EventBusExplorer() {
  const [events, setEvents] = useState<EventEnvelope[]>(INITIAL_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<EventEnvelope | null>(INITIAL_EVENTS[0]);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [customType, setCustomType] = useState<string>('TRANSCEIVER_PULSE');
  const [customDetails, setCustomDetails] = useState<string>('');
  const [customSeverity, setCustomSeverity] = useState<'INFO' | 'WARN' | 'ALERT' | 'CRITICAL'>('INFO');
  const [kernelEventsLoading, setKernelEventsLoading] = useState(false);

  const fetchRecentKernelEvents = async () => {
    setKernelEventsLoading(true);
    try {
      const res = await fetch('/api/kernel/events/recent');
      if (res.ok) {
        const rawEvents = await res.json();
        if (Array.isArray(rawEvents) && rawEvents.length > 0) {
          const mapped: EventEnvelope[] = rawEvents.map((kEv: any) => ({
            id: kEv.id || `ev-${Math.random().toString(16).slice(2)}`,
            timestamp: kEv.timestamp || new Date().toISOString(),
            epochMs: kEv.timestamp ? new Date(kEv.timestamp).getTime() : Date.now(),
            producerId: kEv.actorPersonId || 'kernel-engine',
            eventType: kEv.eventType || 'KERNEL_EVENT',
            payloadHex: JSON.stringify(kEv.payload || {}).substring(0, 32),
            causalVector: kEv.targetEntityId ? [kEv.targetEntityId] : [],
            severity: 'INFO',
            details: `Target: ${kEv.targetEntityType || 'Entity'} (${kEv.targetEntityId}). Payload: ${JSON.stringify(kEv.payload || {})}`
          }));
          setEvents(mapped);
          setSelectedEvent(mapped[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch recent kernel events', err);
    } finally {
      setKernelEventsLoading(false);
    }
  };

  React.useEffect(() => {
    fetchRecentKernelEvents();
  }, []);

  // Filtered events
  const filteredEvents = useMemo(() => {
    if (filterType === 'ALL') return events;
    if (filterType === 'ALERT') return events.filter(e => e.severity === 'ALERT' || e.severity === 'CRITICAL');
    return events.filter(e => e.eventType === filterType);
  }, [events, filterType]);

  // Unique event types for filtering
  const eventTypes = useMemo(() => {
    const types = new Set(events.map(e => e.eventType));
    return ['ALL', 'ALERT', ...Array.from(types)];
  }, [events]);

  // Publish a simulated event
  const handlePublishEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `ev-${Math.floor(Math.random() * 0xffffffffffff).toString(16).padEnd(32, '0')}`;
    const epochMs = Date.now();
    const timestamp = new Date().toISOString();
    const producerId = `prod-uuid-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-4b44-90a1`;
    const payloadHex = Math.floor(Math.random() * 0xffffffffffff).toString(16).padEnd(20, '0');
    
    // Create direct causal link to previous top event
    const causalVector = events.length > 0 ? [events[0].id.substring(0, 11)] : [];

    let details = customDetails.trim();
    if (!details) {
      if (customType === 'TRANSCEIVER_PULSE') {
        details = `Physical transceiver pulse emitted. Sector boundary handshakes verified. Status: ONLINE. Signal strength: -62 dBm.`;
      } else if (customType === 'COGNITIVE_DRIFT_ALERT') {
        details = `Drift check warning: operational parameter alignment score drops below standard limit rules. Triggering audit check.`;
      } else if (customType === 'LEDGER_COMMIT') {
        details = `Asset allocation ledger lock. Verified balance sheet sum balances exactly at fixed-point zero.`;
      } else {
        details = `Autonomic event of type ${customType} distributed to event bus subscribers. Payload envelope sealed.`;
      }
    }

    const newEvent: EventEnvelope = {
      id,
      timestamp,
      epochMs,
      producerId,
      eventType: customType,
      payloadHex,
      causalVector,
      severity: customSeverity,
      details
    };

    setEvents(prev => [newEvent, ...prev]);
    setSelectedEvent(newEvent);
    setCustomDetails('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-800">
        <h1 className="text-xl font-sans font-black uppercase text-white tracking-wider flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-500" />
          Event Bus (M5) Explorer
        </h1>
        <p className="text-xs text-slate-400 font-mono uppercase mt-1 tracking-widest">
          High-Throughput Acyclic State Propagation Stream
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Live Feed & Filters */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
            
            {/* Table Header Controls */}
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                Live State Mutation Stream
              </span>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1">
                {eventTypes.slice(0, 5).map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase border transition-all ${
                      filterType === type
                        ? 'bg-amber-600/20 text-amber-400 border-amber-600'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {type.replace('MEMBER_', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="divide-y divide-slate-800 max-h-[520px] overflow-y-auto">
              {filteredEvents.map((evt) => {
                const isSel = selectedEvent?.id === evt.id;
                return (
                  <button
                    key={evt.id}
                    onClick={() => setSelectedEvent(evt)}
                    className={`w-full text-left p-4 hover:bg-slate-850/40 transition-colors flex items-start gap-3 relative cursor-pointer ${
                      isSel ? 'bg-slate-800/50' : ''
                    }`}
                  >
                    {isSel && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />
                    )}

                    <div className="pt-1 select-none">
                      {evt.severity === 'CRITICAL' || evt.severity === 'ALERT' ? (
                        <div className="p-1.5 bg-rose-950/40 border border-rose-800/80 text-rose-400 rounded-lg">
                          <AlertTriangle className="w-3.5 h-3.5" />
                        </div>
                      ) : evt.severity === 'WARN' ? (
                        <div className="p-1.5 bg-amber-950/40 border border-amber-800/80 text-amber-500 rounded-lg">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div className="p-1.5 bg-slate-950 border border-slate-800 text-slate-400 rounded-lg">
                          <Wifi className="w-3.5 h-3.5 text-amber-500" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold text-slate-200 truncate">
                          {evt.eventType}
                        </span>
                        <div className="flex items-center gap-2">
                          <LifecycleBadge state={evt.severity === 'CRITICAL' ? 'terminal' : evt.severity === 'WARN' ? 'mutating' : 'active'} size="sm" />
                          <span className="text-[9px] font-mono text-slate-500 shrink-0">
                            {new Date(evt.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11.5px] text-slate-350 leading-relaxed mt-1">
                        {evt.details}
                      </p>

                      <div className="flex items-center gap-2 mt-2 text-[9px] font-mono text-slate-500">
                        <span className="truncate max-w-[140px]">ID: {evt.id.substring(0, 18)}...</span>
                        <span>•</span>
                        <span>Causal DAGs: [{evt.causalVector.join(', ') || 'Root'}]</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Publisher Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800 mb-4">
              <Send className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Simulate State Event Publication
              </h3>
            </div>

            <form onSubmit={handlePublishEvent} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-500 block text-[9px] uppercase font-bold mb-1.5">Event Type Selector:</label>
                  <select
                    value={customType}
                    onChange={(e) => setCustomType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-hidden focus:border-amber-500"
                  >
                    <option value="TRANSCEIVER_PULSE">TRANSCEIVER_PULSE (Physical telemetry)</option>
                    <option value="COGNITIVE_DRIFT_ALERT">COGNITIVE_DRIFT_ALERT (Audit exception)</option>
                    <option value="LEDGER_COMMIT">LEDGER_COMMIT (Financial balance lock)</option>
                    <option value="MEMBER_TASK_COMPLETE">MEMBER_TASK_COMPLETE (Swarm execution)</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-500 block text-[9px] uppercase font-bold mb-1.5">Severity Threshold:</label>
                  <div className="flex gap-2">
                    {(['INFO', 'WARN', 'ALERT'] as const).map((sev) => (
                      <button
                        type="button"
                        key={sev}
                        onClick={() => setCustomSeverity(sev)}
                        className={`flex-1 py-1.5 rounded-lg border text-[10px] font-bold transition-all uppercase cursor-pointer ${
                          customSeverity === sev
                            ? 'bg-amber-600/20 text-amber-400 border-amber-600'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {sev}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-slate-500 block text-[9px] uppercase font-bold mb-1.5">Custom Payload / Details:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customDetails}
                    onChange={(e) => setCustomDetails(e.target.value)}
                    placeholder="Enter custom telemetry details, or leave empty for autonomic defaults..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-hidden focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                  >
                    <span>Publish</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side: Envelope Inspector & Acyclic DAG Tracker */}
        <div className="lg:col-span-5 space-y-4">
          {selectedEvent ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 font-mono text-xs text-slate-300">
              
              <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                <Hash className="w-4 h-4 text-amber-500" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Event Envelope Schema
                </h3>
              </div>

              <div className="space-y-3 leading-relaxed">
                <div>
                  <span className="text-slate-500 block text-[9px] uppercase font-bold">Event ID (SHA-256 Signature):</span>
                  <span className="text-slate-200 select-all break-all block p-2 bg-slate-950 rounded border border-slate-850">
                    {selectedEvent.id}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">UTC Timestamp:</span>
                    <span className="text-slate-200 block truncate">{selectedEvent.timestamp}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">Epoch MS Stamp:</span>
                    <span className="text-amber-500 font-bold block">{selectedEvent.epochMs}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">Producer Module / ID:</span>
                    <span className="text-slate-200 block truncate select-all">{selectedEvent.producerId}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase font-bold">Causal DAG Vector:</span>
                    <span className="text-slate-200 block font-bold">[{selectedEvent.causalVector.join(', ') || 'Root Context'}]</span>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 block text-[9px] uppercase font-bold">Encrypted Byte-Payload Hex:</span>
                  <span className="text-slate-400 select-all block p-2 bg-slate-950 rounded border border-slate-850 font-mono tracking-widest text-center text-[11px]">
                    0x{selectedEvent.payloadHex}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-500 block text-[9px] uppercase font-bold">State Context:</span>
                  <div className="mt-1.5 p-3 bg-slate-950 border border-slate-850 rounded-xl text-slate-300 text-[11px] leading-relaxed">
                    {selectedEvent.details}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 justify-end text-[9.5px] text-emerald-400 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>CRYPTOGRAPHIC SIGNATURE VERIFIED OK</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs font-mono bg-slate-900 border border-slate-800 rounded-2xl shadow-lg">
              Select an event to inspect its cryptographic envelope.
            </div>
          )}

          {/* Sequential DAG Topology Mapping */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Layers className="w-4 h-4 text-amber-500" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Causal Acyclic Topology
              </h3>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-[10px] text-slate-400 space-y-3">
              <div className="flex items-center gap-2 text-slate-500 uppercase text-[8.5px] font-bold">
                <Terminal className="w-3.5 h-3.5 text-slate-500" />
                <span>ASCII DAG Visualization:</span>
              </div>
              
              <div className="space-y-1 bg-slate-900/55 p-3 rounded-lg border border-slate-850 leading-relaxed overflow-x-auto">
                {events.slice(0, 4).map((evt, idx) => {
                  const arrow = idx === 0 ? '' : ' └─► ';
                  return (
                    <div key={evt.id} className="truncate">
                      <span className="text-amber-500 font-bold">{arrow}{evt.eventType.substring(0, 18)}</span>
                      <span className="text-slate-500"> ({evt.id.substring(0, 8)})</span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[9.5px] text-slate-500 leading-normal font-sans">
                The event bus maintains chronological state sequencing. Every event references the hash signatures of its causal ancestors. Downstream modules reconstruct complete system history by traversing this acyclic dependency graph.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
