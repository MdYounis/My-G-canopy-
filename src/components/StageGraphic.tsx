import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Sprout, TreeDeciduous, Trees, Zap, Sparkles, Star, Crown, Egg } from 'lucide-react';

interface StageGraphicProps {
  stage: number;
  className?: string;
}

export function StageGraphic({ stage, className = "w-32 h-32" }: StageGraphicProps) {
  
  const getGraphicConfig = (stageLevel: number) => {
    switch (stageLevel) {
      case 0:
        return {
          icon: <Egg className="w-1/2 h-1/2 text-amber-500/80 drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" strokeWidth={1} />,
          gradient: "from-[#1a1100] to-[#000000]",
          border: "border-amber-500/30",
          shadow: "shadow-[0_0_30px_rgba(245,158,11,0.15)]",
          glowColor: "rgba(245,158,11,0.5)",
          particleColor: "text-amber-500",
        };
      case 1:
        return {
          icon: <Sprout className="w-1/2 h-1/2 text-[#B7FF2A] drop-shadow-[0_0_15px_rgba(183,255,42,0.6)]" strokeWidth={1} />,
          gradient: "from-[#1a2e00] to-[#000000]",
          border: "border-[#B7FF2A]/40",
          shadow: "shadow-[0_0_40px_rgba(183,255,42,0.25)]",
          glowColor: "rgba(183,255,42,0.6)",
          particleColor: "text-[#B7FF2A]",
        };
      case 2:
        return {
          icon: <Leaf className="w-1/2 h-1/2 text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.7)]" strokeWidth={1} />,
          gradient: "from-[#062915] to-[#000000]",
          border: "border-emerald-500/50",
          shadow: "shadow-[0_0_50px_rgba(16,185,129,0.35)]",
          glowColor: "rgba(52,211,153,0.7)",
          particleColor: "text-emerald-400",
        };
      case 3:
        return {
          icon: <TreeDeciduous className="w-1/2 h-1/2 text-[#a3e635] drop-shadow-[0_0_25px_rgba(163,230,53,0.8)]" strokeWidth={1} />,
          gradient: "from-[#1f3000] to-[#000000]",
          border: "border-[#a3e635]/60",
          shadow: "shadow-[0_0_60px_rgba(163,230,53,0.45)]",
          glowColor: "rgba(163,230,53,0.8)",
          particleColor: "text-[#a3e635]",
        };
      case 4:
        return {
          icon: <Trees className="w-[55%] h-[55%] text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.9)]" strokeWidth={1} />,
          gradient: "from-[#291b00] to-[#000000]",
          border: "border-yellow-400/80",
          shadow: "shadow-[0_0_80px_rgba(250,204,21,0.55)]",
          glowColor: "rgba(250,204,21,0.9)",
          particleColor: "text-yellow-400",
        };
      case 5:
      default:
        return {
          icon: <Crown className="w-[60%] h-[60%] text-yellow-300 drop-shadow-[0_0_40px_rgba(253,224,71,1)]" strokeWidth={1} />,
          gradient: "from-[#332200] via-[#111] to-[#000000]",
          border: "border-yellow-300",
          shadow: "shadow-[0_0_100px_rgba(253,224,71,0.7)]",
          glowColor: "rgba(253,224,71,1)",
          particleColor: "text-yellow-300",
        };
    }
  };

  const config = getGraphicConfig(stage);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      
      {/* Outer ambient glow */}
      <motion.div 
        initial={{ opacity: 0.5, scale: 0.9 }}
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ backgroundColor: config.glowColor, opacity: 0.15 }}
      />

      {/* Main Container */}
      <div className={`relative z-10 w-full h-full bg-gradient-to-br ${config.gradient} border ${config.border} rounded-full flex items-center justify-center ${config.shadow} overflow-hidden`}>
        
        {/* Subtle inner ring */}
        <div className={`absolute inset-1 rounded-full border ${config.border} opacity-30`} />
        
        {/* Ground arch at bottom */}
        <div className="absolute bottom-0 w-full h-1/4 bg-gradient-to-t from-black/80 to-transparent rounded-b-full" />
        
        {/* The Icon */}
        <motion.div
          initial={{ y: 5 }}
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-20 flex items-center justify-center w-full h-full"
        >
          {config.icon}
        </motion.div>

        {/* Floating Particles */}
        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className={`absolute top-1/4 left-1/4 ${config.particleColor}`}
        >
          <Sparkles className="w-3 h-3" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className={`absolute top-1/3 right-1/4 ${config.particleColor}`}
        >
          <Star className="w-2 h-2" fill="currentColor" />
        </motion.div>
      </div>
    </div>
  );
}
