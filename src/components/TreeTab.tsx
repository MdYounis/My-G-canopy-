import React from 'react';
import { User } from '../types';
import { Network, User as UserIcon, Users, ChevronDown, Activity, UserPlus } from 'lucide-react';

interface TreeTabProps {
  user: User;
}

export default function TreeTab({ user }: TreeTabProps) {
  // Hardcoded simulated tree data for demonstration
  // In a real app, this would be fetched from an API endpoint like /api/tree/downline
  const simulatedTree = {
    me: {
      name: user.name,
      avatar: user.avatar,
      stage: user.currentStage,
      status: user.status
    },
    level1: [
      { id: 1, name: 'Rahul Sharma', avatar: 'https://i.pravatar.cc/100?img=11', stage: 2, status: 'active', referrals: 4 },
      { id: 2, name: 'Priya Patel', avatar: 'https://i.pravatar.cc/100?img=5', stage: 1, status: 'active', referrals: 2 },
      { id: 3, name: 'Amit Kumar', avatar: 'https://i.pravatar.cc/100?img=13', stage: 3, status: 'active', referrals: 12 },
    ],
    level2Stats: {
      total: 24,
      active: 18
    },
    level3Stats: {
      total: 86,
      active: 45
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Network className="w-6 h-6 text-[#B7FF2A]" /> My Network Tree
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Visualize your lineage, track downline growth, and monitor team performance.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-[#0a0a0a] border border-[#1a1a1a] p-3 rounded-2xl">
          <div className="text-center px-4 border-r border-[#222]">
            <span className="text-[10px] text-gray-500 font-mono block uppercase">Total Downline</span>
            <span className="text-lg font-bold text-white">{simulatedTree.level1.length + simulatedTree.level2Stats.total + simulatedTree.level3Stats.total}</span>
          </div>
          <div className="text-center px-4">
            <span className="text-[10px] text-gray-500 font-mono block uppercase">Active Members</span>
            <span className="text-lg font-bold text-[#B7FF2A]">{simulatedTree.level1.length + simulatedTree.level2Stats.active + simulatedTree.level3Stats.active}</span>
          </div>
        </div>
      </div>

      {/* Visual Tree Layout */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-3xl p-8 overflow-x-auto relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#B7FF2A]/5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="min-w-[800px] flex flex-col items-center relative z-10">
          
          {/* Level 0: You */}
          <div className="flex flex-col items-center">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-[#B7FF2A]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <img 
                src={simulatedTree.me.avatar} 
                alt={simulatedTree.me.name} 
                className="w-20 h-20 rounded-full border-4 border-[#B7FF2A] object-cover relative z-10 shadow-lg shadow-[#B7FF2A]/20"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-black border-2 border-[#1a1a1a] flex items-center justify-center">
                <span className="text-[10px] font-bold text-[#B7FF2A]">L{simulatedTree.me.stage}</span>
              </div>
            </div>
            <div className="mt-4 text-center">
              <span className="text-white font-bold block">{simulatedTree.me.name} (You)</span>
              <span className="text-[10px] text-[#B7FF2A] uppercase tracking-widest font-mono">Top Node</span>
            </div>
          </div>

          {/* Vertical Line from You */}
          <div className="w-px h-12 bg-gradient-to-b from-[#B7FF2A] to-[#333] my-2"></div>

          {/* Horizontal Connector Line for Level 1 */}
          <div className="w-[600px] h-px bg-[#333] relative">
            <div className="absolute top-0 left-0 w-px h-6 bg-[#333]"></div>
            <div className="absolute top-0 left-1/2 w-px h-6 bg-[#333] -translate-x-1/2"></div>
            <div className="absolute top-0 right-0 w-px h-6 bg-[#333]"></div>
          </div>

          {/* Level 1 Nodes */}
          <div className="flex justify-between w-[640px] mt-6">
            {simulatedTree.level1.map((node, idx) => (
              <div key={idx} className="flex flex-col items-center w-40">
                <div className="relative group cursor-pointer hover:scale-105 transition-transform">
                  <img 
                    src={node.avatar} 
                    alt={node.name} 
                    className="w-16 h-16 rounded-full border-2 border-white/20 object-cover relative z-10"
                  />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-black border border-[#1a1a1a] flex items-center justify-center">
                    <span className="text-[8px] font-bold text-gray-300">L{node.stage}</span>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <span className="text-sm text-white font-medium block truncate w-32">{node.name}</span>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <UserPlus className="w-3 h-3 text-gray-500" />
                    <span className="text-[10px] text-gray-400">{node.referrals} Directs</span>
                  </div>
                </div>
                
                {/* Branch line down */}
                <div className="w-px h-8 bg-[#333] my-3"></div>
                
                {/* Simulated deeper levels */}
                <div className="bg-[#111] border border-[#222] rounded-xl p-3 w-full text-center">
                  <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1">Downline</span>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-white text-xs font-bold">{Math.floor(Math.random() * 20 + 5)}</span>
                    <span className="w-1 h-1 rounded-full bg-[#B7FF2A]"></span>
                    <span className="text-[#B7FF2A] text-xs">Active</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Deep network summary banner */}
          <div className="mt-16 w-full max-w-2xl bg-black/40 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest font-mono text-center mb-6">Extended Network Summary</h4>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-center justify-between border-r border-[#222] pr-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-400">L2</span>
                  </div>
                  <div>
                    <span className="text-white font-bold block">Level 2 Members</span>
                    <span className="text-xs text-gray-500">Generation 2</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-white block">{simulatedTree.level2Stats.total}</span>
                  <span className="text-[10px] text-[#B7FF2A]">{simulatedTree.level2Stats.active} Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-400">L3</span>
                  </div>
                  <div>
                    <span className="text-white font-bold block">Level 3 Members</span>
                    <span className="text-xs text-gray-500">Generation 3</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-white block">{simulatedTree.level3Stats.total}</span>
                  <span className="text-[10px] text-[#B7FF2A]">{simulatedTree.level3Stats.active} Active</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>

    </div>
  );
}
