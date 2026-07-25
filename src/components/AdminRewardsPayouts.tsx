import React, { useState } from 'react';
import { Transaction } from '../types';
import { Wallet, Award, Shield, Check } from 'lucide-react';

interface AdminRewardsPayoutsProps {
  pendingWithdrawals: Transaction[];
  onRefreshAll: () => void;
  fetchAdminData: () => void;
}

export default function AdminRewardsPayouts({ pendingWithdrawals, onRefreshAll, fetchAdminData }: AdminRewardsPayoutsProps) {
  // Audit Trail State
  const [auditModalTx, setAuditModalTx] = useState<Transaction | null>(null);
  const [auditData, setAuditData] = useState<any>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  const openAuditModal = async (tx: Transaction) => {
    setAuditModalTx(tx);
    setIsAuditing(true);
    setAuditData(null);
    try {
      const res = await fetch(`/api/admin/withdrawals/${tx.id}/audit`);
      const data = await res.json();
      if (data.audit) {
        setAuditData(data.audit);
      }
    } catch (err) {
      console.error("Failed to fetch audit data", err);
    }
  };

  const handleApproveWithdrawal = async (txId: string) => {
    try {
      const res = await fetch(`/api/admin/withdrawals/${txId}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      const data = await res.json();
      if (res.ok) {
        setAuditModalTx(null);
        setAuditData(null);
        fetchAdminData();
        onRefreshAll();
      } else {
        alert(data.error || "Failed to approve");
      }
    } catch (err) {
      console.error("Failed to approve withdrawal", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Level Payouts & Withdrawals */}
        <div className="bg-black/40 border border-white/5 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Wallet className="text-[#B7FF2A] w-5 h-5" />
              <h4 className="text-white font-bold">Level Payouts (Pending)</h4>
            </div>
            <span className="bg-amber-500/20 text-amber-500 text-xs px-2 py-0.5 rounded font-bold">{pendingWithdrawals.length} Action(s) required</span>
          </div>
          
          <div className="space-y-3">
            {pendingWithdrawals.length === 0 ? (
              <div className="text-center py-8 text-sm text-gray-500 border border-white/5 rounded-xl border-dashed">
                No pending withdrawal requests.
              </div>
            ) : (
              pendingWithdrawals.map(tx => (
                <div key={tx.id} className="bg-[#111] border border-white/5 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold text-sm mb-0.5">{tx.description}</div>
                    <div className="text-xs text-gray-400">User: <span className="text-white">{tx.userId}</span> • UPI: <span className="text-white">{tx.upiId || 'N/A'}</span></div>
                  </div>
                  <div className="text-right">
                    <div className="text-red-400 font-bold font-mono">₹{tx.amount.toLocaleString()}</div>
                    <button 
                      onClick={() => openAuditModal(tx)}
                      className="mt-2 text-[10px] uppercase tracking-wider font-bold bg-[#B7FF2A] hover:bg-[#a3e600] text-black px-3 py-1.5 rounded transition"
                    >
                      Review & Approve
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Leaderboard & Spin Wheel Management */}
        <div className="bg-black/40 border border-white/5 p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Award className="text-[#F59E0B] w-5 h-5" />
            <h4 className="text-white font-bold">Leaderboard & Spin Wheel</h4>
          </div>
          
          <div className="space-y-4">
            <div className="bg-[#111] border border-white/5 p-4 rounded-xl">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Monthly Leaderboard Cycle</h5>
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-gray-500">Current Cycle Ends:</span>
                <span className="text-white font-mono">14 Days Left</span>
              </div>
              <button className="w-full bg-[#222] hover:bg-[#333] text-white text-sm font-semibold py-2 rounded-lg transition border border-white/5">
                Finalize Leaderboard & Distribute Spins
              </button>
            </div>

            <div className="bg-[#111] border border-white/5 p-4 rounded-xl">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Spin Wheel Reward Pool</h5>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-gray-500">Pool Balance:</span>
                <span className="text-[#B7FF2A] font-bold font-mono">₹ 15,000</span>
              </div>
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-gray-500">Dynamic Multiplier:</span>
                <span className="text-white font-bold">1.2x</span>
              </div>
              <button className="w-full bg-[#222] hover:bg-[#333] text-white text-sm font-semibold py-2 rounded-lg transition border border-white/5">
                Adjust Reward Pool Config
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Audit Modal */}
      {isAuditing && auditModalTx && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1115] border border-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col text-white">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-black/50">
              <h3 className="font-bold flex items-center gap-2"><Shield className="w-5 h-5 text-[#B7FF2A]"/> Payout Audit Trail</h3>
            </div>
            
            <div className="p-6 space-y-6">
              {!auditData ? (
                <div className="flex flex-col items-center justify-center py-8">
                  <div className="w-8 h-8 rounded-full border-2 border-[#B7FF2A]/30 border-t-[#B7FF2A] animate-spin"></div>
                  <p className="mt-4 text-xs text-gray-400">Loading audit trail...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-[#111] border border-white/5 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">User:</span>
                      <span className="font-bold">{auditData.userName}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Amount:</span>
                      <span className="font-bold font-mono text-[#B7FF2A]">₹{auditData.amount.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Automated Checks</h4>
                    
                    <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-white/5">
                      <span className="text-sm">1. Qualification (14 Days)</span>
                      {auditData.isQualified ? (
                        <Check className="w-5 h-5 text-[#B7FF2A]" />
                      ) : (
                        <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded">FAILED</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-white/5">
                      <span className="text-sm">2. Tree Level Completion</span>
                      {auditData.isLevelCompleted ? (
                        <Check className="w-5 h-5 text-[#B7FF2A]" />
                      ) : (
                        <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded">PENDING</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between bg-black/40 p-3 rounded-lg border border-white/5">
                      <span className="text-sm">3. Prior Payout Status</span>
                      {auditData.hasBeenPaidBefore ? (
                        <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded">FLAG: YES</span>
                      ) : (
                        <Check className="w-5 h-5 text-[#B7FF2A]" />
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              <div className="pt-4 flex gap-3">
                <button 
                  onClick={() => setIsAuditing(false)}
                  className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl text-sm font-semibold transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleApproveWithdrawal(auditModalTx.id)}
                  disabled={!auditData || !auditData.isQualified}
                  className="flex-1 px-4 py-3 bg-[#B7FF2A] hover:bg-[#a3e600] text-black rounded-xl text-sm font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm Payout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
