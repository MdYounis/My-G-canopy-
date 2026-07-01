/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { Send, Sparkles, MessageSquare, Bot, AlertCircle } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: Date;
  isCoach: boolean;
  isMe: boolean;
}

interface CommunityTabProps {
  user: User;
}

export default function CommunityTab({ user }: CommunityTabProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Initialize with some highly interactive, psychology-aligned mock messages
  useEffect(() => {
    setMessages([
      {
        id: 'msg-1',
        sender: 'Rohit Verma',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
        content: 'Bhaiyon! My Stage 2 Pioneer rewards completed. Standard ₹5,000 payout was approved and credited instantly to my UPI! The system is fully automated. Let\'s go!',
        timestamp: new Date(Date.now() - 3600000 * 4),
        isCoach: false,
        isMe: false
      },
      {
        id: 'msg-2',
        sender: 'Arjun Malhotra',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
        content: 'Wait, so spillover placements actually count towards tree stage completions? I am at 6 directs and need 4 more. But my tree says 12 total!',
        timestamp: new Date(Date.now() - 3600000 * 2),
        isCoach: false,
        isMe: false
      },
      {
        id: 'msg-3',
        sender: 'Growth Admin',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=60',
        content: 'Yes Arjun! Direct referrals count for your leaderboard scores and the 14-day qualification gate. Downline spillovers (from my extra referrals) fill your tree to complete levels and rewards!',
        timestamp: new Date(Date.now() - 3600000),
        isCoach: false,
        isMe: false
      },
      {
        id: 'msg-coach-intro',
        sender: 'Canopy Coach AI',
        avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=60',
        content: 'Hello everyone! I am your personal Growth & Leadership Coach powered by Gemini. Ask me anything about networking strategy, objection handling, or team building by typing "@coach <question>" directly!',
        timestamp: new Date(Date.now() - 1800000),
        isCoach: true,
        isMe: false
      }
    ]);
  }, []);

  // Scroll to bottom whenever messages list changes
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setError('');

    const text = inputText;
    setInputText('');

    // Add user message
    const myMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: user.name,
      avatar: user.avatar,
      content: text,
      timestamp: new Date(),
      isCoach: false,
      isMe: true
    };

    setMessages(prev => [...prev, myMsg]);

    // Check if user is prompting coach AI
    if (text.toLowerCase().startsWith('@coach')) {
      const question = text.slice(6).trim();
      if (!question) {
        setMessages(prev => [...prev, {
          id: `msg-coach-${Date.now()}`,
          sender: 'Canopy Coach AI',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=60',
          content: 'I am listening! Please provide your question after the "@coach" command. E.g. "@coach How do I pitch to a skeptic?"',
          timestamp: new Date(),
          isCoach: true,
          isMe: false
        }]);
        return;
      }

      setSending(true);

      // Simulate a typing message placeholder
      const typingId = `msg-typing-${Date.now()}`;
      setMessages(prev => [...prev, {
        id: typingId,
        sender: 'Canopy Coach AI',
        avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=60',
        content: 'Typing...',
        timestamp: new Date(),
        isCoach: true,
        isMe: false
      }]);

      try {
        const response = await fetch('/api/chat/coach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: question })
        });
        const data = await response.json();
        
        // Remove typing placeholder and add actual coach response
        setMessages(prev => {
          const filtered = prev.filter(m => m.id !== typingId);
          return [...filtered, {
            id: `msg-coach-${Date.now()}`,
            sender: 'Canopy Coach AI',
            avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&auto=format&fit=crop&q=60',
            content: data.reply || 'Apologies, I encountered a minor disturbance in the network canopy. Ask me again shortly!',
            timestamp: new Date(),
            isCoach: true,
            isMe: false
          }];
        });
      } catch (err) {
        setError('Failed to reach Canopy Coach. Please ensure Gemini API secret is configured.');
        setMessages(prev => prev.filter(m => m.id !== typingId));
      } finally {
        setSending(false);
      }
    } else {
      // Simulate generic funny, motivating replies from other members after 2-3 seconds!
      setTimeout(() => {
        const replies = [
          "Superb point! Let's build and secure our next stage targets together.",
          "Absolutely agree. Consistency always wins in the long run.",
          "Yes! Focus on the learning courses—they give you the actual skills to succeed.",
          "This community is top-tier. Highly supportive and transparent."
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const names = ["Meera Joshi", "Vikram Rathore", "Karan Malhotra", "Riya Sen"];
        const avatars = [
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60",
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=60"
        ];
        const idx = Math.floor(Math.random() * names.length);

        setMessages(prev => [...prev, {
          id: `msg-rep-${Date.now()}`,
          sender: names[idx],
          avatar: avatars[idx],
          content: `@${user.name.split(' ')[0]} ${randomReply}`,
          timestamp: new Date(),
          isCoach: false,
          isMe: false
        }]);
      }, 2500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto border border-[#1a1a1a] bg-[#0d0d0d] rounded-3xl h-[600px] flex flex-col overflow-hidden">
      
      {/* Header bar */}
      <div className="px-6 py-4 border-b border-[#1a1a1a] flex justify-between items-center bg-[#111]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#B7FF2A]/10 border border-[#B7FF2A]/20 flex items-center justify-center">
            <MessageSquare className="text-[#B7FF2A] w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white tracking-wide uppercase font-mono">GLOBAL VIP COMMUNITY</h4>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              2,631 members online
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-black/60 border border-[#222] px-3 py-1.5 rounded-xl text-[10px] text-gray-400">
          <Bot className="text-[#B7FF2A] w-3.5 h-3.5" />
          <span>Ask Gemini: <strong className="text-white">@coach &lt;question&gt;</strong></span>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border-b border-red-500/20 text-red-400 text-[10px] py-2 px-6 flex items-center gap-1.5 justify-center">
          <Bot className="w-3.5 h-3.5 text-red-400" />
          {error}
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => {
          return (
            <div 
              key={msg.id} 
              className={`flex gap-3.5 items-start max-w-2xl ${msg.isMe ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <img 
                src={msg.avatar} 
                alt={msg.sender} 
                className="w-9 h-9 rounded-full border border-[#222] flex-shrink-0"
              />
              
              <div className="space-y-1">
                <div className={`flex items-baseline gap-2 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                  <span className="text-xs font-bold text-white">{msg.sender}</span>
                  <span className="text-[9px] text-gray-500 font-mono">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {msg.isCoach && (
                    <span className="text-[8px] font-mono font-bold bg-[#B7FF2A] text-black px-1.5 py-0.5 rounded uppercase">
                      COACH AI
                    </span>
                  )}
                </div>

                <div 
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.isMe 
                      ? 'bg-[#B7FF2A] text-black font-semibold rounded-tr-none' 
                      : msg.isCoach 
                        ? 'bg-[#B7FF2A]/5 border border-[#B7FF2A]/20 text-[#B7FF2A] rounded-tl-none font-mono' 
                        : 'bg-[#151515] border border-[#1e1e1e] text-gray-300 rounded-tl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={chatBottomRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSend} className="p-4 border-t border-[#1a1a1a] bg-black/60 flex gap-2">
        <input
          id="chat-input-text"
          type="text"
          placeholder='Type a message, or ask coach AI using "@coach How do I get more directs?"'
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          disabled={sending}
          className="flex-1 bg-[#0c0c0c] border border-[#1e1e1e] rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-[#B7FF2A] disabled:opacity-50 transition"
        />
        <button
          id="chat-send-btn"
          type="submit"
          disabled={sending || !inputText.trim()}
          className="bg-[#B7FF2A] disabled:bg-[#111] text-black disabled:text-gray-500 p-3 rounded-xl hover:bg-[#a3e620] transition duration-150 flex items-center justify-center cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
