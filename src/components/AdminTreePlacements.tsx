import React from 'react';
import { User } from '../types';
import { TreePine } from 'lucide-react';

interface AdminTreePlacementsProps {
  usersList: User[];
}

export default function AdminTreePlacements({ usersList }: AdminTreePlacementsProps) {
  return (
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
                    {(u.totalReferrals * 3) + Math.floor(Math.random() * 10)}
                  </td>
                  <td className="py-3 px-4 text-center font-mono text-amber-500">
                    {u.totalReferrals > 5 ? u.totalReferrals - 2 : 0}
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
  );
}
