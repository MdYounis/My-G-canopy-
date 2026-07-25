import React from 'react';
import { Leaf, Sprout, TreePine, TreeDeciduous, Trees, Zap, Sparkles, Star } from 'lucide-react';

interface StageGraphicProps {
  stage: number;
  className?: string;
}

export function StageGraphic({ stage, className = "w-32 h-32" }: StageGraphicProps) {
  switch (stage) {
    case 0:
      return (
        <div className={`relative flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-[#B7FF2A]/20 blur-2xl rounded-full"></div>
          <div className="relative z-10 w-full h-full bg-gradient-to-br from-[#1a2e00] to-[#0a1100] border border-[#B7FF2A]/30 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(183,255,42,0.15)]">
            <Leaf className="w-1/2 h-1/2 text-[#B7FF2A] opacity-80" strokeWidth={1.5} />
          </div>
        </div>
      );
    case 1:
      return (
        <div className={`relative flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-[#B7FF2A]/30 blur-2xl rounded-full"></div>
          <div className="relative z-10 w-full h-full bg-gradient-to-br from-[#2a4500] to-[#0a1100] border border-[#B7FF2A]/50 rounded-[2rem] flex items-center justify-center shadow-[0_0_40px_rgba(183,255,42,0.2)] rotate-3">
            <Sprout className="w-1/2 h-1/2 text-[#B7FF2A]" strokeWidth={1.5} />
            <Sparkles className="absolute top-2 right-2 w-5 h-5 text-white/50" />
          </div>
        </div>
      );
    case 2:
      return (
        <div className={`relative flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-emerald-500/30 blur-2xl rounded-full"></div>
          <div className="relative z-10 w-full h-full bg-gradient-to-br from-emerald-900 to-black border border-emerald-500/50 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.3)]">
            <TreePine className="w-1/2 h-1/2 text-emerald-400" strokeWidth={1.5} />
            <Zap className="absolute bottom-2 right-4 w-6 h-6 text-[#B7FF2A]" fill="#B7FF2A" />
          </div>
        </div>
      );
    case 3:
      return (
        <div className={`relative flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-cyan-500/30 blur-2xl rounded-full"></div>
          <div className="relative z-10 w-full h-full bg-gradient-to-br from-cyan-900 to-black border border-cyan-400/50 rounded-3xl flex items-center justify-center shadow-[0_0_60px_rgba(34,211,238,0.3)] -rotate-3">
            <TreeDeciduous className="w-1/2 h-1/2 text-cyan-300" strokeWidth={1.5} />
            <Star className="absolute top-3 right-3 w-6 h-6 text-yellow-400" fill="#facc15" />
          </div>
        </div>
      );
    case 4:
    default:
      return (
        <div className={`relative flex items-center justify-center ${className}`}>
          <div className="absolute inset-0 bg-purple-500/40 blur-3xl rounded-full"></div>
          <div className="relative z-10 w-full h-full bg-gradient-to-br from-purple-900 via-[#111] to-black border border-purple-500/60 rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(168,85,247,0.4)]">
            <Trees className="w-[60%] h-[60%] text-purple-300" strokeWidth={1.5} />
            <Sparkles className="absolute -top-1 right-2 w-8 h-8 text-yellow-300 animate-pulse" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Max Canopy
            </div>
          </div>
        </div>
      );
  }
}
