/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Transaction } from '../types';
import { Shield, Users, Gift, BarChart3, TreePine } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import AdminUsersManagement from './AdminUsersManagement';
import AdminTreePlacements from './AdminTreePlacements';
import AdminRewardsPayouts from './AdminRewardsPayouts';

interface AdminTabProps {
  onRefreshAll: () => void;
}

export default function AdminTab({ onRefreshAll }: AdminTabProps) {
  const [adminStats, setAdminStats] = useState<any>(null);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [pendingWithdrawals, setPendingWithdrawals] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'tree' | 'rewards'>('dashboard');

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

  if (loading) {
    return <div className="py-20 text-center text-xs text-gray-500">Loading master administrator metrics...</div>;
  }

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
          <AdminDashboard adminStats={adminStats} />
        )}

        {/* Users Management View */}
        {activeTab === 'users' && (
          <AdminUsersManagement 
            usersList={usersList} 
            handleUpdateStatus={handleUpdateStatus} 
          />
        )}

        {/* Tree Placements View */}
        {activeTab === 'tree' && (
          <AdminTreePlacements usersList={usersList} />
        )}

        {/* Rewards & Payouts View */}
        {activeTab === 'rewards' && (
          <AdminRewardsPayouts 
            pendingWithdrawals={pendingWithdrawals} 
            fetchAdminData={fetchAdminData}
            onRefreshAll={onRefreshAll}
          />
        )}
      </div>

    </div>
  );
}


