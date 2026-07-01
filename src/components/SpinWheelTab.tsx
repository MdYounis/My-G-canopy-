/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, SpinPrize } from '../types';
import { HelpCircle, Star, Sparkles, Compass, AlertTriangle } from 'lucide-react';

interface SpinWheelTabProps {
  user: User;
  onSpinSubmit: () => Promise<{ prize: any, user: any }>;
  onTabChange: (tab: string) => void;
}

export default function SpinWheelTab({ user, onSpinSubmit, onTabChange }: SpinWheelTabProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [wonPrize, setWonPrize] = useState<SpinPrize | null>(null);
  const [error, setError] = useState('');

  // Define segments for visual wheel matching backend
  const SEGMENTS: SpinPrize[] = [
    { id: '1', name: '₹500 Cash Boost', type: 'cash', value: 500, color: '#B7FF2A' },
    { id: '2', name: 'Premium branding course', type: 'course', value: 1500, color: '#111' },
    { id: '3', name: 'Double Spillover Power', type: 'spillover', value: 0, color: '#F59E0B' },
    { id: '4', name: '₹1,000 Milestone Bonus', type: 'cash', value: 1000, color: '#FFFFFF' },
    { id: '5', name: 'VIP Webinar Pass', type: 'course', value: 500, color: '#222' },
    { id: '6', name: 'Try Again Next Month', type: 'try_again', value: 0, color: '#B7FF2A' }
  ];

  const handleSpinClick = async () => {
    if (spinning) return;
    if (user.spinsRemaining <= 0) {
      setError("No remaining spins this month. Earn spins by qualifying in the Top 10 on the monthly leaderboard!");
      return;
    }
    setError('');
    setWonPrize(null);
    setSpinning(true);

    try {
      const res = await onSpinSubmit();
      
      // Calculate angle offset to land exactly on the correct segment
      // Segment count is 6. Each segment is 60 degrees.
      // We want to align the pointer (which points to the top: 0 degrees) with the selected segment
      const prizeName = res.prize.name;
      const targetSegmentIdx = SEGMENTS.findIndex(s => s.name === prizeName);
      
      // To center the segment on the pointer:
      // Segments are arranged clockwise. Segment 0 is from 0 to 60 deg, etc.
      // We add 5-8 full spins for excitement (360 * 6 = 2160 deg)
      const segmentAngle = 360 / SEGMENTS.length;
      const targetAngle = 360 - (targetSegmentIdx * segmentAngle) - (segmentAngle / 2);
      const totalRotation = 2160 + targetAngle;

      setRotationAngle(totalRotation);

      setTimeout(() => {
        setSpinning(false);
        setWonPrize(SEGMENTS[targetSegmentIdx]);
      }, 4000); // 4 seconds spin animation

    } catch (err: any) {
      setError(err.message || "Failed to trigger spin");
      setSpinning(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      
      {/* Tab Header */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl text-center space-y-2">
        <h3 className="text-xl font-bold text-white uppercase tracking-wider font-mono">REWARD SPIN WHEEL</h3>
        <p className="text-xs text-gray-400">Spin the wheel to win instant cash credits, exclusive educational passes, or spillover multiplier buffs.</p>
        
        <div className="pt-3 flex justify-center items-center gap-2">
          <span className="text-xs font-mono bg-black/60 border border-[#222] px-3.5 py-1.5 rounded-xl text-gray-400">
            Spins remaining: <strong className="text-[#B7FF2A] font-extrabold">{user.spinsRemaining}</strong>
          </span>
          <button
            onClick={() => onTabChange('leaderboard')}
            className="text-xs font-mono hover:underline text-gray-500 font-semibold flex items-center gap-1"
          >
            How to earn spins? <HelpCircle className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-2xl text-center">
          {error}
        </div>
      )}

      {/* Main Wheel Visual */}
      <div className="bg-gradient-to-b from-[#0d0d0d] to-[#050505] border border-[#1a1a1a] p-8 rounded-3xl relative flex flex-col items-center justify-center overflow-hidden min-h-[440px]">
        
        {/* Background rays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#B7FF2A]/5 via-transparent to-transparent opacity-40"></div>

        {/* Pointer at the top */}
        <div className="absolute top-8 z-10 flex flex-col items-center">
          <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-red-500 filter drop-shadow(0 4px 6px rgba(0,0,0,0.5))"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-white -mt-2"></div>
        </div>

        {/* Spin Circle */}
        <div className="relative w-72 h-72 rounded-full border-[8px] border-[#111] shadow-2xl overflow-hidden bg-[#070707] flex items-center justify-center">
          {/* Outer glowing border ring */}
          <div className="absolute inset-0 rounded-full border-2 border-[#B7FF2A]/20 animate-pulse-neon"></div>

          {/* SVG representation of rotating wedges */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full transform origin-center transition-all"
            style={{ 
              transform: `rotate(${rotationAngle}deg)`, 
              transition: spinning ? 'transform 4s cubic-bezier(0.1, 0.8, 0.1, 1)' : 'none' 
            }}
          >
            {SEGMENTS.map((seg, idx) => {
              const startAngle = idx * 60;
              const radStart = (startAngle * Math.PI) / 180;
              const radEnd = ((startAngle + 60) * Math.PI) / 180;
              
              const x1 = 50 + 50 * Math.cos(radStart);
              const y1 = 50 + 50 * Math.sin(radStart);
              const x2 = 50 + 50 * Math.cos(radEnd);
              const y2 = 50 + 50 * Math.sin(radEnd);

              const pathData = `M50,50 L${x1},${y1} A50,50 0 0,1 ${x2},${y2} Z`;

              // Render text on wedge
              const textAngle = startAngle + 30;
              const radText = (textAngle * Math.PI) / 180;
              const textX = 50 + 32 * Math.cos(radText);
              const textY = 50 + 32 * Math.sin(radText);

              return (
                <g key={idx}>
                  <path d={pathData} fill={seg.color} opacity={idx % 2 === 0 ? 0.95 : 0.75} stroke="#050505" strokeWidth="0.5" />
                  <text 
                    x={textX} 
                    y={textY} 
                    fill={seg.color === '#FFFFFF' || seg.color === '#B7FF2A' ? '#000000' : '#ffffff'} 
                    fontSize="3.2" 
                    fontWeight="bold"
                    textAnchor="middle"
                    transform={`rotate(${textAngle + 90}, ${textX}, ${textY})`}
                  >
                    {seg.value > 0 ? `₹${seg.value}` : '🎁'}
                  </text>
                </g>
              );
            })}
            
            {/* Inner pin wheel core */}
            <circle cx="50" cy="50" r="10" fill="#050505" stroke="rgba(183, 255, 42, 0.3)" strokeWidth="1" />
          </svg>

          {/* Core static text button */}
          <button 
            id="wheel-center-spin-btn"
            onClick={handleSpinClick}
            disabled={spinning || user.spinsRemaining <= 0}
            className="absolute z-20 w-16 h-16 rounded-full bg-[#B7FF2A] hover:bg-[#a3e620] disabled:bg-[#111] text-black disabled:text-gray-600 font-extrabold text-xs shadow-lg flex flex-col items-center justify-center transition border-4 border-[#050505] disabled:border-[#151515] cursor-pointer"
          >
            <Compass className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
            <span className="text-[9px] uppercase tracking-wider font-mono mt-0.5">SPIN</span>
          </button>
        </div>

        {/* Won Prize Celebration Modal */}
        {wonPrize && (
          <div className="absolute inset-0 bg-[#050505]/95 flex flex-col items-center justify-center text-center p-6 space-y-4 z-30 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-[#B7FF2A]/10 border border-[#B7FF2A]/30 flex items-center justify-center">
              <Sparkles className="text-[#B7FF2A] w-7 h-7" />
            </div>
            
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest block mb-1">CONGRATULATIONS!</span>
              <h4 className="text-2xl font-extrabold text-[#B7FF2A]">{wonPrize.name}</h4>
              <p className="text-xs text-gray-400 mt-2 max-w-xs mx-auto">
                {wonPrize.type === 'cash' 
                  ? `₹${wonPrize.value.toLocaleString()} has been added to your ledger wallet. Check your statement inside the Rewards ledger!`
                  : `Your specialized pass for "${wonPrize.name}" is unlocked inside your profile settings. Let's build and learn together.`}
              </p>
            </div>

            <button 
              id="won-prize-claim-btn"
              onClick={() => { setWonPrize(null); onTabChange('rewards'); }}
              className="bg-[#B7FF2A] text-black font-semibold text-xs px-6 py-2.5 rounded-xl hover:bg-[#a3e620] transition cursor-pointer"
            >
              Claim & View Ledger Balance
            </button>
          </div>
        )}

        {/* Instructions */}
        {user.spinsRemaining <= 0 && !wonPrize && (
          <div className="mt-8 flex items-center gap-2.5 bg-[#111] border border-[#222] p-4 rounded-xl max-w-xs text-xs text-gray-400">
            <AlertTriangle className="text-amber-500 w-5 h-5 flex-shrink-0" />
            <span>Spins are earned every month based on direct sponsor counts. Climb the monthly leaderboard to claim yours!</span>
          </div>
        )}

      </div>

    </div>
  );
}
