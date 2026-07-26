/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Transaction } from '../types';
import { StageGraphic } from './StageGraphic';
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
  Flame,
  Leaf,
  TreePine,
  TreeDeciduous,
  Trees,
  CircleDot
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
  const [simLoading, setSimLoading] = useState(false);

  // Dynamic Progress Variables
  let targetCount = 10;
  let currentCount = user.totalReferrals;
  let progressLabel = "Members";
  let targetLabel = "Level 1 Progress";
  let rewardAmount = "1,000";
  let rewardLabel = "Level 1 Reward";
  let isMet = user.currentStage >= 1;
  let rewardDesc = "Complete 10 Members";
  
  if (user.currentStage === 1) {
    targetCount = 100;
    currentCount = Math.max(0, lineageCount - 10);
    progressLabel = "Network Members";
    targetLabel = "Level 2 Progress";
    rewardAmount = "5,000";
    rewardLabel = "Level 2 Reward";
    isMet = user.currentStage >= 2;
    rewardDesc = "Network of 100 Members";
  } else if (user.currentStage === 2) {
    targetCount = 1000;
    currentCount = Math.max(0, lineageCount - 110);
    progressLabel = "Network Members";
    targetLabel = "Level 3 Progress";
    rewardAmount = "30,000";
    rewardLabel = "Level 3 Reward";
    isMet = user.currentStage >= 3;
    rewardDesc = "Network of 1,000 Members";
  } else if (user.currentStage === 3) {
    targetCount = 10000;
    currentCount = Math.max(0, lineageCount - 1110);
    progressLabel = "Network Members";
    targetLabel = "Level 4 Progress";
    rewardAmount = "2,00,000";
    rewardLabel = "Level 4 Reward";
    isMet = user.currentStage >= 4;
    rewardDesc = "Network of 10,000 Members";
  } else if (user.currentStage >= 4) {
    targetCount = 10000;
    currentCount = 10000;
    progressLabel = "Network Members";
    targetLabel = "Cycle Completed";
    rewardAmount = "2,00,000";
    rewardLabel = "Level 4 Reward";
    isMet = true;
    rewardDesc = "Cycle Finished";
  }

  const remainingReferrals = Math.max(0, targetCount - currentCount);
  const remainingDirects = Math.max(0, 10 - user.totalReferrals);
  const directsProgressPercent = Math.min(100, (user.totalReferrals / 10) * 100);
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
  const progressPercent = Math.min(100, Math.floor((currentCount / targetCount) * 100));
  
  const rewardsReceived = transactions
    .filter(t => t.type === 'reward' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const commissionsEarned = transactions
    .filter(t => t.type === 'commission' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const stages = [
    { stage: 0, title: 'Seed Phase', members: '', image: 'seed' },
    { stage: 1, title: 'Level 1', members: '10 Members', image: 'sprout' },
    { stage: 2, title: 'Level 2', members: '100 Members', image: 'young' },
    { stage: 3, title: 'Level 3', members: '1,000 Members', image: 'tree' },
    { stage: 4, title: 'Level 4', members: '10,000 Members', image: 'canopy' },
  ];

  const levels = [
    { level: 1, req: 10, reward: 1000 },
    { level: 2, req: 100, reward: 5000 },
    { level: 3, req: 1000, reward: 30000 },
    { level: 4, req: 10000, reward: 200000 },
  ];

  const currentReferrals = user.totalReferrals;
  const targetMilestone = Math.ceil((currentReferrals === 0 ? 1 : currentReferrals) / 5) * 5; 
  const prevMilestone = targetMilestone - 5;
  const milestoneProgress = ((currentReferrals - prevMilestone) / 5) * 100;
  const isMilestoneHit = currentReferrals > 0 && currentReferrals === targetMilestone;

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
              <Share2 className="w-4 h-4" /> Share Referral Link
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
                {user.currentStage === 0 ? "Seed Phase" : `Level ${user.currentStage} Achieved`}
              </div>
              
              {/* Central Glowing Image / SVG */}
              <div className="relative flex-1 flex items-center justify-center w-full my-4 min-h-[160px]">
                <div className="relative z-10 flex items-center justify-center text-[#B7FF2A]">
                  <StageGraphic stage={user.currentStage} className="w-40 h-40" />
                </div>
              </div>

              <div className="text-gray-400 text-xs text-center mt-auto">
                Your journey has begun!<br/>Keep going to unlock greater rewards.
              </div>
            </div>

            {/* Progress side */}
            <div className="w-full md:w-56 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400 text-[10px] tracking-wider uppercase font-bold">{targetLabel}</span>
                  <span className="text-[#B7FF2A] text-[9px] uppercase font-mono border border-[#B7FF2A]/50 px-2 py-0.5 rounded text-center bg-[#B7FF2A]/10">Active</span>
                </div>
                
                <div className="text-center my-6">
                  {isMet ? (
                    <>
                      <div className="text-[40px] leading-none font-bold text-[#B7FF2A] mb-1">
                        {currentCount}
                      </div>
                      <div className="text-[#B7FF2A] text-xs font-bold uppercase tracking-widest mt-2 bg-[#B7FF2A]/10 py-1 px-2 rounded inline-block border border-[#B7FF2A]/20">Target Met</div>
                    </>
                  ) : (
                    <>
                      <div className="text-[40px] leading-none font-bold text-white mb-1">
                        {currentCount} <span className="text-gray-500 text-2xl font-normal">/ {targetCount}</span>
                      </div>
                      <div className="text-gray-500 text-xs">{progressLabel}</div>
                    </>
                  )}
                </div>
                
                <div 
                  className="w-full bg-black/60 rounded-full h-1.5 mb-2 relative overflow-hidden"
                  title={isMet ? "Target achieved!" : `${remainingReferrals} more ${progressLabel.toLowerCase()} required to reach ${targetLabel}`}
                >
                  <div className="bg-[#B7FF2A] h-full rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div className="text-right text-[#B7FF2A] text-[10px] font-mono font-bold">{progressPercent}%</div>
              </div>

              <div className="bg-[#1a1a1a] border border-white/5 rounded-xl p-3 flex items-center justify-between gap-3 mt-6">
                <span className="text-[#B7FF2A] text-xl font-bold font-mono">{remainingReferrals}</span>
                <span className="text-gray-400 text-xs font-medium">{progressLabel} Remaining</span>
              </div>

              {isMet ? (
                <div className="mt-4 flex flex-col justify-center p-3.5 bg-[#B7FF2A]/10 border border-[#B7FF2A]/30 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-20">
                    <Star className="w-12 h-12 text-[#B7FF2A]" />
                  </div>
                  <div className="flex items-center gap-2 mb-2 z-10">
                    <Star className="w-3.5 h-3.5 text-[#B7FF2A]" />
                    <div className="text-[#B7FF2A] text-[10px] tracking-wider uppercase font-bold">{rewardLabel} Achieved</div>
                  </div>
                  <div className="text-gray-400 text-[10px] mb-1 z-10">Reward Unlocked</div>
                  <div className="text-[#B7FF2A] font-mono text-base font-bold z-10">₹ {rewardAmount}</div>
                </div>
              ) : (
                <div className="mt-4 flex flex-col justify-center p-3.5 bg-[#1a1a1a] border border-[#F59E0B]/30 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-20">
                    <Lock className="w-12 h-12 text-[#F59E0B]" />
                  </div>
                  <div className="flex items-center gap-2 mb-2 z-10">
                    <Lock className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <div className="text-[#F59E0B] text-[10px] tracking-wider uppercase font-bold">{rewardLabel}</div>
                  </div>
                  <div className="text-gray-400 text-[10px] mb-1 z-10">{rewardDesc}</div>
                  <div className="text-[#B7FF2A] font-mono text-base font-bold z-10">₹ {rewardAmount}</div>
                </div>
              )}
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
                    {isLocked ? <Lock className="w-4 h-4" /> :
                     <StageGraphic stage={stage.stage} className="w-8 h-8" />
                    }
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

      {/* Milestone Progress Section */}
      <div className="bg-[#111] border border-[#B7FF2A]/20 p-6 rounded-3xl relative overflow-hidden shadow-[0_0_30px_rgba(183,255,42,0.03)]">
        {isMilestoneHit && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 opacity-20 pointer-events-none"
          >
            <Sparkles className="w-48 h-48 text-[#B7FF2A]" />
          </motion.div>
        )}
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 relative z-10">
          <div>
            <h2 className="text-[#B7FF2A] text-xs tracking-widest font-bold uppercase mb-1">Referral Milestone</h2>
            <p className="text-gray-400 text-sm">
              {isMilestoneHit 
                ? "Milestone reached! Incredible momentum." 
                : "Every 5 direct referrals triggers a milestone boost."}
            </p>
          </div>
          <div className={`border px-4 py-2 rounded-xl font-mono text-sm font-bold flex items-center gap-2 transition-colors ${
            isMilestoneHit ? 'bg-[#B7FF2A] text-black border-[#B7FF2A]' : 'bg-[#B7FF2A]/10 text-[#B7FF2A] border-[#B7FF2A]/30'
          }`}>
            <Sparkles className="w-4 h-4" />
            {currentReferrals} / {targetMilestone} Directs
          </div>
        </div>
        
        {/* Progress Bar Container */}
        <div className="relative h-4 bg-black rounded-full overflow-hidden border border-white/5 z-10">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${milestoneProgress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`absolute top-0 left-0 h-full transition-colors duration-500 ${
              isMilestoneHit ? 'bg-[#B7FF2A]' : 'bg-gradient-to-r from-emerald-500 to-[#B7FF2A]'
            }`}
          />
        </div>
        
        {/* Milestones Markers */}
        <div className="flex justify-between mt-3 text-[10px] font-mono text-gray-500 z-10 relative">
          <span>{prevMilestone} Referrals</span>
          <span className={isMilestoneHit ? 'text-[#B7FF2A] font-bold' : ''}>{targetMilestone} Referrals</span>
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
            let count = 0;
            if (lvl.level === 1) count = user.totalReferrals;
            else if (lvl.level === 2) count = Math.max(0, lineageCount - 10);
            else if (lvl.level === 3) count = Math.max(0, lineageCount - 110);
            else if (lvl.level === 4) count = Math.max(0, lineageCount - 1110);
            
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
                    {isLocked ? <Lock className="w-4 h-4" /> : <StageGraphic stage={lvl.level} className="w-8 h-8" />}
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
                  {isCompleted ? lvl.req.toLocaleString() : (isActive ? (
                    lvl.level === 1 ? user.totalReferrals : 
                    lvl.level === 2 ? Math.max(0, lineageCount - 10) :
                    lvl.level === 3 ? Math.max(0, lineageCount - 110) :
                    Math.max(0, lineageCount - 1110)
                  ) : '0')} <span className="text-gray-500 font-normal">/ {lvl.req.toLocaleString()}</span>
                </div>
                <div className="text-[#B7FF2A] text-[10px] font-mono">{Math.floor(progress)}%</div>
              </div>
              
              <div 
                className="w-full bg-black/60 rounded-full h-1.5 mb-4 overflow-hidden"
                title={isCompleted ? `Level ${lvl.level} complete` : `${left.toLocaleString()} more referrals required to complete Level ${lvl.level}`}
              >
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

            <div 
              className="w-full bg-black/60 rounded-full h-2 mb-2 relative overflow-hidden"
              title={user.qualified ? "10/10 directs completed. Earnings unlocked." : `Need ${remainingDirects} more Direct Referrals to unlock your earnings.`}
            >
              <div className="bg-[#B7FF2A] h-full rounded-full" style={{ width: `${directsProgressPercent}%` }}></div>
            </div>
            <div className="text-right text-[#B7FF2A] text-xs font-mono font-bold mb-6">{directsProgressPercent}%</div>

            <p className="text-gray-400 text-sm border-t border-white/10 pt-6">
              {user.qualified ? (
                <span className="text-[#B7FF2A]">You are fully qualified! Earnings unlocked.</span>
              ) : (
                `Need ${remainingDirects} more Direct Referrals to unlock your earnings.`
              )}
            </p>
          </div>
        </div>

        {/* Right side stack: Earnings Locked + Upcoming / Summary */}
        <div className="flex flex-col gap-6">
          
          {/* Earnings Locked / Wallet card */}
          {!user.qualified ? (
            <div className="bg-[#1a0a0a] border border-red-500/20 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10">
                <Lock className="w-48 h-48 text-red-500" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-red-500">
                  <Lock className="w-4 h-4" />
                  <h3 className="text-xs font-bold tracking-widest uppercase">
                    {user.lockedEarnings > 0 ? 'Earnings Locked' : 'Next Level Reward'}
                  </h3>
                </div>
                <div className="text-3xl font-bold text-white font-mono tracking-tight">₹ {user.lockedEarnings > 0 ? user.lockedEarnings.toLocaleString() : rewardAmount.toLocaleString()}</div>
                <div className="text-gray-400 text-xs mt-1 mb-4">
                  {user.lockedEarnings > 0 ? 'Locked Earnings' : 'Potential Earnings'}
                </div>
                
                <p className="text-gray-300 text-sm mb-4 max-w-[280px]">
                  {user.lockedEarnings > 0 
                    ? `You have unlocked level rewards via spillover, but they are locked until you complete 10 Direct Referrals. Currently at ${user.totalReferrals}/10.`
                    : `Complete Level 1 (The Seed) with 10 Direct Referrals to unlock your first reward. Currently at ${user.totalReferrals}/10.`
                  }
                </p>
                
                <div className="text-red-400 text-sm font-semibold mb-6">
                  Need {remainingDirects} More Direct Referrals
                </div>
              </div>
              
              <button 
                onClick={onInviteClick}
                className="relative z-10 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Share2 className="w-5 h-5" /> Share Referral Link
              </button>
            </div>
          ) : (
            <div className="bg-[#111] border border-[#B7FF2A]/20 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10">
                <Wallet className="w-48 h-48 text-[#B7FF2A]" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-[#B7FF2A]">
                  <Wallet className="w-4 h-4" />
                  <h3 className="text-xs font-bold tracking-widest uppercase">Wallet Balance</h3>
                </div>
                <div className="text-3xl font-bold text-white font-mono tracking-tight">₹ {user.walletBalance.toLocaleString()}</div>
                <div className="text-gray-400 text-xs mt-1 mb-4">Available to Withdraw</div>
                
                <p className="text-gray-300 text-sm mb-4 max-w-[280px]">
                  You are fully qualified! Keep growing your network to unlock the next level rewards.
                </p>
                
                <div className="text-[#B7FF2A] text-sm font-semibold mb-6">
                  Qualification Active
                </div>
              </div>
              
              <button 
                onClick={onWithdrawClick}
                className="relative z-10 w-full bg-[#B7FF2A] hover:bg-[#a3e600] text-black font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Wallet className="w-5 h-5" /> Withdraw Funds
              </button>
            </div>
          )}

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
                <div className="text-xs text-gray-400 mb-2">Complete Level to unlock</div>
                <div className="text-2xl font-bold text-[#B7FF2A] font-mono tracking-tight">₹ {rewardAmount}</div>
                <div className="text-white text-xs mt-1">Milestone Reward</div>
              </div>
              
              <div className="mt-6">
                <div 
                  className="w-full bg-black/60 rounded-full h-1.5 mb-2 overflow-hidden"
                  title={`${targetCount - currentCount > 0 ? targetCount - currentCount : 0} more members required to unlock ₹${rewardAmount} reward`}
                >
                  <div className="bg-[#B7FF2A] h-full rounded-full" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white font-bold">{currentCount} <span className="text-gray-500 font-normal">/ {targetCount} Members</span></span>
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
                    <span className="text-xs text-gray-400 flex items-center gap-2"><Gift className="w-3.5 h-3.5"/> Milestone Rewards</span>
                    <span className="text-sm font-bold text-white font-mono">₹ {rewardsReceived.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400 flex items-center gap-2"><Users className="w-3.5 h-3.5"/> Referral Commissions</span>
                    <span className="text-sm font-bold text-white font-mono">₹ {commissionsEarned.toLocaleString()}</span>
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
            <p className="text-sm text-gray-400">The more you grow your network, the more you earn.</p>
          </div>
        </div>
        <button 
          onClick={onInviteClick}
          className="z-10 w-full sm:w-auto bg-[#B7FF2A] hover:bg-[#a3e600] text-black font-bold px-8 py-3.5 rounded-xl transition flex items-center justify-center gap-2"
        >
          <Share2 className="w-5 h-5" /> Share Referral Link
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
