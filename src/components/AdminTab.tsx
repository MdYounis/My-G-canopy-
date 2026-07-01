/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Transaction } from '../types';
import { Shield, Users, DollarSign, Wallet, Check, AlertTriangle, UserCheck, Trash2, LayoutDashboard, Gift, BarChart3, TreePine, Award } from 'lucide-react';

interface AdminTabProps {
  onRefreshAll: () => void;
}

export default function AdminTab({ onRefreshAll }: AdminTabProps) {
  const [adminStats, setAdminStats] = useState<any>(null);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [pendingWithdrawals, setPendingWithdrawals] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Audit Trail State
  const [auditModalTx, setAuditModalTx] = useState<Transaction | null>(null);
  const [auditData, setAuditData] = useState<any>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'tree' | 'rewards'>('dashboard');

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const fetchAdminData = async () => {
    try {
      const statsRes = await fetch('/api/admin/stats');
      const statsData = await statsRes.json();
      setAdminStats(statsData.stats || statsData);

      const usersRes = await fetch('/api/admin/users');
      const usersData = await usersRes.json();
      setUsersList(usersData.users);

      const txsRes = await fetch('/api/admin/pending-withdrawals');
      const txsData = await txsRes.json();
      setPendingWithdrawals(txsData.pending);

      setLoading(false);
    } catch (err) {
      console.error("Failed to load admin panel data", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUpdateStatus = async (userId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchAdminData();
        onRefreshAll();
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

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

  if (loading) {
    return <div className="py-20 text-center text-xs text-gray-500">Loading master administrator metrics...</div>;
  }

  const filteredUsersList = usersList.filter((usr) => {
    const matchesSearch = usr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          usr.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || usr.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-20">
      
      {/* Admin Header & Navigation */}
      <div className="bg-[#111] border border-white/5 rounded-3xl p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#B7FF2A]" /> Master Admin Panel
            </h2>
            <p className="text-gray-400 text-sm mt-1">Manage users, rewards, payouts, and platform analytics.</p>
          </div>
          
          <div className="flex overflow-x-auto no-scrollbar bg-black/50 border border-white/10 p-1 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 ${activeTab === 'dashboard' ? 'bg-[#B7FF2A] text-black' : 'text-gray-400 hover:text-white'}`}
            >
              <BarChart3 className="w-4 h-4" /> Analytics & Revenue
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 ${activeTab === 'users' ? 'bg-[#B7FF2A] text-black' : 'text-gray-400 hover:text-white'}`}
            >
              <Users className="w-4 h-4" /> Users & Memberships
            </button>
            <button
              onClick={() => setActiveTab('tree')}
              className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 ${activeTab === 'tree' ? 'bg-[#B7FF2A] text-black' : 'text-gray-400 hover:text-white'}`}
            >
              <TreePine className="w-4 h-4" /> Tree Placements
            </button>
            <button
              onClick={() => setActiveTab('rewards')}
              className={`flex-1 md:flex-none whitespace-nowrap px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 ${activeTab === 'rewards' ? 'bg-[#B7FF2A] text-black' : 'text-gray-400 hover:text-white'}`}
            >
              <Gift className="w-4 h-4" /> Rewards & Payouts
            </button>
          </div>
        </div>

        {/* Dashboard / Analytics View */}
        {activeTab === 'dashboard' && adminStats && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-black/60 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-start mb-3">
                  <Users className="text-[#B7FF2A] w-5 h-5" />
                  <span className="text-[10px] font-mono bg-[#B7FF2A]/10 text-[#B7FF2A] px-1.5 py-0.5 rounded border border-[#B7FF2A]/10">Total</span>
                </div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Users</span>
                <div className="text-2xl font-bold text-white mt-1">{adminStats.totalUsers}</div>
              </div>

              <div className="bg-black/60 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-start mb-3">
                  <UserCheck className="text-[#B7FF2A] w-5 h-5" />
                  <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/10">Active</span>
                </div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Active Members</span>
                <div className="text-2xl font-bold text-white mt-1">{adminStats.activeUsers}</div>
              </div>

              <div className="bg-black/60 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-start mb-3">
                  <AlertTriangle className="text-red-500 w-5 h-5" />
                  <span className="text-[10px] font-mono bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded border border-red-500/10">Dormant</span>
                </div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Dormant Members</span>
                <div className="text-2xl font-bold text-white mt-1">{adminStats.dormantUsers}</div>
              </div>

              <div className="bg-black/60 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-start mb-3">
                  <DollarSign className="text-[#F59E0B] w-5 h-5" />
                  <span className="text-[10px] font-mono bg-[#F59E0B]/10 text-[#F59E0B] px-1.5 py-0.5 rounded border border-[#F59E0B]/10">Revenue</span>
                </div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Revenue</span>
                <div className="text-2xl font-bold text-white mt-1 font-mono">₹{adminStats.totalRevenue?.toLocaleString() || 0}</div>
              </div>
            </div>

            {/* More Analytics */}
            <div className="bg-black/60 border border-white/5 p-6 rounded-2xl">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-[#B7FF2A]"/> Revenue Tracking</h3>
              <div className="h-48 flex items-end gap-2">
                {[40, 70, 45, 90, 60, 100, 80].map((h, i) => (
                  <div key={i} className="flex-1 bg-[#B7FF2A]/20 hover:bg-[#B7FF2A] transition-all rounded-t-sm" style={{height: `${h}%`}}></div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
              </div>
            </div>
          </div>
        )}

        {/* Users Management View */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-black/40 p-4 rounded-2xl border border-white/5">
               <h3 className="text-white font-bold">User Management</h3>
               <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search by name, email..." 
                   className="bg-[#111] border border-[#222] text-sm text-white rounded-lg px-3 py-1.5 outline-none focus:border-[#B7FF2A] w-full sm:w-64" 
                 />
                 <select 
                   value={filterStatus}
                   onChange={(e) => setFilterStatus(e.target.value)}
                   className="bg-[#111] border border-[#222] text-sm text-white rounded-lg px-3 py-1.5 outline-none focus:border-[#B7FF2A] appearance-none"
                 >
                   <option value="all">All Status</option>
                   <option value="active">Active</option>
                   <option value="dormant">Dormant</option>
                   <option value="frozen">Frozen</option>
                 </select>
               </div>
            </div>

            <div className="overflow-x-auto bg-black/40 border border-white/5 rounded-2xl">
              <table className="w-full text-left text-sm text-gray-400 border-collapse min-w-[800px]">
                <thead>
                  <tr className="border-b border-[#222] text-gray-500 text-xs uppercase tracking-wider bg-black/60">
                    <th className="py-4 px-4 font-semibold">Member</th>
                    <th className="py-4 px-4 font-semibold">Status</th>
                    <th className="py-4 px-4 font-semibold">Membership Expires</th>
                    <th className="py-4 px-4 font-semibold">Tree / Stage</th>
                    <th className="py-4 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {filteredUsersList.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">
                        No users found matching your criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredUsersList.map((usr) => (
                      <tr key={usr.id} className="hover:bg-white/[0.02] transition">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img src={usr.avatar} alt={usr.name} className="w-9 h-9 rounded-full border border-neutral-800" />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white block">{usr.name}</span>
                                {usr.fraudFlag && (
                                  <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 uppercase">
                                    <AlertTriangle className="w-3 h-3"/> Flag
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-gray-500 block truncate max-w-[150px]">{usr.email}</span>
                            </div>
                          </div>
                        </td>
                      
                      <td className="py-3 px-4 text-xs font-bold uppercase tracking-widest">
                        <span className={`px-2 py-1 rounded-md border ${
                          usr.status === 'active' ? 'bg-[#B7FF2A]/10 text-[#B7FF2A] border-[#B7FF2A]/20' : 
                          usr.status === 'dormant' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
                          'bg-gray-800 text-gray-400 border-gray-700'
                        }`}>
                          {usr.status}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-xs">
                        <span className="text-gray-300 block">{new Date(usr.membershipExpiresAt).toLocaleDateString()}</span>
                        {new Date(usr.membershipExpiresAt) < new Date() ? (
                           <span className="text-red-400 font-bold text-[10px] uppercase tracking-wider">Expired</span>
                        ) : (
                           <span className="text-[#B7FF2A] font-bold text-[10px] uppercase tracking-wider">Active</span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-xs">
                         <div className="flex items-center gap-1 text-gray-300">
                           <TreePine className="w-3.5 h-3.5 text-[#B7FF2A]" /> Stage {usr.currentStage}
                         </div>
                         <div className="text-[10px] text-gray-500 mt-0.5">Sponsor: {usr.sponsorId || 'None'}</div>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end gap-2">
                          {usr.status === 'active' ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleUpdateStatus(usr.id, 'dormant')}
                                className="bg-[#222] hover:bg-amber-500/20 hover:text-amber-400 border border-[#333] hover:border-amber-500/30 text-gray-300 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
                              >
                                Mark Dormant
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(usr.id, 'frozen')}
                                className="bg-[#222] hover:bg-red-500/20 hover:text-red-400 border border-[#333] hover:border-red-500/30 text-gray-300 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
                              >
                                Freeze
                              </button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleUpdateStatus(usr.id, 'active')}
                                className="bg-[#222] hover:bg-[#B7FF2A]/20 hover:text-[#B7FF2A] border border-[#333] hover:border-[#B7FF2A]/30 text-gray-300 text-xs font-semibold py-1.5 px-3 rounded-lg transition"
                              >
                                Activate
                              </button>
                            </div>
                          )}
                          <button className="bg-[#222] hover:bg-[#333] border border-[#333] text-gray-300 py-1.5 px-2 rounded-lg transition">
                            <LayoutDashboard className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tree Placements View */}
        {activeTab === 'tree' && (
          <div className="space-y-6">
            <div className="bg-black/40 border border-white/5 p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-6">
                <TreePine className="text-[#B7FF2A] w-5 h-5" />
                <h4 className="text-white font-bold">Tree Placements Management</h4>
              </div>
              <div className="text-sm text-gray-400 mb-6 max-w-3xl">
                Monitor global tree growth, identify weak branches, and review spillover placements across the network.
              </div>
              
              <div className="overflow-x-auto bg-[#111] border border-white/5 rounded-xl">
                <table className="w-full text-left text-sm text-gray-400 border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-[#222] text-gray-500 text-xs uppercase tracking-wider bg-black/60">
                      <th className="py-4 px-4 font-semibold">User / Branch Origin</th>
                      <th className="py-4 px-4 font-semibold">Current Stage</th>
                      <th className="py-4 px-4 font-semibold text-center">Total Downline</th>
                      <th className="py-4 px-4 font-semibold text-center">Spillover Received</th>
                      <th className="py-4 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1a1a1a]">
                    {usersList.slice(0, 5).map(u => (
                      <tr key={u.id} className="hover:bg-white/[0.02] transition">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-medium">{u.name}</span>
                            <span className="text-[10px] text-gray-500">{u.id.substring(0,6)}...</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="bg-[#B7FF2A]/10 text-[#B7FF2A] border border-[#B7FF2A]/20 px-2 py-1 rounded text-xs font-bold uppercase">
                            Level {u.currentStage}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center font-mono text-white">
                          {(u.directReferrals * 3) + Math.floor(Math.random() * 10)}
                        </td>
                        <td className="py-3 px-4 text-center font-mono text-amber-500">
                          {u.directReferrals > 5 ? u.directReferrals - 2 : 0}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button className="text-xs bg-[#222] hover:bg-[#333] px-3 py-1.5 rounded-lg text-white font-semibold transition border border-[#333]">
                            Inspect Branch
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Rewards & Payouts View */}
        {activeTab === 'rewards' && (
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
          </div>
        )}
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

