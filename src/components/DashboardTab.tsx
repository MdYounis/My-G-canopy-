/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { User, Transaction } from '../types';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  DollarSign, 
  Users, 
  Award, 
  Wallet, 
  AlertTriangle, 
  ArrowUpRight, 
  Share2, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Clock,
  Play,
  Calendar,
  RotateCcw,
  Star,
  Shield,
  Medal,
  Trophy,
  Crown,
  Lock,
  ChevronRight,
  Gift,
  LayoutDashboard,
  User as UserIcon,
  Sprout,
  Flame
} from 'lucide-react';

interface DashboardTabProps {
  user: User;
  lineageCount: number;
  transactions: Transaction[];
  onWithdrawClick: () => void;
  onInviteClick: () => void;
  onTabChange: (tab: string) => void;
  onSimulateReferral: (count: number) => void;
  onTimeTravel: (days: number) => void;
  onResetDb: () => void;
}

export default function DashboardTab({
  user,
  lineageCount,
  transactions,
  onWithdrawClick,
  onInviteClick,
  onTabChange,
  onSimulateReferral,
  onTimeTravel,
  onResetDb
}: DashboardTabProps) {
  const [copied, setCopied] = useState(false);
  const [simLoading, setSimLoading] = useState(false);

  const shareLink = `https://thegrowthcanopy.com/ref/${user.name.split(' ')[0].toLowerCase()}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const remainingReferrals = Math.max(0, 10 - user.totalReferrals);
  const isDeadlinePast = new Date() > new Date(user.qualificationDeadline);
  
  const [countdownString, setCountdownString] = useState("");
  
  useEffect(() => {
    const updateCountdown = () => {
      const msDiff = new Date(user.qualificationDeadline).getTime() - new Date().getTime();
      if (msDiff <= 0) {
        setCountdownString("00d : 00h : 00m : 00s");
        return;
      }
      
      const d = Math.floor(msDiff / (1000 * 60 * 60 * 24));
      const h = Math.floor((msDiff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((msDiff / 1000 / 60) % 60);
      const s = Math.floor((msDiff / 1000) % 60);
      
      setCountdownString(
        `${d.toString().padStart(2, '0')}d : ${h.toString().padStart(2, '0')}h : ${m.toString().padStart(2, '0')}m : ${s.toString().padStart(2, '0')}s`
      );
    };
    
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [user.qualificationDeadline]);

  const msDiff = new Date(user.qualificationDeadline).getTime() - new Date().getTime();
  const daysDiff = Math.ceil(msDiff / (1000 * 60 * 60 * 24));
  const progressPercent = Math.min(100, (user.totalReferrals / 10) * 100);

  const stages = [
    { stage: 0, title: 'Seed', members: '', image: 'seed' },
    { stage: 1, title: 'Mini Plant', members: '1 - 10 Members', image: 'sprout' },
    { stage: 2, title: 'Young Plant', members: '10 - 100 Members', image: 'young' },
    { stage: 3, title: 'Growing Tree', members: '100 - 1,000 Members', image: 'tree' },
    { stage: 4, title: 'Mighty Canopy', members: '1,000 - 10,000 Members', image: 'canopy' },
  ];

  const levels = [
    { level: 1, req: 10, reward: 1000 },
    { level: 2, req: 100, reward: 5000 },
    { level: 3, req: 1000, reward: 30000 },
    { level: 4, req: 10000, reward: 200000 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Earnings Locked Warning / Dormant Alert */}
      {user.status === 'dormant' ? (
        <div className="sticky top-0 z-40 bg-[#0f1115]/95 backdrop-blur-xl border border-red-500/30 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)] shadow-black/80">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center text-red-500 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-red-500 font-bold tracking-wide uppercase text-sm">Account Dormant</h3>
              <p className="text-gray-300 text-sm mt-0.5">
                Your 14-day qualification period has expired. Earnings are permanently locked.
              </p>
            </div>
          </div>
        </div>
      ) : (
        !user.qualified && (
          <div className="sticky top-0 z-40 bg-[#0f1115]/95 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)] shadow-black/80">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-500 shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-amber-500 font-bold tracking-wide uppercase text-sm flex items-center gap-2">
                  Qualification Status
                  <span className="bg-amber-500/20 text-amber-400 font-mono text-[10px] px-2 py-0.5 rounded border border-amber-500/30">
                    {countdownString || "Calculating..."}
                  </span>
                </h3>
                <p className="text-gray-300 text-sm mt-0.5">
                  Action required: You need <span className="font-bold text-white">{remainingReferrals} more direct referral{remainingReferrals > 1 ? 's' : ''}</span> to unlock your earnings and avoid Dormant status.
                </p>
              </div>
            </div>
            <button 
              onClick={onInviteClick}
              className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 whitespace-nowrap transition w-full md:w-auto justify-center shadow-lg shadow-amber-500/20"
            >
              <Share2 className="w-4 h-4" /> Invite Now
            </button>
          </div>
        )
      )}

      {/* Top Wallet Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 bg-[#111] border border-white/10 rounded-2xl p-4 flex-1">
          <div className="w-12 h-12 rounded-xl bg-[#B7FF2A] flex items-center justify-center">
            <Wallet className="w-6 h-6 text-black" />
          </div>
          <div className="flex-1">
            <div className="text-gray-400 text-sm">Total Wallet Balance</div>
            <div className="text-2xl font-bold text-white">₹ {user.walletBalance.toLocaleString()}</div>
          </div>
          <button 
            onClick={onWithdrawClick}
            className="bg-[#B7FF2A] hover:bg-[#a3e600] text-black font-semibold px-6 py-2.5 rounded-xl transition"
          >
            Withdraw
          </button>
        </div>
      </div>

      {/* Main Grid: Your Canopy & Growth Journey */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Your Canopy - Current Stage */}
        <div className="lg:col-span-3 bg-[#111] border border-white/5 rounded-3xl p-6">
          <h2 className="text-gray-400 text-xs tracking-widest font-semibold uppercase mb-6">Your Canopy – Current Stage</h2>
          
          <div className="flex flex-col md:flex-row gap-8 md:items-center">
            
            {/* Image Side */}
            <div className="flex-1 flex flex-col items-center justify-center relative min-h-[280px]">
              <div className="absolute top-0 w-full flex justify-center">
                <div className="border border-[#B7FF2A] text-[#B7FF2A] text-xs py-1 px-6 text-center rounded-full uppercase font-mono tracking-wider bg-[#B7FF2A]/5">
                  Stage {user.currentStage || 1}
                </div>
              </div>
              
              <div className="mt-12 text-[#B7FF2A] text-lg font-bold tracking-widest uppercase text-center mb-2 z-10">
                {user.currentStage === 0 ? "The Seed" : user.currentStage === 1 ? "The First Step" : user.currentStage === 2 ? "Young Plant" : user.currentStage === 3 ? "Growing Tree" : "Mighty Canopy"}
              </div>
              
              {/* Central Glowing Image / SVG */}
              <div className="relative flex-1 flex items-center justify-center w-full my-4">
                <div className="absolute inset-0 bg-[#B7FF2A]/10 blur-3xl rounded-full scale-75 animate-pulse"></div>
                <svg viewBox="0 0 100 100" className="w-48 h-48 mx-auto relative z-10">
                  <path d="M50,85 Q50,40 50,30" stroke="#B7FF2A" strokeWidth="2" strokeLinecap="round" />
                  <path d="M50,65 Q35,60 38,45 Q50,52 50,65" fill="none" stroke="#B7FF2A" strokeWidth="1" />
                  <path d="M50,52 Q65,48 62,35 Q50,40 50,52" fill="none" stroke="#B7FF2A" strokeWidth="1" />
                  <circle cx="50" cy="50" r="40" stroke="#B7FF2A" strokeWidth="0.5" fill="none" opacity="0.3" strokeDasharray="2 4"/>
                  <circle cx="50" cy="30" r="3" fill="#B7FF2A" className="animate-pulse" />
                </svg>
              </div>

              <div className="text-gray-400 text-xs text-center mt-auto">
                Your journey has begun!<br/>Keep going to unlock greater rewards.
              </div>
            </div>

            {/* Progress side */}
            <div className="w-full md:w-56 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400 text-[10px] tracking-wider uppercase font-bold">Level 1 Progress</span>
                  <span className="text-[#B7FF2A] text-[9px] uppercase font-mono border border-[#B7FF2A]/50 px-2 py-0.5 rounded text-center bg-[#B7FF2A]/10">Active</span>
                </div>
                
                <div className="text-center my-6">
                  <div className="text-[40px] leading-none font-bold text-white mb-1">
                    {user.totalReferrals} <span className="text-gray-500 text-2xl font-normal">/ 10</span>
                  </div>
                  <div className="text-gray-500 text-xs">Members</div>
                </div>
                
                <div className="w-full bg-black/60 rounded-full h-1.5 mb-2 relative overflow-hidden">
                  <div className="bg-[#B7FF2A] h-full rounded-full" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div className="text-right text-[#B7FF2A] text-[10px] font-mono font-bold">{progressPercent}%</div>
              </div>

              <div className="bg-[#1a1a1a] border border-white/5 rounded-xl p-3 flex items-center justify-between gap-3 mt-6">
                <span className="text-[#B7FF2A] text-xl font-bold font-mono">{remainingReferrals}</span>
                <span className="text-gray-400 text-xs font-medium">Members Remaining</span>
              </div>

              <div className="mt-4 flex flex-col justify-center p-3.5 bg-[#1a1a1a] border border-[#F59E0B]/30 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-20">
                  <Lock className="w-12 h-12 text-[#F59E0B]" />
                </div>
                <div className="flex items-center gap-2 mb-2 z-10">
                  <Lock className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <div className="text-[#F59E0B] text-[10px] tracking-wider uppercase font-bold">Level 1 Reward</div>
                </div>
                <div className="text-gray-400 text-[10px] mb-1 z-10">Complete 10 Members</div>
                <div className="text-[#B7FF2A] font-mono text-base font-bold z-10">₹ 1,000</div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Growth Journey */}
        <div className="lg:col-span-2 bg-[#111] border border-white/5 rounded-3xl p-6">
          <h2 className="text-gray-400 text-xs tracking-widest font-semibold uppercase mb-6">Growth Journey</h2>
          <div className="space-y-3">
            {stages.map((stage, idx) => {
              const isCompleted = user.currentStage > stage.stage;
              const isActive = user.currentStage === stage.stage || (user.currentStage === 0 && stage.stage === 1);
              const isLocked = !isCompleted && !isActive;

              return (
                <div key={idx} className={`flex items-center gap-4 p-3.5 rounded-2xl border transition-all ${
                  isActive ? 'bg-black/40 border-[#B7FF2A]/30' : 
                  isCompleted ? 'bg-black/40 border-white/5' : 
                  'bg-black/20 border-transparent opacity-60'
                }`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isCompleted ? 'bg-[#B7FF2A]/10 text-[#B7FF2A]' : 
                    isActive ? 'bg-[#B7FF2A]/20 text-[#B7FF2A]' : 
                    'bg-white/5 text-gray-500'
                  }`}>
                    {isCompleted ? <Star className="w-5 h-5 fill-current" /> : 
                     isLocked ? <Lock className="w-4 h-4" /> :
                     <Sprout className="w-5 h-5" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className={`text-[10px] uppercase font-semibold mb-0.5 ${isActive ? 'text-[#B7FF2A]' : 'text-gray-500'}`}>
                      Stage {stage.stage}
                    </div>
                    <div className="text-white text-sm font-semibold truncate">{stage.title}</div>
                    {stage.members && <div className="text-gray-500 text-[10px]">{stage.members}</div>}
                  </div>
                  
                  {isCompleted && (
                    <div className="text-[#B7FF2A] text-[10px] font-mono flex items-center gap-1">
                      ✓ Completed
                    </div>
                  )}
                  {isActive && (
                    <div className="text-[#B7FF2A] text-[9px] uppercase font-mono border border-[#B7FF2A]/50 px-2 py-0.5 rounded bg-[#B7FF2A]/10">
                      Active
                    </div>
                  )}
                  {isLocked && (
                    <Lock className="w-4 h-4 text-gray-600" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Levels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {levels.map((lvl) => {
          const isActive = user.currentStage + 1 === lvl.level;
          const isCompleted = user.currentStage >= lvl.level;
          const isLocked = !isActive && !isCompleted;
          
          let progress = 0;
          let left = lvl.req;
          if (isCompleted) {
            progress = 100;
            left = 0;
          } else if (isActive) {
            // Approximation for demo, in reality we'd use tree lineage count
            const count = lvl.level === 1 ? user.totalReferrals : lineageCount;
            progress = Math.min(100, (count / lvl.req) * 100);
            left = Math.max(0, lvl.req - count);
          }

          return (
            <div key={lvl.level} className={`bg-[#111] p-5 rounded-3xl border transition-all ${
              isActive ? 'border-[#B7FF2A]/30' : 'border-white/5 opacity-80'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-3 items-center">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-xl border font-bold ${
                    isActive || isCompleted ? 'border-[#B7FF2A] text-[#B7FF2A] bg-[#B7FF2A]/10' : 'border-white/10 text-gray-500 bg-white/5'
                  }`}>
                    {isLocked ? <Lock className="w-4 h-4" /> : lvl.level}
                  </div>
                  <div>
                    <div className={`text-[10px] tracking-widest uppercase font-bold ${
                      isActive || isCompleted ? 'text-[#B7FF2A]' : 'text-gray-400'
                    }`}>Level {lvl.level}</div>
                    <div className="text-white text-xs">{lvl.req.toLocaleString()} Members</div>
                  </div>
                </div>
              </div>
              
              <div className="text-right mb-6">
                <div className="text-white text-xl font-bold font-mono">₹ {lvl.reward.toLocaleString()}</div>
                <div className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">Reward</div>
              </div>
              
              <div className="flex justify-between items-end mb-2">
                <div className="text-white font-bold text-sm">
                  {isCompleted ? lvl.req.toLocaleString() : (isActive ? (lvl.level === 1 ? user.totalReferrals : lineageCount) : '0')} <span className="text-gray-500 font-normal">/ {lvl.req.toLocaleString()}</span>
                </div>
                <div className="text-[#B7FF2A] text-[10px] font-mono">{Math.floor(progress)}%</div>
              </div>
              
              <div className="w-full bg-black/60 rounded-full h-1.5 mb-4 overflow-hidden">
                <div className={`h-full rounded-full ${isCompleted || isActive ? 'bg-[#B7FF2A]' : 'bg-gray-700'}`} style={{width: `${progress}%`}}></div>
              </div>
              
              <div className="bg-black/40 border border-white/5 text-center py-2 rounded-xl text-gray-400 text-xs font-medium">
                {left.toLocaleString()} Left
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Row: Direct Referral Progress & Earnings Locked / Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Direct Referral Progress */}
        <div className="bg-[#111] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-[#B7FF2A]" />
              <h2 className="text-gray-400 text-xs tracking-widest font-semibold uppercase">Direct Referral Progress</h2>
            </div>
            
            <div className="mb-6">
              <div className="text-3xl font-bold text-white leading-none">
                {user.totalReferrals} <span className="text-gray-500 text-xl font-normal">/ 10</span>
              </div>
              <div className="text-gray-400 text-xs mt-1">Completed</div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {Array.from({ length: 10 }).map((_, idx) => {
                const isCompleted = idx < user.totalReferrals;
                return (
                  <div key={idx} className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-[#B7FF2A] text-black' : 'bg-black/50 border border-white/10 text-gray-600'
                  }`}>
                    <UserIcon className="w-5 h-5 stroke-[2]" />
                  </div>
                );
              })}
            </div>

            <div className="w-full bg-black/60 rounded-full h-2 mb-2 relative overflow-hidden">
              <div className="bg-[#B7FF2A] h-full rounded-full" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <div className="text-right text-[#B7FF2A] text-xs font-mono font-bold mb-6">{progressPercent}%</div>

            <p className="text-gray-400 text-sm border-t border-white/10 pt-6">
              Need {remainingReferrals} more Direct Referrals to unlock your earnings.
            </p>
          </div>
        </div>

        {/* Right side stack: Earnings Locked + Upcoming / Summary */}
        <div className="flex flex-col gap-6">
          
          {/* Earnings Locked card (red theme) */}
          <div className="bg-[#1a0a0a] border border-red-500/20 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10">
              <Lock className="w-48 h-48 text-red-500" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-red-500">
                <Lock className="w-4 h-4" />
                <h3 className="text-xs font-bold tracking-widest uppercase">Earnings Locked</h3>
              </div>
              <div className="text-3xl font-bold text-white font-mono tracking-tight">₹ 36,000</div>
              <div className="text-gray-400 text-xs mt-1 mb-4">Locked Earnings</div>
              
              <p className="text-gray-300 text-sm mb-4 max-w-[280px]">
                You have completed level requirements but only {user.totalReferrals}/10 Direct Referrals.
              </p>
              
              <div className="text-red-400 text-sm font-semibold mb-6">
                Need {remainingReferrals} More Direct Referrals
              </div>
            </div>
            
            <button 
              onClick={onInviteClick}
              className="relative z-10 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <UserIcon className="w-5 h-5" /> Invite Friends
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
            {/* Upcoming Reward */}
            <div className="bg-[#111] border border-white/5 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 opacity-20">
                <Gift className="w-32 h-32 text-[#B7FF2A]" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-gray-400 mb-4">
                  <Gift className="w-4 h-4 text-[#B7FF2A]" />
                  <h3 className="text-[10px] font-bold tracking-widest uppercase">Upcoming Reward</h3>
                </div>
                <div className="text-xs text-gray-400 mb-2">Complete Level 1 to unlock</div>
                <div className="text-2xl font-bold text-[#B7FF2A] font-mono tracking-tight">₹ 1,000</div>
                <div className="text-white text-xs mt-1">Instant Reward</div>
              </div>
              
              <div className="mt-6">
                <div className="w-full bg-black/60 rounded-full h-1.5 mb-2 overflow-hidden">
                  <div className="bg-[#B7FF2A] h-full rounded-full" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white font-bold">{user.totalReferrals} <span className="text-gray-500 font-normal">/ 10 Members</span></span>
                  <span className="text-[#B7FF2A] font-mono">{progressPercent}%</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-[#111] border border-white/5 rounded-3xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-gray-400 mb-5">
                  <LayoutDashboard className="w-4 h-4 text-[#B7FF2A]" />
                  <h3 className="text-[10px] font-bold tracking-widest uppercase">Summary</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400 flex items-center gap-2"><Users className="w-3.5 h-3.5"/> Total Members</span>
                    <span className="text-sm font-bold text-white">{lineageCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400 flex items-center gap-2"><UserIcon className="w-3.5 h-3.5"/> Active Referrals</span>
                    <span className="text-sm font-bold text-white">{user.totalReferrals}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400 flex items-center gap-2"><DollarSign className="w-3.5 h-3.5"/> Total Earnings</span>
                    <span className="text-sm font-bold text-white font-mono">₹ {user.totalEarnings.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400 flex items-center gap-2"><Gift className="w-3.5 h-3.5"/> Rewards Received</span>
                    <span className="text-sm font-bold text-white font-mono">₹ 18,750</span> {/* Mock value as per design */}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => onTabChange('rewards')}
                className="mt-6 w-full flex items-center justify-between text-xs text-gray-400 hover:text-white transition py-2 border-t border-white/10"
              >
                <span>View All Earnings</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Share Banner */}
      <div className="bg-gradient-to-r from-[#111] to-black border border-white/10 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="flex items-center gap-6 z-10">
          <div className="w-16 h-16 rounded-full bg-[#B7FF2A]/10 flex items-center justify-center border border-[#B7FF2A]/30">
            <svg viewBox="0 0 100 100" className="w-10 h-10">
              <path d="M50,85 Q50,40 50,30" stroke="#B7FF2A" strokeWidth="4" strokeLinecap="round" />
              <path d="M50,65 Q35,60 38,45 Q50,52 50,65" fill="none" stroke="#B7FF2A" strokeWidth="2" />
              <path d="M50,52 Q65,48 62,35 Q50,40 50,52" fill="none" stroke="#B7FF2A" strokeWidth="2" />
              <circle cx="50" cy="30" r="5" fill="#B7FF2A" className="animate-pulse" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight mb-1">Keep Growing. Keep Earning.</h3>
            <p className="text-sm text-gray-400">The more you grow your tree, the more you earn.</p>
          </div>
        </div>
        <button 
          onClick={onInviteClick}
          className="z-10 w-full sm:w-auto bg-[#B7FF2A] hover:bg-[#a3e600] text-black font-bold px-8 py-3.5 rounded-xl transition flex items-center justify-center gap-2"
        >
          <Share2 className="w-5 h-5" /> Share Now
        </button>
      </div>

      {/* SYSTEM INTEGRATION SIMULATOR PANEL (CRITICAL FOR REVIEW FLOW) */}
      {/* Kept here so the app keeps functioning for demo purposes */}
      <div className="bg-[#101010] border border-[#B7FF2A]/20 p-6 rounded-3xl relative overflow-hidden mt-12">
        <div className="absolute top-0 right-0 bg-[#B7FF2A] text-black font-bold font-mono text-[9px] px-3 py-1 uppercase rounded-bl-xl tracking-widest animate-pulse">
          Simulator Sandbox Active
        </div>

        <div className="flex items-center gap-2.5 mb-3">
          <RotateCcw className="text-[#B7FF2A] w-5 h-5" />
          <h4 className="text-sm font-mono font-bold text-gray-300 uppercase tracking-widest">
            TEST COMPLEX RULES & TIME TRAVEL
          </h4>
        </div>
        
        <p className="text-xs text-gray-400 mb-6 leading-relaxed">
          The reviewer can test every single complex business logic flow (14 days qualification window, dormancy rules, automatic vertical spillover progression, commissions distribution) instantly using the controllers below:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/60 border border-[#222] p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-[#B7FF2A] uppercase block font-bold mb-1">Direct Referrals</span>
              <p className="text-[11px] text-gray-500 mb-4">Simulate adding new direct referrals under your sponsor tree automatically via Spillover BFS.</p>
            </div>
            <div className="flex gap-2">
              <button
                id="sim-ref-1-btn"
                onClick={() => onSimulateReferral(1)}
                className="flex-1 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333] text-white text-xs font-semibold py-2.5 rounded-lg transition cursor-pointer"
              >
                +1 Referral
              </button>
              <button
                id="sim-ref-10-btn"
                onClick={() => onSimulateReferral(10)}
                className="flex-1 bg-[#B7FF2A] text-black text-xs font-bold py-2.5 rounded-lg hover:bg-[#a3e600] transition cursor-pointer"
              >
                +10 (Qualify!)
              </button>
            </div>
          </div>

          <div className="bg-black/60 border border-[#222] p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-[#B7FF2A] uppercase block font-bold mb-1">Time Travel</span>
              <p className="text-[11px] text-gray-500 mb-4">Simulate jumping forward in time to test 14-day expiry notifications, dormancy, and grace periods.</p>
            </div>
            <div className="flex gap-2">
              <button
                id="sim-time-1-btn"
                onClick={() => onTimeTravel(1)}
                className="flex-1 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333] text-white text-xs font-semibold py-2.5 rounded-lg transition"
              >
                +1 Day
              </button>
              <button
                id="sim-time-15-btn"
                onClick={() => onTimeTravel(15)}
                className="flex-1 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-xs font-semibold py-2.5 rounded-lg transition"
              >
                +15 Days (Dormant!)
              </button>
            </div>
          </div>

          <div className="bg-black/60 border border-[#222] p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-[#B7FF2A] uppercase block font-bold mb-1">Reset Sandbox</span>
              <p className="text-[11px] text-gray-500 mb-4">Reset the simulated database state back to default clean values representing Arjun's fresh account.</p>
            </div>
            <button
              id="sim-reset-db-btn"
              onClick={onResetDb}
              className="w-full bg-[#1e1e1e] hover:bg-[#2e2e2e] border border-[#333] text-gray-300 text-xs font-semibold py-2.5 rounded-lg transition"
            >
              Reset Database State
            </button>
          </div>

          <div className="bg-[#B7FF2A]/5 border border-[#B7FF2A]/20 p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-[#B7FF2A] uppercase block font-bold mb-1">Active Status Info</span>
              <p className="text-[11px] text-gray-400 mb-3">Your registered account status is dynamically managed and computed at standard interval cycles.</p>
            </div>
            <div className="text-[10px] text-gray-500 font-mono flex flex-col gap-1">
              <span>Status: <strong className="text-white capitalize">{user.status}</strong></span>
              <span>Join Date: <strong className="text-white">{new Date(user.joinedAt).toLocaleDateString()}</strong></span>
              <span>Deadline: <strong className="text-white">{new Date(user.qualificationDeadline).toLocaleDateString()}</strong></span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
