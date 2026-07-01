import React, { useState } from 'react';
import { Mail, Key, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: any) => void;
  onNavigateToSignup: () => void;
  onClose?: () => void;
}

export default function LoginPage({ onLoginSuccess, onNavigateToSignup, onClose }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Built-in demo accounts to switch state immediately
  const DEMO_PROFILES = [
    {
      name: "Arjun Malhotra",
      role: "User (Active - Stage 1)",
      email: "arjun@growthcanopy.com",
      statusText: "6 / 10 referrals completed. Has 9 days left on 14-day qualification countdown!",
      color: "border-[#B7FF2A]/30 text-[#B7FF2A]"
    },
    {
      name: "Rohit Verma",
      role: "User (Active - Stage 2 Builder)",
      email: "rohit@growthcanopy.com",
      statusText: "Fully qualified. Completed 12 directs and 100+ tree members. Highly successful.",
      color: "border-emerald-500/30 text-emerald-400"
    },
    {
      name: "Aman Verma",
      role: "User (Dormant / Unqualified)",
      email: "aman@growthcanopy.com",
      statusText: "Joined 25 days ago, failed 10-referral gate. Locked earnings. Needs reactivation!",
      color: "border-red-500/30 text-red-400"
    },
    {
      name: "Growth Admin",
      role: "Platform Administrator",
      email: "admin@growthcanopy.com",
      statusText: "Has full panel rights to adjust user states, process payouts, and inspect analytics.",
      color: "border-amber-500/30 text-amber-400"
    }
  ];

  const handleDemoLogin = async (demoEmail: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: demoEmail, password: 'password' })
      });
      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'password' })
      });

      const data = await response.json();
      
      if (response.ok) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch (err) {
      setError('Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0f1115] border border-gray-800 rounded-3xl w-full max-w-md p-8 shadow-2xl relative flex flex-col z-10">
      
      <div className="flex flex-col items-center justify-center mb-8">
        <div className="w-16 h-16 bg-[#B7FF2A]/10 border border-[#B7FF2A]/20 rounded-2xl flex items-center justify-center mb-4">
          <ShieldCheck className="text-[#B7FF2A] w-8 h-8 stroke-[1.5]" />
        </div>
        <h2 className="text-2xl font-extrabold text-white text-center tracking-tight">
          Welcome Back
        </h2>
        <p className="text-sm text-gray-500 mt-2 text-center max-w-[280px]">
          Sign in to access your dashboard and continue your growth journey.
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs mb-6 text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3.5 text-gray-500 w-4 h-4" />
            <input
              id="auth-email"
              type="email"
              placeholder="e.g. arjun@growthcanopy.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-black/60 border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
            />
          </div>
        </div>

        <button
          id="auth-submit-btn"
          type="submit"
          disabled={loading}
          className="w-full bg-[#B7FF2A] text-black font-semibold py-3.5 rounded-xl hover:bg-[#a3e620] disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#B7FF2A]/10 mt-2"
        >
          {loading ? 'Processing...' : 'Sign In'}
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      <div className="text-center mt-4">
        <button
          onClick={onNavigateToSignup}
          className="text-xs text-gray-400 hover:text-white underline transition"
        >
          Don't have an account? Sign Up
        </button>
      </div>

      {/* QUICK DEMO SWITCHER */}
      <div className="mt-8 pt-6 border-t border-[#1a1a1a]">
        <div className="flex items-center justify-center gap-2 mb-3">
          <HelpCircle className="w-4 h-4 text-[#B7FF2A]" />
          <h4 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-widest">
            SIMULATE DEMO PROFILES
          </h4>
        </div>
        
        <p className="text-[10px] text-gray-500 text-center mb-4">
          Experience the exact visual states described in the product rules instantly:
        </p>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {DEMO_PROFILES.map((profile, idx) => (
            <button
              key={idx}
              onClick={() => handleDemoLogin(profile.email)}
              className={`w-full text-left bg-black/40 border ${profile.color} p-2.5 rounded-xl hover:bg-black/80 transition duration-150 flex flex-col`}
            >
              <div className="flex justify-between items-center w-full">
                <span className="text-xs font-bold text-white">{profile.name}</span>
                <span className="text-[9px] font-mono uppercase bg-[#111] px-1.5 py-0.5 rounded border border-[#222]">
                  {profile.role}
                </span>
              </div>
              <span className="text-[10px] text-gray-400 mt-1 leading-tight">
                {profile.statusText}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
