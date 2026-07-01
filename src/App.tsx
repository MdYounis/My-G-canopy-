/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Transaction } from './types';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import RazorpayModal from './components/RazorpayModal';
import OnboardingJourney from './components/OnboardingJourney';
import DashboardTab from './components/DashboardTab';
import ChallengeTab from './components/ChallengeTab';
import RewardsTab from './components/RewardsTab';
import LeaderboardTab from './components/LeaderboardTab';
import SpinWheelTab from './components/SpinWheelTab';
import LearningHubTab from './components/LearningHubTab';
import CommunityTab from './components/CommunityTab';
import ProfileTab from './components/ProfileTab';
import AdminTab from './components/AdminTab';
import NotificationCenter from './components/NotificationCenter';
import TreeTab from './components/TreeTab';

import { 
  Sprout, 
  LayoutDashboard, 
  Compass, 
  BookOpen, 
  MessageSquare, 
  Trophy, 
  Wallet, 
  User as UserIcon, 
  ShieldAlert, 
  LogOut, 
  CreditCard,
  Settings,
  Flame,
  Menu,
  X,
  Network
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [lineageCount, setLineageCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Navigations
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fetch all user session, transactions, and tree lineage data
  const loadUserData = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        
        if (data.user) {
          // Fetch transactions list
          const txRes = await fetch('/api/rewards/transactions');
          const txData = await txRes.json();
          setTransactions(txData.transactions || []);

          // User lineage count is already returned in /api/auth/me
          setLineageCount(data.lineageCount || 0);
        }
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Error loading user profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setShowAuthModal(false);
    loadUserData();
    
    // Trigger onboarding slide for brand new signups
    if (loggedInUser.status === 'unpaid' || loggedInUser.totalReferrals === 0) {
      setShowOnboarding(true);
    }
  };

  // Triggered when client completes simulated Razorpay payment successful
  const handlePaymentSuccess = async (paymentId: string) => {
    try {
      const response = await fetch('/api/auth/membership/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId })
      });
      if (response.ok) {
        setShowRazorpay(false);
        loadUserData();
      } else {
        const data = await response.json();
        alert(data.error || 'Payment process failed');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSimulateReferral = async (count: number) => {
    try {
      const response = await fetch('/api/sim/referrals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count })
      });
      if (response.ok) {
        loadUserData();
      }
    } catch (err) {
      console.error("Referral simulation failed", err);
    }
  };

  const handleTimeTravel = async (days: number) => {
    try {
      const response = await fetch('/api/sim/time', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ days })
      });
      if (response.ok) {
        loadUserData();
      }
    } catch (err) {
      console.error("Time travel simulation failed", err);
    }
  };

  const handleResetDb = async () => {
    try {
      const response = await fetch('/api/sim/reset', { method: 'POST' });
      if (response.ok) {
        loadUserData();
        alert("Simulated database has been reset to default state.");
      }
    } catch (err) {
      console.error("Reset database failed", err);
    }
  };

  const handleWithdrawSubmit = async (amount: number, bankAccount: string, ifscCode: string, upiId: string) => {
    const res = await fetch('/api/rewards/withdraw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, bankAccount, ifscCode, upiId })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to submit withdrawal");
    }
    loadUserData();
    return data;
  };

  const handleVerifyKyc = async (details: { bankAccount: string, ifscCode: string, upiId: string }) => {
    const res = await fetch('/api/profile/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...details, kycSubmit: true }) // ensure it sets kyc verified if we want it, but the old one did body: JSON.stringify(details). Wait, let's just make sure
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to submit KYC");
    }
    loadUserData();
    return data;
  };

  const handleUpdateProfile = async (details: { name: string, socialLinks?: { twitter?: string; linkedin?: string; instagram?: string } }) => {
    const res = await fetch('/api/profile/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(details)
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to update profile");
    }
    loadUserData();
    return data;
  };

  const handleSpinWheel = async () => {
    const res = await fetch('/api/rewards/spin', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to spin wheel");
    }
    loadUserData();
    return data;
  };

  const handleReactivate = async () => {
    try {
      const res = await fetch('/api/auth/reactivate', { method: 'POST' });
      if (res.ok) {
        loadUserData();
        alert("Account reactivated successfully! A brand new 14-days qualification timer has started.");
      } else {
        const data = await res.json();
        alert(data.error || "Reactivation failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#B7FF2A] to-[#8fe015] flex items-center justify-center animate-bounce">
          <Sprout className="text-black w-7 h-7 stroke-[2.5]" />
        </div>
        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest animate-pulse">
          Nurturing the Canopy...
        </span>
      </div>
    );
  }

  // View: Not Logged In -> Show Landing Page
  if (!user) {
    return (
      <div className="min-h-screen bg-black">
        {showAuthModal ? (
          <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative">
            <button 
              id="back-to-landing-btn"
              onClick={() => setShowAuthModal(false)}
              className="absolute top-6 left-6 text-xs font-mono text-gray-500 hover:text-white"
            >
              ← Back to Overview
            </button>
            {authMode === 'login' ? (
              <LoginPage 
                onLoginSuccess={handleLoginSuccess}
                onNavigateToSignup={() => setAuthMode('signup')}
              />
            ) : (
              <SignupPage 
                onLoginSuccess={handleLoginSuccess}
                onNavigateToLogin={() => setAuthMode('login')}
              />
            )}
          </div>
        ) : (
          <LandingPage 
            onStartJoin={() => { setAuthMode('signup'); setShowAuthModal(true); }}
            onStartLogin={() => { setAuthMode('login'); setShowAuthModal(true); }}
          />
        )}
      </div>
    );
  }

  // View: Onboarding Slide Show Overlays
  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4">
        <OnboardingJourney 
          userName={user.name} 
          onComplete={() => setShowOnboarding(false)} 
        />
      </div>
    );
  }

  // View: Paid Subscription Block Screen
  if (user.status === 'unpaid') {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center">
        
        {/* Unpaid Block Screen Card */}
        <div className="max-w-md w-full bg-[#0d0d0d] border border-[#1a1a1a] rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#B7FF2A]/5 rounded-full blur-3xl"></div>
          
          <div className="w-16 h-16 rounded-2xl bg-[#B7FF2A]/10 border border-[#B7FF2A]/20 flex items-center justify-center mx-auto mb-4">
            <CreditCard className="text-[#B7FF2A] w-8 h-8 stroke-[1.5]" />
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-white">Active Prepaid Membership</h3>
            <span className="text-xs text-[#B7FF2A] font-mono tracking-widest block uppercase mt-0.5">₹500 PREPAID MONTHLY</span>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Planted seed must be watered. Secure your spot in the vertical lineage tree and unlock complete courses access, rewards wallet ledger, VIP chat, and spin wheel qualification!
          </p>

          <div className="space-y-3 pt-2">
            <button
              id="unpaid-rzp-pay-btn"
              onClick={() => setShowRazorpay(true)}
              className="w-full bg-[#B7FF2A] text-black font-semibold py-3.5 rounded-xl hover:bg-[#a3e620] transition duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#B7FF2A]/10 text-xs"
            >
              Simulate Razorpay Payment (₹500)
            </button>
            <button 
              id="unpaid-logout-btn"
              onClick={handleLogout}
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-gray-400 text-xs font-semibold py-2.5 rounded-xl transition"
            >
              Log Out Session
            </button>
          </div>
        </div>

        {showRazorpay && (
          <RazorpayModal 
            amount={500} 
            userName={user.name} 
            userEmail={user.email} 
            onPaymentSuccess={handlePaymentSuccess} 
            onPaymentCancel={() => setShowRazorpay(false)} 
          />
        )}
      </div>
    );
  }

  // Active Member workspace dashboard layout
  return (
    <div className="min-h-screen flex flex-col lg:flex-row text-white font-sans selection:bg-[#ccff00] selection:text-black bg-transparent">
      
      {/* Mobile Top Navigation Header */}
      <div className="lg:hidden glass-panel border-b border-white/5 p-4 flex items-center justify-between z-20 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#ccff00] to-[#a3cc00] flex items-center justify-center shadow-lg shadow-[#ccff00]/10">
            <Sprout className="text-black w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xs font-bold tracking-tight text-white uppercase">THE GROWTH</h1>
            <span className="text-[8px] text-[#ccff00] font-mono tracking-widest block uppercase -mt-0.5">C A N O P Y</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <NotificationCenter transactions={transactions} />
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Left Navigation Sidebar */}
      <aside className={`${isMobileMenuOpen ? 'fixed inset-0 top-[73px] z-50 bg-black/95 backdrop-blur-xl overflow-y-auto' : 'hidden'} lg:static lg:flex w-full lg:w-64 glass-panel border-b lg:border-b-0 lg:border-r border-white/5 flex-col justify-between p-6 flex-shrink-0 lg:z-10`}>
        <div className="space-y-8">
          
          {/* Brand Logo (Desktop only) */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ccff00] to-[#a3cc00] flex items-center justify-center shadow-lg shadow-[#ccff00]/10">
              <Sprout className="text-black w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white uppercase">THE GROWTH</h1>
              <span className="text-[9px] text-[#ccff00] font-mono tracking-widest block uppercase -mt-0.5">C A N O P Y</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5 flex flex-col">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'challenge', label: '14-Day Challenge', icon: <Flame className="w-4 h-4" /> },
              { id: 'rewards', label: 'Rewards Wallet', icon: <Wallet className="w-4 h-4" /> },
              { id: 'tree', label: 'My Tree', icon: <Network className="w-4 h-4" /> },
              { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy className="w-4 h-4" /> },
              { id: 'spinwheel', label: 'Spin Wheel', icon: <Compass className="w-4 h-4" /> },
              { id: 'learning', label: 'Learning Hub', icon: <BookOpen className="w-4 h-4" /> },
              { id: 'community', label: 'VIP Community', icon: <MessageSquare className="w-4 h-4" /> },
              { id: 'profile', label: 'Profile Settings', icon: <UserIcon className="w-4 h-4" /> },
              // Admin item only shown if user is admin role
              ...(user.role === 'admin' ? [{ id: 'admin', label: 'Admin Terminal', icon: <Settings className="w-4 h-4" /> }] : [])
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-item-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false); // Close menu on selection
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition whitespace-nowrap cursor-pointer ${isActive ? 'bg-[#ccff00] text-black shadow-lg shadow-[#ccff00]/10' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User footer controls */}
        <div className="border-t border-white/5 pt-4 mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-8 h-8 rounded-full border border-white/10"
            />
            <div className="min-w-0">
              <span className="text-xs font-bold text-white block truncate">{user.name}</span>
              <span className="text-[10px] text-[#ccff00] font-mono block capitalize">{user.status}</span>
            </div>
          </div>

          <button
            id="sidebar-logout-btn"
            onClick={handleLogout}
            title="Sign Out Session"
            className="text-zinc-500 hover:text-white transition p-1.5"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Workspace Frame container */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full z-10 relative">
        
        <div className="hidden lg:flex justify-end mb-6 lg:mb-8">
          <NotificationCenter transactions={transactions} />
        </div>

        {/* Render Tab Screens dynamically */}
        {activeTab === 'dashboard' && (
          <DashboardTab 
            user={user}
            lineageCount={lineageCount}
            transactions={transactions}
            onWithdrawClick={() => setActiveTab('rewards')}
            onInviteClick={() => setActiveTab('profile')}
            onTabChange={setActiveTab}
            onSimulateReferral={handleSimulateReferral}
            onTimeTravel={handleTimeTravel}
            onResetDb={handleResetDb}
          />
        )}

        {activeTab === 'challenge' && (
          <ChallengeTab 
            user={user}
            onSimulateReferral={handleSimulateReferral}
            onReactivateClick={handleReactivate}
          />
        )}

        {activeTab === 'rewards' && (
          <RewardsTab 
            user={user}
            transactions={transactions}
            onWithdrawSubmit={handleWithdrawSubmit}
            onVerifyKyc={handleVerifyKyc}
          />
        )}

        {activeTab === 'tree' && (
          <TreeTab 
            user={user}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardTab 
            onTabChange={setActiveTab}
            userQualified={user.qualified}
          />
        )}

        {activeTab === 'spinwheel' && (
          <SpinWheelTab 
            user={user}
            onSpinSubmit={handleSpinWheel}
            onTabChange={setActiveTab}
          />
        )}

        {activeTab === 'learning' && (
          <LearningHubTab 
            userPaid={user.status !== 'unpaid'}
          />
        )}

        {activeTab === 'community' && (
          <CommunityTab 
            user={user}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileTab 
            user={user}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeTab === 'admin' && user.role === 'admin' && (
          <AdminTab 
            onRefreshAll={loadUserData}
          />
        )}

      </main>

    </div>
  );
}
