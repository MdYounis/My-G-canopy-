import React from 'react';
import { Users, UserCheck, AlertTriangle, DollarSign, BarChart3 } from 'lucide-react';

interface AdminDashboardProps {
  adminStats: any;
}

export default function AdminDashboard({ adminStats }: AdminDashboardProps) {
  if (!adminStats) return null;

  return (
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
  );
}
