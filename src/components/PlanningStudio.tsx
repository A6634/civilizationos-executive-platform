import React, { useState } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  Layers, 
  Kanban, 
  Calendar, 
  GitBranch, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Plus, 
  TrendingUp, 
  Search, 
  Filter, 
  Zap, 
  ArrowRight, 
  Flag,
  ListTodo,
  Check,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, Milestone } from '../types';

interface PlanningStudioProps {
  projects: Project[];
  milestones: Milestone[];
  onUpdateProjects?: (updated: Project[]) => void;
  onUpdateMilestones?: (updated: Milestone[]) => void;
}

export default function PlanningStudio({
  projects,
  milestones,
  onUpdateProjects,
  onUpdateMilestones,
}: PlanningStudioProps) {
  const [activeTab, setActiveTab] = useState<'kanban' | 'timeline' | 'dependencies' | 'milestones'>('kanban');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [criticalPathOnly, setCriticalPathOnly] = useState(false);
  const [kernelPlanningEntities, setKernelPlanningEntities] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchKernelPlanningData = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const filtered = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Project' || e.primitiveType === 'Milestone' || e.primitiveType === 'Objective'
          );
          setKernelPlanningEntities(filtered);
        }
      } catch (err) {
        console.error('Failed to fetch kernel Project + Milestone + Objective in PlanningStudio', err);
      }
    };
    fetchKernelPlanningData();
  }, []);

  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  // Helper calculation for overall completion
  const totalTasks = (activeProject?.completedWork.length || 0) + (activeProject?.pendingWork.length || 0);
  const completedCount = activeProject?.completedWork.length || 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  // State mutation helpers
  const handleTaskMoveToComplete = (index: number) => {
    if (!activeProject || !onUpdateProjects) return;
    const pending = [...activeProject.pendingWork];
    const completed = [...activeProject.completedWork];
    const [moved] = pending.splice(index, 1);
    completed.push(moved);

    const updated = projects.map((p) =>
      p.id === activeProject.id ? { ...p, pendingWork: pending, completedWork: completed } : p
    );
    onUpdateProjects(updated);
  };

  const handleTaskMoveToPending = (index: number) => {
    if (!activeProject || !onUpdateProjects) return;
    const pending = [...activeProject.pendingWork];
    const completed = [...activeProject.completedWork];
    const [moved] = completed.splice(index, 1);
    pending.push(moved);

    const updated = projects.map((p) =>
      p.id === activeProject.id ? { ...p, pendingWork: pending, completedWork: completed } : p
    );
    onUpdateProjects(updated);
  };

  const handleToggleMilestone = (id: string) => {
    if (!onUpdateMilestones) return;
    const updated = milestones.map((m) => {
      if (m.id === id) {
        const nextStatus: 'completed' | 'ongoing' | 'blocked' = 
          m.status === 'completed' ? 'ongoing' : m.status === 'ongoing' ? 'blocked' : 'completed';
        return { ...m, status: nextStatus };
      }
      return m;
    });
    onUpdateMilestones(updated);
  };

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
              <Layers className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Executive Planning Studio
            </h1>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold">
              Subsystem Execution Planner
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Multi-view operational planner featuring Kanban, Gantt timeline, dependency graph, and critical path analysis.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          <button
            onClick={() => setActiveTab('kanban')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'kanban'
                ? 'bg-cyan-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Kanban className="w-3.5 h-3.5" />
            <span>Kanban</span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'timeline'
                ? 'bg-cyan-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Gantt Timeline</span>
          </button>

          <button
            onClick={() => setActiveTab('dependencies')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'dependencies'
                ? 'bg-cyan-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Dependencies</span>
          </button>

          <button
            onClick={() => setActiveTab('milestones')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'milestones'
                ? 'bg-cyan-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Milestones</span>
          </button>
        </div>
      </div>

      {/* Subsystem & Progress Selector Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
          {projects.map((proj) => {
            const isSelected = proj.id === selectedProjectId;
            return (
              <button
                key={proj.id}
                onClick={() => setSelectedProjectId(proj.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all border flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span>{proj.name}</span>
                <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                  isSelected ? 'bg-cyan-500/30 text-cyan-200' : 'bg-slate-800 text-slate-400'
                }`}>
                  {proj.timeline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Project Overall Progress Card */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Subsystem Progress</div>
            <div className="text-base font-black text-white font-mono">{progressPercent}% Completed</div>
          </div>
          <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tab View Contents */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: KANBAN VIEW */}
        {activeTab === 'kanban' && (
          <motion.div
            key="kanban"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Column 1: Pending Execution */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Pending Execution ({activeProject?.pendingWork.length || 0})
                </span>
                <span className="text-[10px] font-mono text-slate-500">BACKLOG</span>
              </div>

              <div className="space-y-2.5">
                {activeProject?.pendingWork.map((task, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-lg text-xs transition-all flex flex-col gap-2 group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-200 font-medium leading-relaxed">{task}</span>
                      <span className="px-1.5 py-0.2 bg-amber-500/10 text-amber-300 font-mono text-[9px] font-bold rounded shrink-0 border border-amber-500/20">
                        PENDING
                      </span>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-800/80">
                      <span className="text-[9.5px] font-mono text-slate-500">Critical Path Node</span>
                      <button
                        onClick={() => handleTaskMoveToComplete(idx)}
                        className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold cursor-pointer"
                      >
                        <span>Mark Complete</span>
                        <Check className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}

                {(!activeProject?.pendingWork || activeProject.pendingWork.length === 0) && (
                  <div className="p-6 text-center text-slate-500 text-xs italic bg-slate-950/50 rounded-lg border border-dashed border-slate-800">
                    No pending tasks in backlog.
                  </div>
                )}
              </div>
            </div>

            {/* Column 2: Active / In Progress */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> Active Subsystem Next Actions ({activeProject?.nextActions.length || 0})
                </span>
                <span className="text-[10px] font-mono text-slate-500">IN PROGRESS</span>
              </div>

              <div className="space-y-2.5">
                {activeProject?.nextActions.map((action, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-950 border border-cyan-500/30 rounded-lg text-xs shadow-md space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-white font-semibold leading-relaxed">{action}</span>
                      <span className="px-1.5 py-0.2 bg-cyan-500/20 text-cyan-300 font-mono text-[9px] font-bold rounded shrink-0 border border-cyan-500/30 animate-pulse">
                        RUNNING
                      </span>
                    </div>

                    <div className="text-[10px] text-slate-400 font-mono bg-slate-900 p-2 rounded border border-slate-800">
                      Target Timeline: {activeProject.timeline}
                    </div>
                  </div>
                ))}

                {/* Subsystem Risk Cards */}
                {activeProject?.risks.map((risk, idx) => (
                  <div
                    key={`risk-${idx}`}
                    className="p-3 bg-red-950/30 border border-red-500/30 rounded-lg text-xs space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5 text-red-400 font-mono text-[10px] font-bold uppercase">
                      <AlertTriangle className="w-3.5 h-3.5" /> Subsystem Risk Node
                    </div>
                    <p className="text-red-200 text-xs">{risk}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Completed Work */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Verified Completed ({activeProject?.completedWork.length || 0})
                </span>
                <span className="text-[10px] font-mono text-slate-500">DONE</span>
              </div>

              <div className="space-y-2.5">
                {activeProject?.completedWork.map((task, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs flex flex-col gap-2 opacity-90"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-300 line-through leading-relaxed">{task}</span>
                      <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold rounded shrink-0 border border-emerald-500/30">
                        ✓ VERIFIED
                      </span>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => handleTaskMoveToPending(idx)}
                        className="text-[9.5px] font-mono text-slate-400 hover:text-amber-400 cursor-pointer"
                      >
                        Re-open Task
                      </button>
                    </div>
                  </div>
                ))}

                {(!activeProject?.completedWork || activeProject.completedWork.length === 0) && (
                  <div className="p-6 text-center text-slate-500 text-xs italic bg-slate-950/50 rounded-lg border border-dashed border-slate-800">
                    No verified tasks in completed column yet.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: GANTT TIMELINE VIEW */}
        {activeTab === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">Gantt Timeline Schedule</h3>
                <p className="text-[10px] font-mono text-slate-400 mt-0.5">Subsystem execution phases mapped across operational quarters</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCriticalPathOnly(!criticalPathOnly)}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                    criticalPathOnly 
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300' 
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  {criticalPathOnly ? '★ Critical Path Only' : 'Show All Paths'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        proj.priority === 'critical' ? 'bg-red-400' : proj.priority === 'high' ? 'bg-amber-400' : 'bg-cyan-400'
                      }`} />
                      {proj.name}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{proj.timeline}</span>
                  </div>

                  {/* Gantt Bar Visualization */}
                  <div className="relative h-6 bg-slate-900 rounded-lg overflow-hidden border border-slate-800 flex items-center px-2">
                    <div 
                      className={`h-4 rounded font-mono text-[9px] font-bold text-slate-950 flex items-center justify-center transition-all ${
                        proj.priority === 'critical' 
                          ? 'bg-gradient-to-r from-red-500 to-amber-400' 
                          : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                      }`}
                      style={{ width: `${Math.max(25, (proj.completedWork.length / Math.max(1, proj.completedWork.length + proj.pendingWork.length)) * 100)}%` }}
                    >
                      Phase Active
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 3: DEPENDENCY GRAPH */}
        {activeTab === 'dependencies' && (
          <motion.div
            key="dependencies"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5"
          >
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Subsystem Dependency Matrix</h3>
              <p className="text-[10px] font-mono text-slate-400 mt-0.5">Critical path dependency flow between operational nodes</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((proj) => (
                <div key={proj.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 font-mono">{proj.name}</span>
                    <span className="text-[9px] font-mono bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded">
                      PRIO: {proj.priority.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed">{proj.vision}</p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-800">
                    <div className="text-[9.5px] font-mono text-slate-500 uppercase font-bold">Depends On:</div>
                    <div className="flex flex-wrap gap-1">
                      <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[10px] font-mono">
                        Kernel Data Mesh
                      </span>
                      <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[10px] font-mono">
                        V0 Architecture Rules
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 4: MILESTONE TRACKER */}
        {activeTab === 'milestones' && (
          <motion.div
            key="milestones"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
          >
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Institutional Milestone Tracker</h3>
              <p className="text-[10px] font-mono text-slate-400 mt-0.5">Strategic milestones across AS Group operations</p>
            </div>

            <div className="space-y-3">
              {milestones.map((ms) => (
                <div
                  key={ms.id}
                  onClick={() => handleToggleMilestone(ms.id)}
                  className="p-4 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center justify-between gap-4 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg border ${
                      ms.status === 'completed'
                        ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
                        : ms.status === 'ongoing'
                        ? 'bg-amber-500/20 border-amber-500/30 text-amber-400'
                        : 'bg-red-500/20 border-red-500/30 text-red-400'
                    }`}>
                      <Flag className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{ms.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{ms.details || ms.version}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-slate-500">{ms.date}</span>
                    <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase border ${
                      ms.status === 'completed'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : ms.status === 'ongoing'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}>
                      {ms.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
