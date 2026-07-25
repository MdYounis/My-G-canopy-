/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Bell, UserPlus, Gift, X, AlertTriangle, Clock } from 'lucide-react';
import { Transaction, AppNotification } from '../types';

interface NotificationCenterProps {
  transactions: Transaction[];
}

function timeAgo(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}

export default function NotificationCenter({ transactions }: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'urgent' | 'motivation'>('urgent');
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      const data = await res.json();
      if (data.notifications) {
        setNotifications(data.notifications);
      }
    } catch (err) {
      // Suppress network errors during dev server restarts
      if (err instanceof TypeError && err.message === 'Failed to fetch') return;
      console.error("Failed to fetch notifications", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Poll for new notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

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
      fetchNotifications(); // Refresh on open
    }
  };

  const markAllAsRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    try {
      await fetch('/api/notifications/read', { method: 'POST' });
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') return;
      console.error("Failed to mark all as read", err);
    }
  };

  const clearAll = async () => {
    setNotifications([]);
    try {
      await fetch('/api/notifications/clear', { method: 'POST' });
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') return;
      console.error("Failed to clear notifications", err);
    }
  };

  const toggleExpand = async (id: string) => {
    const isExpanding = expandedId !== id;
    setExpandedId(isExpanding ? id : null);
    
    // Mark this specific notification as read if expanding
    if (isExpanding) {
      const notif = notifications.find(n => n.id === id);
      if (notif && !notif.read) {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
        try {
          await fetch('/api/notifications/read', { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id })
          });
        } catch (err) {
          if (err instanceof TypeError && err.message === 'Failed to fetch') return;
          console.error("Failed to mark notification as read", err);
        }
      }
    }
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'warning': return <Clock className="w-4 h-4 text-red-500" />;
      case 'payment': return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'referral': return <UserPlus className="w-4 h-4 text-[#B7FF2A]" />;
      case 'reward': return <Gift className="w-4 h-4 text-emerald-400" />;
      default: return <Bell className="w-4 h-4 text-zinc-400" />;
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
                  <div 
                    key={notif.id} 
                    onClick={() => toggleExpand(notif.id)}
                    className={`p-4 hover:bg-white/5 transition flex items-start gap-4 cursor-pointer group ${!notif.read ? 'bg-white/[0.02]' : ''}`}
                  >
                    <div className={`w-10 h-10 rounded-full bg-black/50 border flex items-center justify-center flex-shrink-0 shadow-inner group-hover:scale-110 transition-transform ${notif.category === 'urgent' ? 'border-red-500/30' : 'border-[#B7FF2A]/30'}`}>
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <span className={`text-sm font-bold truncate ${notif.category === 'urgent' ? 'text-red-400' : 'text-white'}`}>
                          {notif.title}
                          {!notif.read && <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full ml-2 align-middle"></span>}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono whitespace-nowrap ml-2">{timeAgo(notif.date)}</span>
                      </div>
                      <p className={`text-xs text-zinc-400 leading-snug transition-all ${expandedId === notif.id ? 'whitespace-pre-wrap' : 'line-clamp-2'}`}>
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
          
          <div className="p-3 border-t border-white/5 bg-black/40 flex justify-between items-center px-4">
            <button 
              onClick={markAllAsRead}
              className="text-[10px] text-zinc-500 hover:text-white font-mono uppercase tracking-widest transition"
            >
              Mark all as read
            </button>
            <button 
              onClick={clearAll}
              className="text-[10px] text-zinc-500 hover:text-red-400 font-mono uppercase tracking-widest transition"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
