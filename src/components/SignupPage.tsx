import React, { useState } from 'react';
import { Mail, Phone, User, ArrowRight, ShieldCheck } from 'lucide-react';

interface SignupPageProps {
  onLoginSuccess: (user: any) => void;
  onNavigateToLogin: () => void;
}

export default function SignupPage({ onLoginSuccess, onNavigateToLogin }: SignupPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sponsorEmail, setSponsorEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, sponsorEmail })
      });

      const data = await response.json();
      
      if (response.ok) {
        // Auto login after signup
        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: 'password' })
        });
        const loginData = await loginRes.json();
        if (loginRes.ok) {
          onLoginSuccess(loginData.user);
        } else {
          setError(loginData.error || 'Auto-login failed. Please sign in manually.');
        }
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
          Create Account
        </h2>
        <p className="text-sm text-gray-500 mt-2 text-center max-w-[280px]">
          Join The Growth Canopy. Start learning and growing today.
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs mb-6 text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1.5">Full Name</label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 text-gray-500 w-4 h-4" />
            <input
              id="signup-name"
              type="text"
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-black/60 border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3.5 text-gray-500 w-4 h-4" />
            <input
              id="signup-email"
              type="email"
              placeholder="e.g. rahul@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-black/60 border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1.5">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-3.5 text-gray-500 w-4 h-4" />
            <input
              id="signup-phone"
              type="tel"
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full bg-black/60 border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1.5">
            Sponsor Email (Optional)
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 text-gray-500 w-4 h-4" />
            <input
              id="signup-sponsor"
              type="email"
              placeholder="Leave empty for platform default"
              value={sponsorEmail}
              onChange={e => setSponsorEmail(e.target.value)}
              className="w-full bg-black/60 border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
            />
          </div>
          <span className="text-[10px] text-gray-500 mt-1 block">
            Assigns your vertical placement tree lineage.
          </span>
        </div>

        <button
          id="auth-submit-btn"
          type="submit"
          disabled={loading}
          className="w-full bg-[#B7FF2A] text-black font-semibold py-3.5 rounded-xl hover:bg-[#a3e620] disabled:opacity-50 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#B7FF2A]/10 mt-4"
        >
          {loading ? 'Processing...' : 'Sign Up & Get Started'}
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      <div className="text-center mt-6">
        <button
          onClick={onNavigateToLogin}
          className="text-xs text-gray-400 hover:text-white underline transition"
        >
          Already have an account? Sign In
        </button>
      </div>
    </div>
  );
}
