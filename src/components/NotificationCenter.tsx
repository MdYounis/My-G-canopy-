/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Bell, UserPlus, Gift, X, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { Transaction } from '../types';

interface NotificationCenterProps {
  transactions: Transaction[];
}

export default function NotificationCenter({ transactions }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(4);
  const [activeTab, setActiveTab] = useState<'urgent' | 'motivation'>('urgent');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Mock notifications based on actual events like transactions
  const notifications = [
    {
      id: 1,
      category: 'urgent',
      type: 'warning',
      title: 'Dormant Warning!',
      message: 'You have 3 days left to complete your 10 direct referrals. Earning will be locked!',
      time: 'Just now',
      read: false,
      icon: <Clock className="w-4 h-4 text-red-500" />
    },
    {
      id: 4,
      category: 'urgent',
      type: 'payment',
      title: 'Action Required',
      message: 'Please update your UPI ID to receive placement commissions.',
      time: '1d ago',
      read: false,
      icon: <AlertTriangle className="w-4 h-4 text-amber-500" />
    },
    {
      id: 2,
      category: 'motivation',
      type: 'referral',
      title: 'Tree Growth!',
      message: 'Alex just joined your tree! Next generation unlocked.',
      time: '10m ago',
      read: false,
      icon: <UserPlus className="w-4 h-4 text-[#B7FF2A]" />
    },
    {
      id: 3,
      category: 'motivation',
      type: 'reward',
      title: 'Leaderboard Update',
      message: 'You jumped 5 spots! Currently Rank #8 for the Monthly Spin.',
      time: '1h ago',
      read: false,
      icon: <Gift className="w-4 h-4 text-emerald-400" />
    }
  ];

  const filteredNotifs = notifications.filter(n => n.category === activeTab);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // Mark as read when opened (mock behavior)
      setUnreadCount(0);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={handleOpen}
        className="relative p-2 rounded-xl glass-panel glass-panel-hover text-zinc-400 hover:text-white transition cursor-pointer"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse border border-black shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-[-10px] sm:right-0 mt-3 sm:mt-4 w-[300px] sm:w-96 bg-[#000000]/90 backdrop-blur-3xl rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,1)] z-[100] border border-white/20 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/10 flex flex-col gap-3 bg-black/60">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-white text-sm">Notifications</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex bg-white/5 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('urgent')}
                className={`flex-1 text-xs py-1.5 rounded-md font-semibold transition ${activeTab === 'urgent' ? 'bg-red-500/20 text-red-400' : 'text-gray-400 hover:text-white'}`}
              >
                Actionable
              </button>
              <button 
                onClick={() => setActiveTab('motivation')}
                className={`flex-1 text-xs py-1.5 rounded-md font-semibold transition ${activeTab === 'motivation' ? 'bg-[#B7FF2A]/20 text-[#B7FF2A]' : 'text-gray-400 hover:text-white'}`}
              >
                Growth
              </button>
            </div>
          </div>
          
          <div className="max-h-[350px] overflow-y-auto">
            {filteredNotifs.length > 0 ? (
              <div className="flex flex-col divide-y divide-white/5">
                {filteredNotifs.map((notif) => (
                  <div key={notif.id} className="p-4 hover:bg-white/5 transition flex items-start gap-4 cursor-pointer group">
                    <div className={`w-10 h-10 rounded-full bg-black/50 border flex items-center justify-center flex-shrink-0 shadow-inner group-hover:scale-110 transition-transform ${notif.category === 'urgent' ? 'border-red-500/30' : 'border-[#B7FF2A]/30'}`}>
                      {notif.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <span className={`text-sm font-bold truncate ${notif.category === 'urgent' ? 'text-red-400' : 'text-white'}`}>{notif.title}</span>
                        <span className="text-[10px] text-zinc-500 font-mono whitespace-nowrap ml-2">{notif.time}</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-snug">
                        {notif.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <Bell className="w-8 h-8 text-zinc-700 mx-auto mb-3" />
                <p className="text-xs text-zinc-500">No {activeTab} notifications.</p>
              </div>
            )}
          </div>
          
          <div className="p-3 border-t border-white/5 bg-black/40 text-center">
            <button className="text-[10px] text-zinc-500 hover:text-white font-mono uppercase tracking-widest transition">
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
