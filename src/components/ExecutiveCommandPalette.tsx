import React, { useState, useEffect, useRef } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Search, 
  Command, 
  X, 
  Terminal, 
  Activity, 
  Brain, 
  Network, 
  FileText, 
  ShieldCheck, 
  Zap, 
  Database, 
  Users, 
  Scale, 
  Play, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onRunEocCycle?: () => void;
  onTriggerPipeline?: () => void;
}

export default function ExecutiveCommandPalette({ 
  isOpen, 
  onClose,
  onRunEocCycle,
  onTriggerPipeline
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [kernelEntities, setKernelEntities] = useState<any[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch kernel entities for search targets
  useEffect(() => {
    const fetchKernelSearchTargets = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          setKernelEntities(Array.isArray(entities) ? entities : []);
        }
      } catch (err) {
        console.error('Failed to fetch kernel entities in ExecutiveCommandPalette', err);
      }
    };
    if (isOpen) {
      fetchKernelSearchTargets();
    }
  }, [isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Command palette items
  const navigationItems = [
    { id: 'nav-dashboard', title: 'Executive Command Center', category: 'Navigation', icon: Activity, path: '/' },
    { id: 'nav-eoc', title: 'Executive Operating Cycle (EOC 14-Stage)', category: 'Navigation', icon: Zap, path: '/eoc' },
    { id: 'nav-graph', title: 'Knowledge Graph Studio', category: 'Navigation', icon: Network, path: '/graph' },
    { id: 'nav-decisions', title: 'Decision Intelligence Studio', category: 'Navigation', icon: Brain, path: '/decisions' },
    { id: 'nav-planning', title: 'Planning Studio & Pipelines', category: 'Navigation', icon: Layers, path: '/planning' },
    { id: 'nav-learning', title: 'Learning Center & Pattern Intelligence', category: 'Navigation', icon: Sparkles, path: '/learning' },
    { id: 'nav-approvals', title: 'Approval Center & Governance', category: 'Navigation', icon: ShieldCheck, path: '/approvals' },
    { id: 'nav-briefing', title: 'Executive Briefing & Priority Alerts', category: 'Navigation', icon: FileText, path: '/briefing' },
    { id: 'nav-execution', title: 'Execution Center & Event Ledger', category: 'Navigation', icon: Terminal, path: '/execution' },
    { id: 'nav-memory', title: 'Institutional Memory & Timelines', category: 'Navigation', icon: Database, path: '/memory' },
    { id: 'nav-twin', title: 'Digital Twin & Horizon Telemetry', category: 'Navigation', icon: Activity, path: '/twin' },
    { id: 'nav-orgs', title: 'Organization Explorer & Enclaves', category: 'Navigation', icon: Users, path: '/orgs' },
    { id: 'nav-constitution', title: 'Constitution Engine & K-INV Invariants', category: 'Navigation', icon: Scale, path: '/constitution' },
    { id: 'nav-kernel', title: 'Kernel Inspector & Primitive Browser', category: 'Navigation', icon: Database, path: '/kernel' },
  ];

  const actionItems = [
    { 
      id: 'act-eoc', 
      title: 'Run Executive Operating Cycle (EOC)', 
      category: 'System Action', 
      icon: Play, 
      action: () => {
        if (onRunEocCycle) onRunEocCycle();
        navigate('/eoc');
      }
    },
    { 
      id: 'act-pipeline', 
      title: 'Trigger Autonomous Intelligence Pipeline', 
      category: 'System Action', 
      icon: Zap, 
      action: () => {
        if (onTriggerPipeline) onTriggerPipeline();
        navigate('/eoc');
      }
    },
    {
      id: 'act-memory-search',
      title: 'Search Institutional Memory',
      category: 'System Action',
      icon: Search,
      action: () => navigate('/memory')
    }
  ];

  // Dynamic entity search via memory endpoint
  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/braqmind/memory/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          const matches = (data.matches || []).slice(0, 5).map((m: any) => ({
            id: `entity-${m.id}`,
            title: `${m.name || m.title || m.id} (${m.primitiveType || 'Entity'})`,
            category: 'Kernel Memory',
            icon: Database,
            path: `/kernel?id=${m.id}`
          }));
          setSearchResults(matches);
        }
      } catch (err) {
        console.error('Search failed', err);
      } finally {
        setIsSearching(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  // Combined list based on filter
  const filteredNav = navigationItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredActions = actionItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const allItems = [...filteredActions, ...searchResults, ...filteredNav];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, allItems.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + allItems.length) % Math.max(1, allItems.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = allItems[selectedIndex];
        if (selected) {
          if (selected.action) {
            selected.action();
          } else if (selected.path) {
            navigate(selected.path);
          }
          onClose();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, allItems, navigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md">
      <div 
        className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-slate-800 bg-slate-900/90">
          <Search className="w-5 h-5 text-cyan-400 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search entities, patterns, workflows..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          {isSearching && <span className="text-xs text-cyan-400 font-mono mr-2 animate-pulse">Searching...</span>}
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {allItems.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 font-mono">
              No matching commands or entities found for &quot;{query}&quot;
            </div>
          ) : (
            allItems.map((item, idx) => {
              const Icon = item.icon || Activity;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id || idx}
                  onClick={() => {
                    if (item.action) {
                      item.action();
                    } else if (item.path) {
                      navigate(item.path);
                    }
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-cyan-500/15 text-white border border-cyan-500/30 font-medium' 
                      : 'text-slate-300 hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-md ${isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold">{item.title}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{item.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isSelected && <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-300">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-300">↵</kbd> Select</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-slate-300">ESC</kbd> Close</span>
          </div>
          <span className="text-cyan-400/80 font-bold">BraqMind Command OS</span>
        </div>
      </div>
    </div>
  );
}
