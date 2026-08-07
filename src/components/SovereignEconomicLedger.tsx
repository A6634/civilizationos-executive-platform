import React, { useState } from 'react';
import LifecycleBadge from './common/LifecycleBadge';
import { DataGuard } from './common/AsyncState';
import { useNavigation } from '../context/NavigationContext';
import { 
  Coins, 
  ArrowDownLeft, 
  ArrowUpRight, 
  Send, 
  Key, 
  Database, 
  Zap, 
  Search, 
  X, 
  Lock, 
  Activity, 
  Cpu, 
  FileSpreadsheet,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

interface Actor {
  id: string;
  name: string;
  role: string;
  bqmBalance: number;
  gasQuota: number;
  avatar: string;
}

export default function SovereignEconomicLedger() {
  const { navigateTo } = useNavigation();
  const [actors, setActors] = useState<Actor[]>([
    { id: 'ACT-CEO', name: 'Sovereign-CEO', role: 'Executive Orchestrator', bqmBalance: 1250000, gasQuota: 100, avatar: 'CEO' },
    { id: 'ACT-CTO', name: 'Sovereign-CTO', role: 'Systems Engineer', bqmBalance: 450000, gasQuota: 95, avatar: 'CTO' },
    { id: 'ACT-CISO', name: 'Sovereign-CISO', role: 'Security & Compiler Guard', bqmBalance: 250000, gasQuota: 80, avatar: 'CISO' },
    { id: 'ACT-CFO', name: 'Sovereign-CFO', role: 'Financial Auditor', bqmBalance: 840000, gasQuota: 90, avatar: 'CFO' },
    { id: 'ACT-CKO', name: 'Sovereign-CKO', role: 'Institutional Memory', bqmBalance: 180000, gasQuota: 85, avatar: 'CKO' },
    { id: 'ACT-CLO', name: 'Sovereign-CLO', role: 'Constitution Auditor', bqmBalance: 320000, gasQuota: 75, avatar: 'CLO' }
  ]);

  const [transactions, setTransactions] = useState([
    { id: 'TX-901', from: 'Sovereign-CEO', to: 'Sovereign-CTO', type: 'BQM', amount: 50000, hash: 'sha256-4bb2f1a9', date: '2026-07-19 14:15:22', status: 'COMMITTED' },
    { id: 'TX-902', from: 'Sovereign-CFO', to: 'Sovereign-CISO', type: 'Gas', amount: 25, hash: 'sha256-9ac32e8f', date: '2026-07-19 13:42:10', status: 'COMMITTED' },
    { id: 'TX-903', from: 'Sovereign-CTO', to: 'Sovereign-CKO', type: 'BQM', amount: 15000, hash: 'sha256-f83ab21e', date: '2026-07-19 12:11:05', status: 'COMMITTED' },
    { id: 'TX-904', from: 'Sovereign-CEO', to: 'Sovereign-CLO', type: 'Gas', amount: 40, hash: 'sha256-bc92d192', date: '2026-07-19 10:05:54', status: 'COMMITTED' }
  ]);

  const [sender, setSender] = useState('Sovereign-CEO');
  const [recipient, setRecipient] = useState('Sovereign-CTO');
  const [transferType, setTransferType] = useState<'BQM' | 'Gas'>('BQM');
  const [amount, setAmount] = useState(10000);
  const [isSigning, setIsSigning] = useState(false);
  const [signMessage, setSignMessage] = useState<string | null>(null);
  const [kernelEconomicPrimitives, setKernelEconomicPrimitives] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchKernelLedger = async () => {
      try {
        const res = await fetch('/api/kernel/entities');
        if (res.ok) {
          const entities = await res.json();
          const eco = (Array.isArray(entities) ? entities : []).filter(
            (e: any) => e.primitiveType === 'Asset' || e.primitiveType === 'Contract' || e.primitiveType === 'Resource'
          );
          setKernelEconomicPrimitives(eco);
        }
      } catch (err) {
        console.error('Failed to fetch kernel economic primitives', err);
      }
    };
    fetchKernelLedger();
  }, []);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (sender === recipient) return;
    if (amount <= 0) return;

    setIsSigning(true);
    setSignMessage('Generating SHA-256 state mutation challenge...');

    setTimeout(() => {
      setSignMessage('Signing with airgapped enclave key...');
      
      setTimeout(() => {
        // Update actor balances
        setActors(prev => prev.map(actor => {
          if (actor.name === sender) {
            return {
              ...actor,
              bqmBalance: transferType === 'BQM' ? actor.bqmBalance - amount : actor.bqmBalance,
              gasQuota: transferType === 'Gas' ? actor.gasQuota - amount : actor.gasQuota
            };
          }
          if (actor.name === recipient) {
            return {
              ...actor,
              bqmBalance: transferType === 'BQM' ? actor.bqmBalance + amount : actor.bqmBalance,
              gasQuota: transferType === 'Gas' ? actor.gasQuota + amount : actor.gasQuota
            };
          }
          return actor;
        }));

        // Generate mock hash
        const mockHash = `sha256-${Math.random().toString(36).substring(2, 10)}`;
        const newTx = {
          id: `TX-${Math.floor(Math.random() * 900) + 100}`,
          from: sender,
          to: recipient,
          type: transferType,
          amount: amount,
          hash: mockHash,
          date: new Date().toISOString().replace('T', ' ').substring(0, 19),
          status: 'COMMITTED'
        };

        setTransactions(prev => [newTx, ...prev]);
        setIsSigning(false);
        setSignMessage(null);
      }, 1000);
    }, 1000);
  };

  const totalBqmSupply = actors.reduce((sum, a) => sum + a.bqmBalance, 0);

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Sovereign Header Card */}
      <div className="p-5 rounded-2xl bg-zinc-950 text-white border border-zinc-800 shadow-[0_0_15px_rgba(59,130,246,0.05)] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                §9 CANONICAL ECONOMIC LAYER
              </span>
              <span className="bg-emerald-400/10 text-emerald-400 border border-emerald-400/30 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                ZERO DRIFT LEDGER
              </span>
            </div>
            <h1 className="text-base font-sans font-black text-white mt-2 tracking-tight uppercase flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-500 animate-pulse" />
              <span>Sovereign Economic Ledger & Balances</span>
            </h1>
            <p className="text-xs text-zinc-400 leading-normal max-w-xl mt-1">
              Provides deterministic verification of agent resource credits, gas allocations, and BQM utility tokens distributed across the AS Group decentralized operations node.
            </p>
          </div>
          
          <div className="flex items-baseline gap-1.5 bg-zinc-900 border border-zinc-800 p-4 rounded-xl shrink-0">
            <span className="text-[10px] font-mono text-zinc-500 uppercase block">Total Minted BQM:</span>
            <span className="text-lg font-mono font-black text-amber-400">{(totalBqmSupply / 1000000).toFixed(2)}M</span>
          </div>
        </div>
      </div>

      {/* Grid of Multi-Agent Actors */}
      <div>
        <h2 className="text-xs font-sans font-bold text-zinc-800 uppercase tracking-wider mb-3">
          Distributed Actor Ledger Balances
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {actors.map((actor) => (
            <div key={actor.id} className="bg-white border border-zinc-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between hover:border-zinc-800 transition-colors">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-zinc-100 text-zinc-700 text-[8.5px] font-mono font-bold px-1.5 py-0.2 rounded uppercase">
                    {actor.avatar}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[8px] font-mono text-zinc-400 font-bold">LIVE</span>
                  </div>
                </div>
                <h3 className="font-sans font-black text-xs uppercase text-zinc-950 truncate">
                  {actor.name}
                </h3>
                <p className="text-[9.5px] font-sans text-zinc-500 truncate leading-snug">
                  {actor.role}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-zinc-100 space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-[8px] font-mono text-zinc-400 uppercase">BQM BAL</span>
                  <span className="text-xs font-mono font-bold text-zinc-900">
                    {actor.bqmBalance.toLocaleString()}
                  </span>
                </div>
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-[8px] font-mono text-zinc-400 uppercase">GAS ACCORD</span>
                    <span className="text-[9.5px] font-mono font-bold text-zinc-900">
                      {actor.gasQuota}%
                    </span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-400 rounded-full" 
                      style={{ width: `${actor.gasQuota}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main ledger controls & ledger history */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* LEFT COLUMN: RESOURCE TRANSFER ENGINE */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-zinc-100 pb-3 mb-4">
              <Key className="w-4 h-4 text-zinc-700" />
              <h3 className="text-xs font-bold font-sans uppercase tracking-wider text-zinc-800">
                Cryptographic Transfer Gateway
              </h3>
            </div>

            <p className="text-[11.5px] text-zinc-500 leading-relaxed mb-4">
              Authorize deterministic allocation transfers. Gas quota increases can only be executed by <strong>Sovereign-CFO</strong> or <strong>Sovereign-CEO</strong> node signatures.
            </p>

            <form onSubmit={handleTransfer} className="space-y-4">
              {/* Origin Actor */}
              <div>
                <label className="block text-[9.5px] font-mono text-zinc-400 uppercase font-black mb-1.5">
                  Origin Source Node
                </label>
                <select
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-zinc-800 font-sans"
                >
                  {actors.map(a => (
                    <option key={a.name} value={a.name}>{a.name} ({a.bqmBalance.toLocaleString()} BQM)</option>
                  ))}
                </select>
              </div>

              {/* Destination Actor */}
              <div>
                <label className="block text-[9.5px] font-mono text-zinc-400 uppercase font-black mb-1.5">
                  Destination Node
                </label>
                <select
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-zinc-800 font-sans"
                >
                  {actors.filter(a => a.name !== sender).map(a => (
                    <option key={a.name} value={a.name}>{a.name}</option>
                  ))}
                </select>
              </div>

              {/* Transfer asset */}
              <div>
                <label className="block text-[9.5px] font-mono text-zinc-400 uppercase font-black mb-1.5">
                  Asset Classification
                </label>
                <div className="grid grid-cols-2 gap-2 bg-zinc-100 p-1 rounded-lg border border-zinc-200">
                  <button
                    type="button"
                    onClick={() => { setTransferType('BQM'); setAmount(10000); }}
                    className={`p-2 rounded-md text-xs font-sans font-bold flex items-center justify-center gap-1.5 transition-all ${
                      transferType === 'BQM' ? 'bg-zinc-900 text-white shadow-xs' : 'text-zinc-500 hover:text-zinc-850'
                    }`}
                  >
                    <Coins className="w-3.5 h-3.5 text-amber-500" />
                    <span>BQM Token</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { setTransferType('Gas'); setAmount(5); }}
                    className={`p-2 rounded-md text-xs font-sans font-bold flex items-center justify-center gap-1.5 transition-all ${
                      transferType === 'Gas' ? 'bg-zinc-900 text-white shadow-xs' : 'text-zinc-500 hover:text-zinc-850'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Gas %</span>
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-[9.5px] font-mono text-zinc-400 uppercase font-black mb-1.5">
                  Allocation Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-zinc-800 font-mono font-bold"
                />
              </div>

              {/* Sign Message */}
              {signMessage && (
                <div className="p-3 bg-zinc-950 text-amber-400 font-mono text-[10px] rounded-lg border border-zinc-850 animate-pulse">
                  {signMessage}
                </div>
              )}

              {/* Action Button */}
              <button
                type="submit"
                disabled={isSigning || sender === recipient}
                className="w-full bg-zinc-950 hover:bg-zinc-800 text-white rounded-lg p-2.5 text-xs font-sans font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-55"
              >
                <Send className="w-3.5 h-3.5 text-amber-500" />
                <span>Sign & Broadcast Ledger Mutation</span>
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN (2 cols): TRANSACTION HISTORY LEDGER */}
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-xl p-5 shadow-2xs">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-zinc-800" />
              <h3 className="text-xs font-bold font-sans uppercase tracking-wider text-zinc-900">
                Ledger Transaction Log History (§9)
              </h3>
            </div>
            <LifecycleBadge state="active" size="sm" />
          </div>

          <DataGuard loading={false} empty={transactions.length === 0} emptyTitle="No Ledger Transactions">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-100 text-[10px] font-mono text-zinc-400 uppercase pb-2">
                    <th className="py-2.5 font-bold">Tx ID</th>
                    <th className="py-2.5 font-bold">Origin</th>
                    <th className="py-2.5 font-bold">Recipient</th>
                    <th className="py-2.5 font-bold">Asset</th>
                    <th className="py-2.5 font-bold">Quantity</th>
                    <th className="py-2.5 font-bold">SHA Hash</th>
                    <th className="py-2.5 font-bold text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-xs font-sans">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="py-3 font-mono font-bold text-zinc-800">{tx.id}</td>
                      <td className="py-3 font-medium text-zinc-650">{tx.from}</td>
                      <td className="py-3 font-medium text-zinc-650">{tx.to}</td>
                      <td className="py-3">
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          tx.type === 'BQM' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className="py-3 font-mono font-black text-zinc-900">
                        {tx.type === 'BQM' ? tx.amount.toLocaleString() : `${tx.amount}%`}
                      </td>
                      <td className="py-3 font-mono text-[9px] text-zinc-400">{tx.hash}</td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end">
                          <LifecycleBadge state="active" size="sm" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DataGuard>
        </div>

      </div>
    </div>
  );
}
