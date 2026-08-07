import React, { useState } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { Project, Milestone } from '../types';
import { Calendar, CheckCircle2, Circle, AlertTriangle, Plus, ListTodo, Layers, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ExecutionPlannerProps {
  projects: Project[];
  milestones: Milestone[];
  onUpdateProjects: (updated: Project[]) => void;
  onUpdateMilestones: (updated: Milestone[]) => void;
}

export default function ExecutionPlanner({
  projects,
  milestones,
  onUpdateProjects,
  onUpdateMilestones,
}: ExecutionPlannerProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [newCompletedTask, setNewCompletedTask] = useState('');
  const [newPendingTask, setNewPendingTask] = useState('');
  const [kernelExecutionEntities, setKernelExecutionEntities] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchKernelExecutionData = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const filtered = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Process' || e.primitiveType === 'Project' || e.primitiveType === 'Milestone'
          );
          setKernelExecutionEntities(filtered);
        }
      } catch (err) {
        console.error('Failed to fetch kernel Process + Project + Milestone in ExecutionPlanner', err);
      }
    };
    fetchKernelExecutionData();
  }, []);

  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProjName, setNewProjName] = useState('');
  const [newProjVision, setNewProjVision] = useState('');
  const [newProjPriority, setNewProjPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [newProjTimeline, setNewProjTimeline] = useState('');

  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  const handleToggleTaskToComplete = (index: number) => {
    if (!activeProject) return;
    const pending = [...activeProject.pendingWork];
    const completed = [...activeProject.completedWork];
    const [moved] = pending.splice(index, 1);
    completed.push(moved);

    const updatedProjects = projects.map((p) =>
      p.id === activeProject.id ? { ...p, pendingWork: pending, completedWork: completed } : p
    );
    onUpdateProjects(updatedProjects);
  };

  const handleToggleTaskToPending = (index: number) => {
    if (!activeProject) return;
    const pending = [...activeProject.pendingWork];
    const completed = [...activeProject.completedWork];
    const [moved] = completed.splice(index, 1);
    pending.push(moved);

    const updatedProjects = projects.map((p) =>
      p.id === activeProject.id ? { ...p, pendingWork: pending, completedWork: completed } : p
    );
    onUpdateProjects(updatedProjects);
  };

  const handleAddPendingTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPendingTask.trim() || !activeProject) return;

    const updated = projects.map((p) =>
      p.id === activeProject.id ? { ...p, pendingWork: [...p.pendingWork, newPendingTask.trim()] } : p
    );
    onUpdateProjects(updated);
    setNewPendingTask('');
  };

  const handleAddCompletedTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompletedTask.trim() || !activeProject) return;

    const updated = projects.map((p) =>
      p.id === activeProject.id ? { ...p, completedWork: [...p.completedWork, newCompletedTask.trim()] } : p
    );
    onUpdateProjects(updated);
    setNewCompletedTask('');
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim() || !newProjVision.trim()) return;

    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: newProjName.trim(),
      vision: newProjVision.trim(),
      status: 'planning',
      completedWork: [],
      pendingWork: ['Bootstrap project coordinates', 'Align with Volume 14 specifications'],
      priority: newProjPriority,
      timeline: newProjTimeline || 'TBD',
      risks: ['Initial execution uncertainty'],
      nextActions: ['Map functional subsystem nodes'],
    };

    const updated = [...projects, newProj];
    onUpdateProjects(updated);
    setSelectedProjectId(newProj.id);
    setIsAddingProject(false);

    // Reset fields
    setNewProjName('');
    setNewProjVision('');
    setNewProjPriority('medium');
    setNewProjTimeline('');
  };

  const handleToggleMilestone = (id: string) => {
    const updated = milestones.map((m) => {
      if (m.id === id) {
        const nextStatus: 'completed' | 'ongoing' | 'blocked' = m.status === 'completed' ? 'ongoing' : m.status === 'ongoing' ? 'blocked' : 'completed';
        return { ...m, status: nextStatus };
      }
      return m;
    });
    onUpdateMilestones(updated);
  };

  const getPriorityBadgeColor = (prio: string) => {
    switch (prio) {
      case 'critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'high':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'medium':
        return 'bg-zinc-100 text-zinc-700 border-zinc-200';
      default:
        return 'bg-zinc-50 text-zinc-500 border-zinc-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500';
      case 'ongoing':
        return 'bg-amber-500';
      case 'blocked':
        return 'bg-red-500';
      default:
        return 'bg-zinc-400';
    }
  };

  return (
    <div id="execution-planner" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Projects selection list */}
      <div className="lg:col-span-1 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-sans font-semibold text-sm text-zinc-800">Operational Subsystems</h3>
          <button
            onClick={() => setIsAddingProject(!isAddingProject)}
            className="flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 text-white text-[10px] font-mono px-2 py-1 rounded transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Init Subsystem</span>
          </button>
        </div>

        {isAddingProject ? (
          <form onSubmit={handleCreateProject} className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-semibold text-zinc-700">Initialize New Subsystem</h4>
            <div className="space-y-2">
              <label className="block text-[10px] font-mono text-zinc-500">Subsystem Name</label>
              <input
                type="text"
                required
                value={newProjName}
                onChange={(e) => setNewProjName(e.target.value)}
                placeholder="e.g. AS-AERO Autopilot Controller"
                className="w-full bg-white border border-zinc-200 rounded-md px-2 py-1 text-xs text-zinc-800"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-mono text-zinc-500">Mission Vision</label>
              <textarea
                required
                value={newProjVision}
                onChange={(e) => setNewProjVision(e.target.value)}
                placeholder="Strategic objective and operational parameters..."
                className="w-full bg-white border border-zinc-200 rounded-md px-2 py-1 text-xs text-zinc-800 h-16 resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-mono text-zinc-500">Priority</label>
                <select
                  value={newProjPriority}
                  onChange={(e: any) => setNewProjPriority(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-md p-1 text-xs text-zinc-800"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono text-zinc-500">Timeline</label>
                <input
                  type="text"
                  value={newProjTimeline}
                  onChange={(e) => setNewProjTimeline(e.target.value)}
                  placeholder="e.g. Weeks 10-12"
                  className="w-full bg-white border border-zinc-200 rounded-md px-2 py-1 text-xs text-zinc-800"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingProject(false)}
                className="text-zinc-500 hover:text-zinc-700 text-xs px-2 py-1 font-mono"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs px-3 py-1 rounded font-mono"
              >
                Assemble
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-2">
            {projects.map((proj) => {
              const isSelected = proj.id === selectedProjectId;
              return (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1.5 ${
                    isSelected
                      ? 'border-zinc-950 bg-zinc-900 text-white shadow-xs'
                      : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-semibold tracking-tight">{proj.name}</span>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                      isSelected 
                        ? 'border-zinc-750 bg-zinc-800 text-zinc-300' 
                        : 'border-zinc-200 bg-zinc-50 text-zinc-500'
                    }`}>
                      {proj.timeline}
                    </span>
                  </div>
                  <p className={`text-[11px] leading-relaxed line-clamp-2 ${isSelected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                    {proj.vision}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 text-[10px] font-mono">
                    <LifecycleBadge state={proj.priority === 'critical' ? 'terminal' : proj.priority === 'high' ? 'mutating' : 'declared'} size="sm" />
                    <span className="text-zinc-400">•</span>
                    <span className="text-zinc-400">{proj.pendingWork.length} tasks remaining</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Operational Timeline Ledgers */}
        <div className="border border-zinc-200 bg-white rounded-xl p-4 shadow-xs">
          <div className="flex items-center gap-1.5 mb-3 border-b border-zinc-100 pb-2">
            <Calendar className="w-4 h-4 text-zinc-600" />
            <h4 className="font-sans font-semibold text-xs text-zinc-800">Version Ledgers (Vol 15)</h4>
          </div>
          <div className="space-y-3.5">
            {milestones.map((m) => (
              <div key={m.id} className="flex items-start gap-2.5">
                <button
                  onClick={() => handleToggleMilestone(m.id)}
                  className="mt-0.5 flex-shrink-0"
                >
                  <span className={`flex h-2.5 w-2.5 rounded-full ${getStatusColor(m.status)}`} />
                </button>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold text-zinc-800">{m.title}</span>
                    <span className="text-[9px] font-mono text-zinc-400 bg-zinc-100 px-1 rounded">{m.date}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-normal">{m.details}</p>
                  <div className="text-[8px] font-mono text-zinc-400 uppercase">STATUS: {m.status} • CLICK TO ROTATE</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Task board details for selected project */}
      {activeProject && (
        <div className="lg:col-span-2 space-y-4">
          <div className="border border-zinc-200 bg-white rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-zinc-100 pb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Selected Subsystem</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getPriorityBadgeColor(activeProject.priority)}`}>
                  {activeProject.priority.toUpperCase()} PRIORITY
                </span>
              </div>
              <h2 className="font-sans font-bold text-base text-zinc-900">{activeProject.name}</h2>
              <p className="text-xs text-zinc-500 leading-relaxed mt-2 italic bg-zinc-50 p-2.5 rounded-lg border border-zinc-150">
                "{activeProject.vision}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Risks and Parameters */}
              <div className="space-y-2 bg-zinc-50 p-3 rounded-lg border border-zinc-150">
                <div className="flex items-center gap-1 text-zinc-700">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono font-bold uppercase">Critical Safety Risks</span>
                </div>
                <ul className="list-disc pl-4 space-y-1">
                  {activeProject.risks.map((risk, idx) => (
                    <li key={idx} className="text-[11px] text-zinc-600 leading-normal">{risk}</li>
                  ))}
                </ul>
              </div>

              {/* Next Actions & Milestones */}
              <div className="space-y-2 bg-zinc-50 p-3 rounded-lg border border-zinc-150">
                <div className="flex items-center gap-1 text-zinc-700">
                  <Layers className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono font-bold uppercase">Immediate Directives</span>
                </div>
                <ul className="list-decimal pl-4 space-y-1">
                  {activeProject.nextActions.map((act, idx) => (
                    <li key={idx} className="text-[11px] text-zinc-600 leading-normal font-medium">{act}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Structured Tasks Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Active / Pending Tasks */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <ListTodo className="w-4 h-4 text-zinc-500" />
                    <span className="text-xs font-semibold text-zinc-800">Pending Execution</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">{activeProject.pendingWork.length} left</span>
                </div>

                <div className="space-y-2 h-44 overflow-y-auto pr-1">
                  {activeProject.pendingWork.length === 0 ? (
                    <p className="text-[11px] text-zinc-400 italic">No remaining pending tasks. Zero-fault coordinates.</p>
                  ) : (
                    activeProject.pendingWork.map((task, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleToggleTaskToComplete(idx)}
                        className="w-full text-left bg-white hover:bg-zinc-50 border border-zinc-200 p-2.5 rounded-lg flex items-start gap-2.5 group transition-colors shadow-2xs"
                      >
                        <Circle className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0 group-hover:text-amber-500" />
                        <span className="text-[11px] text-zinc-700 leading-tight group-hover:text-zinc-950">{task}</span>
                      </button>
                    ))
                  )}
                </div>

                {/* Add pending task form */}
                <form onSubmit={handleAddPendingTask} className="flex gap-2">
                  <input
                    type="text"
                    value={newPendingTask}
                    onChange={(e) => setNewPendingTask(e.target.value)}
                    placeholder="Log new execution task..."
                    className="flex-1 bg-zinc-50 border border-zinc-200 rounded-md px-2.5 py-1 text-xs text-zinc-800 focus:outline-hidden focus:border-zinc-800 focus:bg-white transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!newPendingTask.trim()}
                    className="bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-white p-1 rounded-md transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Completed Tasks Log */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-semibold text-zinc-800">Completed Works Ledger</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">{activeProject.completedWork.length} logged</span>
                </div>

                <div className="space-y-2 h-44 overflow-y-auto pr-1">
                  {activeProject.completedWork.length === 0 ? (
                    <p className="text-[11px] text-zinc-400 italic">No tasks logged in history ledger.</p>
                  ) : (
                    activeProject.completedWork.map((task, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleToggleTaskToPending(idx)}
                        className="w-full text-left bg-zinc-50 hover:bg-zinc-100 border border-zinc-150 p-2.5 rounded-lg flex items-start gap-2.5 group transition-colors"
                      >
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-[11px] text-zinc-500 line-through leading-tight">{task}</span>
                      </button>
                    ))
                  )}
                </div>

                {/* Add completed task form */}
                <form onSubmit={handleAddCompletedTask} className="flex gap-2">
                  <input
                    type="text"
                    value={newCompletedTask}
                    onChange={(e) => setNewCompletedTask(e.target.value)}
                    placeholder="Log historical completed work..."
                    className="flex-1 bg-zinc-50 border border-zinc-200 rounded-md px-2.5 py-1 text-xs text-zinc-800 focus:outline-hidden focus:border-zinc-800 focus:bg-white transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!newCompletedTask.trim()}
                    className="bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-white p-1 rounded-md transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
