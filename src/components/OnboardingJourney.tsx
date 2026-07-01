/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sprout, Target, Network, ArrowRight, ShieldCheck } from 'lucide-react';

interface OnboardingJourneyProps {
  onComplete: () => void;
  userName: string;
}

export default function OnboardingJourney({ onComplete, userName }: OnboardingJourneyProps) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: <Sprout className="w-12 h-12 text-[#B7FF2A] stroke-[2]" />,
      title: "Stage 0: The Seed stage",
      subtitle: "Welcome back, " + userName + "! 👋",
      description: "You have successfully planted your seed in The Growth Canopy. Your primary goal is to nurture this seed and grow it into a massive, rewards-bearing canopy. The formula is simple: Join. Learn. Qualify. Grow. Rise.",
      highlights: [
        "Prepaid ₹500 monthly membership unlocks unlimited high-quality courses",
        "Access to the VIP community & active vertical lineage spot",
        "Direct referrals count for monthly leaderboard ranks and spins"
      ]
    },
    {
      icon: <Target className="w-12 h-12 text-[#B7FF2A] stroke-[2]" />,
      title: "The 14-Day Qualification Gate",
      subtitle: "Your first milestone challenge",
      description: "To unlock payout rewards, you must complete 10 direct referrals within your first 14 days. This is a one-time gate requirement. If completed successfully, your earning potential is unlocked forever!",
      highlights: [
        "14-day countdown begins immediately from your registration date",
        "If you miss the gate: you go dormant (rewards and leaderboard lock)",
        "Dormant is not deleted! You keep learning and can reactivate after cooldown"
      ]
    },
    {
      icon: <Network className="w-12 h-12 text-[#B7FF2A] stroke-[2]" />,
      title: "The Power of Vertical Spillover",
      subtitle: "You never grow alone",
      description: "Unlike traditional hierarchies, spillovers guarantee teamwork. If your sponsor refers extra members, they don't block you; they spill over to fill the nearest available weak spots inside your own lineage tree vertically, helping you complete stages!",
      highlights: [
        "Direct referrals boost your monthly leaderboard rankings & spin wheel spins",
        "Spillover placements complete your stages for major milestone payouts",
        "Shared progress benefits senior sponsors and junior downlines alike"
      ]
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const current = steps[step];

  return (
    <div className="max-w-xl w-full mx-auto bg-[#0d0d0d] border border-[#1a1a1a] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center">
      
      {/* Upper line markers */}
      <div className="flex gap-2 max-w-xs mx-auto mb-8">
        {steps.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 flex-1 rounded-full transition duration-300 ${idx === step ? 'bg-[#B7FF2A] shadow-lg shadow-[#B7FF2A]/20' : 'bg-[#1e1e1e]'}`}
          ></div>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-2xl bg-[#B7FF2A]/5 border border-[#B7FF2A]/20 flex items-center justify-center mb-6">
          {current.icon}
        </div>

        <h3 className="text-2xl font-bold text-white mb-1">{current.title}</h3>
        <span className="text-xs text-[#B7FF2A] font-mono tracking-wider block mb-4 uppercase">{current.subtitle}</span>
        
        <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-md mx-auto">
          {current.description}
        </p>

        {/* Highlights boxes */}
        <div className="space-y-2.5 w-full text-left mb-8 bg-black/40 border border-[#1a1a1a] p-4.5 rounded-2xl">
          {current.highlights.map((text, idx) => (
            <div key={idx} className="flex gap-2.5 text-xs text-gray-300">
              <ShieldCheck className="w-4 h-4 text-[#B7FF2A] flex-shrink-0 mt-0.5" />
              <span>{text}</span>
            </div>
          ))}
        </div>

        <button
          id="onboarding-next-btn"
          onClick={handleNext}
          className="w-full bg-[#B7FF2A] text-black font-semibold py-3.5 rounded-xl hover:bg-[#a3e620] transition duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#B7FF2A]/10 text-sm"
        >
          {step === steps.length - 1 ? "Let's Get Started" : "Continue"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
