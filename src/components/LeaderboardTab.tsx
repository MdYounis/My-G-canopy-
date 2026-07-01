/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Award, Sparkles, HelpCircle, Star, ShieldAlert } from 'lucide-react';

interface LeaderboardTabProps {
  onTabChange: (tab: string) => void;
  userQualified: boolean;
}

export default function LeaderboardTab({ onTabChange, userQualified }: LeaderboardTabProps) {
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then(r => r.json())
      .then(data => {
        setLeaders(data.leaderboard || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load leaderboard", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Upper header summary */}
      <div className="bg-gradient-to-r from-[#0d0d0d] to-[#050505] border border-[#1a1a1a] p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-white uppercase tracking-wider font-mono">Monthly Leaderboard Challenge</h3>
          <p className="text-xs text-gray-400 mt-1">30-day competitive cycle tracking active sponsor counts.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono bg-[#111] px-3 py-1.5 rounded-xl border border-[#222]">
            Active Cycle: <strong className="text-white">June 2026</strong>
          </span>
          <span className="text-xs font-mono bg-[#B7FF2A]/10 px-3 py-1.5 rounded-xl border border-[#B7FF2A]/20 text-[#B7FF2A]">
            Qualification: <strong className="uppercase">Top 10 Qualify</strong>
          </span>
        </div>
      </div>

      {/* Rules alert block */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-black/60 border border-[#222] p-4 rounded-2xl flex gap-3 items-start">
          <Award className="text-[#B7FF2A] w-5 h-5 flex-shrink-0" />
          <div>
            <strong className="text-white block mb-0.5">Rank #1</strong>
            Unlocks <strong>2 Spins</strong> on the Reward Wheel with high-value cash prize multipliers.
          </div>
        </div>
        <div className="bg-black/60 border border-[#222] p-4 rounded-2xl flex gap-3 items-start">
          <Sparkles className="text-[#B7FF2A] w-5 h-5 flex-shrink-0" />
          <div>
            <strong className="text-white block mb-0.5">Ranks #2 to #10</strong>
            Claim <strong>1 Spin</strong> plus premium custom badges and featured member recognition tag.
          </div>
        </div>
        <div className="bg-black/60 border border-[#222] p-4 rounded-2xl flex gap-3 items-start">
          <Star className="text-[#B7FF2A] w-5 h-5 flex-shrink-0" />
          <div>
            <strong className="text-white block mb-0.5">Full Rewards Unlock</strong>
            Qualified members instantly enjoy spin pool prizes. Ensure your 14-day gate is passed!
          </div>
        </div>
      </div>

      {/* User qualification blocker */}
      {!userQualified && (
        <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-3xl flex gap-4 items-center">
          <ShieldAlert className="text-amber-400 w-10 h-10 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">LEADERBOARD PRIZES LOCKED</h4>
            <p className="text-xs text-gray-400 mt-0.5">
              You can view rankings, but you must complete your 10 direct referrals in the Challenge panel to unlock eligibility for spin rewards.
            </p>
          </div>
          <button 
            onClick={() => onTabChange('challenge')}
            className="text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-xl transition"
          >
            Unlock Gate
          </button>
        </div>
      )}

      {/* Table Rankings */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-3xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-[#1a1a1a] flex justify-between items-center bg-[#111]/50">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono font-bold">Top performers ranking</h4>
          <button 
            onClick={() => onTabChange('spinwheel')}
            className="text-xs text-[#B7FF2A] hover:underline font-semibold"
          >
            Go to Spin Wheel 🎡
          </button>
        </div>

        {loading ? (
          <div className="py-20 text-center text-xs text-gray-500">Loading monthly stats...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-400 border-collapse">
              <thead>
                <tr className="border-b border-[#1a1a1a] text-gray-500 text-[10px] uppercase font-mono bg-black/40">
                  <th className="px-6 py-3">Rank</th>
                  <th className="px-6 py-3">Member</th>
                  <th className="px-6 py-3 text-center">Direct Referrals</th>
                  <th className="px-6 py-3 text-center">Score Points</th>
                  <th className="px-6 py-3 text-right">Spin Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151515]">
                {leaders.map((leader, index) => (
                  <tr 
                    key={index} 
                    className={`transition duration-150 ${leader.isUser ? 'bg-[#B7FF2A]/5 hover:bg-[#B7FF2A]/10 font-bold' : 'hover:bg-white/[0.02]'}`}
                  >
                    {/* Rank cell */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {leader.rank <= 3 ? (
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-black font-extrabold ${leader.rank === 1 ? 'bg-[#B7FF2A]' : leader.rank === 2 ? 'bg-white' : 'bg-[#F59E0B]'}`}>
                            {leader.rank}
                          </div>
                        ) : (
                          <span className="font-mono pl-2 text-gray-500">{leader.rank}</span>
                        )}
                        {leader.isUser && <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B7FF2A]/10 text-[#B7FF2A] border border-[#B7FF2A]/15 ml-1">YOU</span>}
                      </div>
                    </td>

                    {/* Member details cell */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={leader.avatar} 
                          alt={leader.name} 
                          className="w-8 h-8 rounded-full border border-[#222]"
                        />
                        <div>
                          <span className="font-semibold text-white block text-sm">{leader.name}</span>
                          <span className="text-[9px] text-gray-500 block font-mono">
                            {leader.rank <= 10 ? '★ Featured Member' : 'Seed Member'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Referrals cell */}
                    <td className="px-6 py-4 text-center font-mono text-white text-sm font-semibold">
                      {leader.referrals}
                    </td>

                    {/* Score cell */}
                    <td className="px-6 py-4 text-center font-mono text-[#B7FF2A] font-semibold">
                      {leader.points.toLocaleString()} pts
                    </td>

                    {/* Reward Spin Status Cell */}
                    <td className="px-6 py-4 text-right">
                      <span className={`text-[10px] font-mono font-bold px-2 py-1 rounded-lg ${leader.rank === 1 ? 'bg-[#B7FF2A]/10 text-[#B7FF2A]' : leader.rank <= 10 ? 'bg-white/10 text-white' : 'bg-[#151515] text-gray-600'}`}>
                        {leader.rank === 1 ? '2 Spins Unlocked' : leader.rank <= 10 ? '1 Spin Unlocked' : 'No spins'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
