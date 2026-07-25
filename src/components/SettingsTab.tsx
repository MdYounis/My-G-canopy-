import React, { useState } from 'react';
import { User } from '../types';
import { Settings, Shield, Bell, Key, CreditCard, Lock, Smartphone, Globe, LogOut, Moon, Sun, Monitor, Mail } from 'lucide-react';

interface SettingsTabProps {
  user: User;
  onLogout: () => void;
}

export default function SettingsTab({ user, onLogout }: SettingsTabProps) {
  const [activeTab, setActiveTab] = useState<'account' | 'privacy' | 'notifications' | 'billing'>('account');

  // Dummy states for demonstration
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [theme, setTheme] = useState<'system' | 'dark' | 'light'>('system');
  const [language, setLanguage] = useState('en');

  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Settings Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-2">
        <h3 className="text-white font-bold mb-4 px-4">Settings</h3>
        
        <button
          onClick={() => setActiveTab('account')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
            activeTab === 'account' ? 'bg-[#B7FF2A]/10 text-[#B7FF2A]' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="w-4 h-4" /> Account Preferences
        </button>
        
        <button
          onClick={() => setActiveTab('privacy')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
            activeTab === 'privacy' ? 'bg-[#B7FF2A]/10 text-[#B7FF2A]' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Shield className="w-4 h-4" /> Security & Privacy
        </button>
        
        <button
          onClick={() => setActiveTab('notifications')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
            activeTab === 'notifications' ? 'bg-[#B7FF2A]/10 text-[#B7FF2A]' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Bell className="w-4 h-4" /> Notifications
        </button>
        
        <button
          onClick={() => setActiveTab('billing')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
            activeTab === 'billing' ? 'bg-[#B7FF2A]/10 text-[#B7FF2A]' : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <CreditCard className="w-4 h-4" /> Billing & KYC
        </button>
        
        <div className="pt-4 mt-4 border-t border-white/5 px-4">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 py-3 text-sm font-medium text-red-500 hover:text-red-400 transition"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Settings Content */}
      <div className="flex-1 bg-[#0a0a0a] border border-[#1a1a1a] rounded-3xl p-6 md:p-8 min-h-[500px]">
        {activeTab === 'account' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Account Preferences</h2>
              <p className="text-sm text-gray-400">Manage your basic account settings and display preferences.</p>
            </div>
            
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="text-xs text-gray-500 block mb-2 uppercase font-mono tracking-wider">Email Address</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="email" 
                    value={user.email} 
                    disabled 
                    className="flex-1 bg-black border border-[#222] rounded-xl px-4 py-3 text-sm text-gray-400 cursor-not-allowed opacity-70"
                  />
                  <button className="px-4 py-3 bg-[#111] hover:bg-[#222] border border-[#333] rounded-xl text-sm text-white font-medium transition">
                    Change
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">To change your primary email, you may need to verify the new address.</p>
              </div>

              <div>
                <label className="text-xs text-gray-500 block mb-2 uppercase font-mono tracking-wider">Language Region</label>
                <div className="relative w-full sm:w-64">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-black border border-[#222] rounded-xl pl-10 pr-4 py-3 text-sm text-white appearance-none focus:outline-none focus:border-[#B7FF2A] transition"
                  >
                    <option value="en">English (US)</option>
                    <option value="hi">Hindi (India)</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="text-xs text-gray-500 block mb-3 uppercase font-mono tracking-wider">Theme Appearance</label>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setTheme('light')}
                    className={`flex-1 flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition ${
                      theme === 'light' ? 'bg-[#B7FF2A]/10 border-[#B7FF2A] text-[#B7FF2A]' : 'bg-[#111] border-[#222] text-gray-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Sun className="w-5 h-5" />
                    <span className="text-xs font-semibold">Light</span>
                  </button>
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`flex-1 flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition ${
                      theme === 'dark' ? 'bg-[#B7FF2A]/10 border-[#B7FF2A] text-[#B7FF2A]' : 'bg-[#111] border-[#222] text-gray-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Moon className="w-5 h-5" />
                    <span className="text-xs font-semibold">Dark</span>
                  </button>
                  <button 
                    onClick={() => setTheme('system')}
                    className={`flex-1 flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition ${
                      theme === 'system' ? 'bg-[#B7FF2A]/10 border-[#B7FF2A] text-[#B7FF2A]' : 'bg-[#111] border-[#222] text-gray-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Monitor className="w-5 h-5" />
                    <span className="text-xs font-semibold">System</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Security & Privacy</h2>
              <p className="text-sm text-gray-400">Keep your account secure and control your privacy preferences.</p>
            </div>
            
            <div className="space-y-6 max-w-2xl">
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#B7FF2A]/10 flex items-center justify-center flex-shrink-0">
                  <Key className="w-5 h-5 text-[#B7FF2A]" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">Password</h4>
                  <p className="text-xs text-gray-400 mt-1 mb-3">Ensure your account is using a long, random password to stay secure.</p>
                  <button className="px-4 py-2 bg-[#222] hover:bg-[#333] border border-[#333] rounded-lg text-xs text-white font-medium transition">
                    Update Password
                  </button>
                </div>
              </div>
              
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Lock className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-white">Two-Factor Authentication</h4>
                    <p className="text-xs text-gray-400 mt-1">Add an extra layer of security to your account.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={twoFactorAuth} onChange={() => setTwoFactorAuth(!twoFactorAuth)} />
                    <div className="w-11 h-6 bg-[#222] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B7FF2A]"></div>
                  </label>
                </div>
              </div>
              
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-red-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">Profile Visibility</h4>
                  <p className="text-xs text-gray-400 mt-1 mb-3">Control who can see your profile on the leaderboard and network tree.</p>
                  <select className="w-full sm:w-64 bg-black border border-[#222] rounded-xl px-4 py-2.5 text-sm text-white appearance-none focus:outline-none focus:border-[#B7FF2A] transition">
                    <option value="public">Public (Visible to everyone)</option>
                    <option value="network">Network Only (Visible to downline)</option>
                    <option value="private">Private (Hidden)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Notification Preferences</h2>
              <p className="text-sm text-gray-400">Choose what you want to be notified about.</p>
            </div>
            
            <div className="space-y-6 max-w-2xl">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-b border-white/5 pb-2">Channels</h4>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center">
                      <Mail className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">Email Notifications</p>
                      <p className="text-xs text-gray-500">Receive daily summaries and alerts via email.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={emailNotifications} onChange={() => setEmailNotifications(!emailNotifications)} />
                    <div className="w-11 h-6 bg-[#222] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B7FF2A]"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center">
                      <Smartphone className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">SMS Alerts</p>
                      <p className="text-xs text-gray-500">Get text messages for important events like payouts.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={smsNotifications} onChange={() => setSmsNotifications(!smsNotifications)} />
                    <div className="w-11 h-6 bg-[#222] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B7FF2A]"></div>
                  </label>
                </div>
              </div>
              
              <div className="space-y-4 pt-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-b border-white/5 pb-2">Event Types</h4>
                
                {[
                  { label: "New Referral Joined", defaultChecked: true },
                  { label: "Payout Processed", defaultChecked: true },
                  { label: "Leaderboard Rank Change", defaultChecked: false },
                  { label: "System Announcements", defaultChecked: true },
                  { label: "New Challenge Available", defaultChecked: true }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input type="checkbox" className="peer sr-only" defaultChecked={item.defaultChecked} />
                      <div className="w-5 h-5 rounded border border-[#333] bg-black peer-checked:bg-[#B7FF2A] peer-checked:border-[#B7FF2A] transition-colors"></div>
                      <svg className="absolute w-3 h-3 text-black opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Billing & KYC</h2>
              <p className="text-sm text-gray-400">Manage your subscription and verification details.</p>
            </div>
            
            <div className="space-y-6 max-w-2xl">
              <div className="bg-black/50 border border-[#B7FF2A]/20 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#B7FF2A]/10 rounded-bl-full pointer-events-none"></div>
                <h4 className="text-xs text-[#B7FF2A] font-bold uppercase tracking-widest font-mono mb-2">Current Plan</h4>
                <div className="flex items-end gap-3 mb-4">
                  <span className="text-3xl font-bold text-white">Stage {user.currentStage} Member</span>
                </div>
                <div className="text-sm text-gray-400 mb-6">
                  Your membership is currently <span className="text-white font-bold">{user.status}</span> and expires on <span className="text-white font-bold">{new Date(user.membershipExpiresAt).toLocaleDateString()}</span>.
                </div>
                <button className="px-5 py-2.5 bg-[#B7FF2A] hover:bg-[#a3e620] text-black rounded-xl text-sm font-bold transition">
                  Upgrade Membership
                </button>
              </div>

              <div className="space-y-4 pt-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-b border-white/5 pb-2">KYC Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#111] border border-white/5 p-4 rounded-xl">
                    <span className="text-[10px] text-gray-500 font-mono block uppercase mb-1">KYC Status</span>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.kycStatus === 'verified' ? 'bg-emerald-400' : 'bg-amber-400'}`}></div>
                      <span className="text-sm text-white font-bold capitalize">{user.kycStatus}</span>
                    </div>
                  </div>
                  <div className="bg-[#111] border border-white/5 p-4 rounded-xl">
                    <span className="text-[10px] text-gray-500 font-mono block uppercase mb-1">Payout Account</span>
                    <span className="text-sm text-white font-medium">{user.bankAccount ? `A/C ending in ${user.bankAccount.slice(-4)}` : 'Not Set'}</span>
                  </div>
                </div>
                <button className="text-xs font-semibold text-gray-400 hover:text-white underline decoration-gray-600 underline-offset-4 transition">
                  Update KYC / Bank Details
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
