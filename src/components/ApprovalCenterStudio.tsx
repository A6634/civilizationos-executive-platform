import React, { useState, useEffect } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { 
  ShieldCheck, 
  UserCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCcw, 
  AlertTriangle,
  FileCheck,
  Send,
  Lock,
  Layers
} from 'lucide-react';

export default function ApprovalCenterStudio() {
  const [approvals, setApprovals] = useState<any[]>([]);
  const [kernelDecisions, setKernelDecisions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedApproval, setSelectedApproval] = useState<any | null>(null);

  // Signoff modal / form state
  const [selectedRole, setSelectedRole] = useState<string>('CEO');
  const [actorPersonId, setActorPersonId] = useState<string>('usr-ceo-ali');
  const [signoffStatus, setSignoffStatus] = useState<'APPROVED' | 'REJECTED'>('APPROVED');
  const [comments, setComments] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const fetchApprovals = async () => {
    setLoading(true);
    try {
      const [apprRes, kernelRes] = await Promise.all([
        fetch('/api/braqmind/approvals'),
        fetch('/api/kernel/entities')
      ]);

      if (apprRes.ok) {
        const data = await apprRes.json();
        setApprovals(data || []);
        if (data && data.length > 0) {
          setSelectedApproval(data[0]);
        }
      }

      if (kernelRes.ok) {
        const entities = await kernelRes.json();
        const decisions = (Array.isArray(entities) ? entities : []).filter(
          (e: any) => e.primitiveType === 'Decision'
        );
        setKernelDecisions(decisions);
      }
    } catch (err) {
      console.error('Failed to load approvals or kernel decisions', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, []);

  const handleSignoffSubmit = async () => {
    if (!selectedApproval?.approvalId || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/braqmind/approvals/${selectedApproval.approvalId}/signoff`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          status: signoffStatus,
          actorPersonId: actorPersonId,
          comments: comments || 'Signed off via Executive Governance Portal'
        })
      });

      if (res.ok) {
        const updated = await res.json();
        setSelectedApproval(updated);
        await fetchApprovals();
        setComments('');
      }
    } catch (err) {
      console.error('Signoff submission error', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 font-sans text-slate-100 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h1 className="text-lg font-black tracking-wide uppercase text-white">
              Approval Center & Human Governance
            </h1>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold">
              Multi-Role Ratification
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Enforce Human-in-the-Loop governance thresholds (CEO, CFO, Legal, CSO) for high-impact capacity adjustments and contract mutations.
          </p>
        </div>

        <button
          onClick={fetchApprovals}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2"
        >
          <RotateCcw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
          Refresh Governance Queue
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Approvals Queue */}
        <div className="lg:col-span-2 p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-cyan-400" />
              Governance Approvals Queue ({approvals.length})
            </h2>
            <span className="text-[10px] font-mono text-slate-400">Multi-Role Signoff Thresholds</span>
          </div>

          <DataGuard
            loading={loading}
            empty={approvals.length === 0}
            emptyTitle="No Approvals Pending"
            emptyDescription="No governance approvals in queue."
            onRetry={fetchApprovals}
          >
            <div className="space-y-3">
              {approvals.map((appr, idx) => (
                <div 
                  key={appr.approvalId || idx}
                  onClick={() => setSelectedApproval(appr)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedApproval?.approvalId === appr.approvalId 
                      ? 'bg-cyan-500/10 border-cyan-500/50 shadow-md' 
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-cyan-400">{appr.targetEntityId}</span>
                      <h3 className="text-xs font-bold text-white mt-0.5">{appr.actionDescription || `Approval Request ${appr.approvalId}`}</h3>
                    </div>
                    <LifecycleBadge state={appr.status === 'APPROVED' ? 'active' : 'mutating'} size="sm" />
                  </div>

                  <div className="text-[11px] font-mono text-slate-300 mb-2">
                    Required Roles: <span className="text-white font-bold">{appr.requiredRoles?.join(', ') || 'CEO, CFO, Legal'}</span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800/60">
                    <span>Approval ID: {appr.approvalId}</span>
                    <span>Created: {new Date(appr.createdAt || Date.now()).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </DataGuard>
        </div>

        {/* Selected Approval Signoff Console */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-cyan-400" />
            Executive Signoff Console
          </h2>

          {selectedApproval ? (
            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
                <div className="text-[10px] text-cyan-400 font-bold uppercase">Approval ID</div>
                <div className="text-white font-bold">{selectedApproval.approvalId}</div>
                <div className="text-[10px] text-slate-400 uppercase pt-1">Target Entity</div>
                <div className="text-slate-200">{selectedApproval.targetEntityId}</div>
              </div>

              {/* Signatures record */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase text-slate-400">Current Signatures ({selectedApproval.signatures?.length || 0})</div>
                <div className="space-y-1">
                  {(selectedApproval.signatures || []).map((sig: any, i: number) => (
                    <div key={i} className="p-2 bg-slate-950/60 border border-slate-800 rounded flex items-center justify-between text-[10px]">
                      <div>
                        <span className="text-emerald-400 font-bold mr-1">{sig.role}:</span>
                        <span className="text-slate-300">{sig.actorPersonId}</span>
                      </div>
                      <span className="text-slate-500">{new Date(sig.timestamp).toLocaleTimeString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Signoff Form */}
              <div className="p-3 bg-slate-950/90 border border-slate-800 rounded-lg space-y-3 pt-3">
                <div className="text-[10px] font-bold uppercase text-cyan-400">Record Executive Signoff</div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase text-slate-400">Governance Role</label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white text-xs p-1.5 rounded focus:outline-none focus:border-cyan-500"
                  >
                    <option value="CEO">Chief Executive Officer (CEO)</option>
                    <option value="CFO">Chief Financial Officer (CFO)</option>
                    <option value="CLO">Chief Legal Officer (CLO)</option>
                    <option value="CSO">Chief Strategy Officer (CSO)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase text-slate-400">Actor Person ID</label>
                  <input
                    type="text"
                    value={actorPersonId}
                    onChange={(e) => setActorPersonId(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white text-xs p-1.5 rounded focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase text-slate-400">Comments</label>
                  <textarea
                    rows={2}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Enter governance signoff notes..."
                    className="w-full bg-slate-900 border border-slate-700 text-white text-xs p-1.5 rounded focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  onClick={handleSignoffSubmit}
                  disabled={submitting}
                  className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded shadow flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? 'Submitting Signoff...' : 'Submit Governance Signoff'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono text-slate-500">
              Select an approval request from queue
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
