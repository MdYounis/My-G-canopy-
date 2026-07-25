/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User } from '../types';
import { Clock, ShieldAlert, CheckCircle, HelpCircle, AlertTriangle } from 'lucide-react';

interface ChallengeTabProps {
  user: User;
  onSimulateReferral: (count: number) => void;
  onReactivateClick: () => void;
}

export default function ChallengeTab({ user, onSimulateReferral, onReactivateClick }: ChallengeTabProps) {
  const msDiff = new Date(user.qualificationDeadline).getTime() - new Date().getTime();
  const daysDiff = Math.ceil(msDiff / (1000 * 60 * 60 * 24));
  const remainingReferrals = Math.max(0, 10 - user.totalReferrals);

  return (
    <div className="space-y-6">
      
      {/* Active challenge clock */}
      {user.qualified ? (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-3xl text-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <CheckCircle className="text-emerald-400 w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">Challenge Completed!</h3>
          <p className="text-sm text-[#B7FF2A] font-mono tracking-wider uppercase font-bold">STAGE 1 PIONEER QUALIFIED</p>
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
            Congratulations! You successfully completed your 10 direct referrals within the 14-day qualification window. Your earnings, leaderboard access, and spin wheel rewards are permanently unlocked.
          </p>
        </div>
      ) : user.status === 'dormant' ? (
        <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-3xl text-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center mx-auto">
            <ShieldAlert className="text-red-400 w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-red-400 uppercase tracking-wide">STATUS: DORMANT</h3>
          <p className="text-sm text-red-300 font-mono tracking-wider uppercase">Gate window has expired</p>
          
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
            Your 14-day window to secure 10 direct referrals has expired. Earning features are currently frozen. However, your active membership ensures you still retain full Learning Hub and VIP Community access.
          </p>

          <div className="pt-4 space-y-3">
            <button
              id="challenge-reactivate-btn"
              onClick={onReactivateClick}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl transition duration-150 shadow-lg shadow-red-500/10 text-xs"
            >
              Reactivate Account (Restart Challenge)
            </button>
            <span className="text-[10px] text-gray-500 block">
              Reactivation resets your referral counter to 0 and starts a brand-new 14-day window.
            </span>
          </div>
        </div>
      ) : (
        <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 sm:p-8 rounded-3xl max-w-2xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider font-mono">14-DAY COUNTDOWN GATE CHALLENGE</h3>
            <p className="text-xs text-gray-400">Secure 10 direct referrals to permanently unlock payouts and features.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Clock circle graphic */}
            <div className="bg-black/60 border border-[#222] p-6 rounded-2xl text-center flex flex-col items-center justify-center min-h-[220px]">
              <Clock className="text-[#B7FF2A] w-10 h-10 mb-4 stroke-[1.5] animate-pulse" />
              <div className="text-4xl font-mono font-bold text-white tracking-tight">
                {daysDiff > 0 ? `${daysDiff} Days` : '0 Days'}
              </div>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-1">REMAINING DEADLINE</span>
              
              <div 
                className="w-full bg-[#111] h-1.5 rounded-full mt-6 overflow-hidden border border-[#222]"
                title={`${daysDiff > 0 ? daysDiff : 0} days remaining out of 14 days deadline`}
              >
                <div 
                  className="h-full bg-[#B7FF2A]"
                  style={{ width: `${Math.max(0, (daysDiff / 14) * 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Referral Progress box */}
            <div className="bg-black/60 border border-[#222] p-6 rounded-2xl text-center flex flex-col items-center justify-center min-h-[220px]">
              <span className="text-3xl font-mono font-bold text-[#B7FF2A]">
                {user.totalReferrals} / 10
              </span>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-1">DIRECT REFERRALS COMPLETE</span>

              <p className="text-xs text-gray-400 mt-4 leading-relaxed max-w-xs">
                You need <strong>{remainingReferrals} more direct referrals</strong> within your active deadline window to qualify.
              </p>

              <button
                id="challenge-add-referral-btn"
                onClick={() => onSimulateReferral(1)}
                className="bg-[#B7FF2A] hover:bg-[#a3e620] text-black text-xs font-bold py-2.5 px-6 rounded-xl transition duration-150 shadow-md shadow-[#B7FF2A]/10 mt-6 cursor-pointer"
              >
                Simulate 1 Referral Invitation
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Rules section */}
      <div className="max-w-2xl mx-auto bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl space-y-4">
        <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#B7FF2A]" /> CHALLENGE RULES & PSYCHOLOGY
        </h4>

        <div className="divide-y divide-[#151515] text-xs text-gray-400 space-y-3.5">
          <div className="pt-3">
            <strong className="text-white block mb-0.5">Why does this rule exist?</strong>
            We prioritize active participation over passive financial speculation. This ensures only highly committed leaders unlock payouts, maintaining community quality.
          </div>
          <div className="pt-3">
            <strong className="text-white block mb-0.5">What is Sponsor vs Placement?</strong>
            Sponsor means who invited the person directly. Placement determines where they sit in the vertical lineage. Spillover automatically places extra referrals in weak branches.
          </div>
          <div className="pt-3">
            <strong className="text-white block mb-0.5">What is the dormant cooldown period?</strong>
            If you miss the 14-day deadline, you become dormant. A 60-day cooldown starts, during which you can still learn. After cooldown, you can click "Reactivate" to restart from zero.
          </div>
        </div>
      </div>

    </div>
  );
}
