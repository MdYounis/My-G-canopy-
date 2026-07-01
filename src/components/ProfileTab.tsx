/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User } from '../types';
import { User as UserIcon, Mail, Phone, Link, Network, ShieldCheck, CreditCard, Twitter, Linkedin, Instagram, Settings2, Loader2, Save } from 'lucide-react';

interface ProfileTabProps {
  user: User;
  onUpdateProfile?: (details: { name: string, socialLinks?: { twitter?: string; linkedin?: string; instagram?: string } }) => Promise<any>;
}

export default function ProfileTab({ user, onUpdateProfile }: ProfileTabProps) {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user.name,
    twitter: user.socialLinks?.twitter || '',
    linkedin: user.socialLinks?.linkedin || '',
    instagram: user.socialLinks?.instagram || ''
  });

  const shareLink = `https://thegrowthcanopy.com/ref/${user.name.split(' ')[0].toLowerCase()}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProfile = async () => {
    if (!onUpdateProfile) return;
    setIsSaving(true);
    try {
      await onUpdateProfile({
        name: formData.name,
        socialLinks: {
          twitter: formData.twitter,
          linkedin: formData.linkedin,
          instagram: formData.instagram
        }
      });
      setIsEditing(false);
    } catch (err) {
      alert("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Primary detail card Column */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-[#B7FF2A]/5 rounded-full blur-2xl"></div>
        
        <img 
          src={user.avatar} 
          alt={user.name} 
          className="w-24 h-24 rounded-full border-2 border-[#B7FF2A] object-cover mb-4 shadow-xl"
        />

        <h3 className="text-xl font-bold text-white">{user.name}</h3>
        <span className="text-xs text-[#B7FF2A] font-mono tracking-widest block uppercase mt-0.5">
          {user.role === 'admin' ? 'SYSTEM ADMINISTRATOR' : `STAGE ${user.currentStage} MEMBER`}
        </span>

        <div className="w-full border-t border-[#1a1a1a] pt-4 mt-6 space-y-3.5 text-left text-xs">
          <div className="flex justify-between items-center text-gray-400">
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-500" /> Email</span>
            <span className="text-white font-medium truncate max-w-[150px]">{user.email}</span>
          </div>
          <div className="flex justify-between items-center text-gray-400">
            <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-500" /> Phone</span>
            <span className="text-white font-medium">{user.phone}</span>
          </div>
          <div className="flex justify-between items-center text-gray-400">
            <span className="flex items-center gap-2"><UserIcon className="w-4 h-4 text-gray-500" /> Status</span>
            <span className={`font-mono font-bold uppercase ${user.status === 'active' ? 'text-[#B7FF2A]' : 'text-red-400'}`}>
              {user.status}
            </span>
          </div>
        </div>
      </div>

      {/* Lineage Placement and Tree parents Column */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Network className="text-[#B7FF2A] w-5 h-5" />
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">TREE PLACEMENT DETAILS</h4>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          The Growth Canopy places members vertically under sponsors. Below is your current sponsor lineage tracking details:
        </p>

        <div className="space-y-3 pt-2 text-xs">
          <div className="bg-black/50 border border-[#151515] p-3 rounded-xl">
            <span className="text-[10px] text-gray-500 font-mono block uppercase">DIRECT SPONSOR</span>
            <span className="text-white font-bold block mt-0.5">
              {user.sponsorId ? "Sponsor #75540945 (Active)" : "Platform Direct (No Sponsor)"}
            </span>
            <span className="text-[10px] text-gray-500 mt-1 block">Your sponsor gets the direct referral bonus commission.</span>
          </div>

          <div className="bg-black/50 border border-[#151515] p-3 rounded-xl">
            <span className="text-[10px] text-gray-500 font-mono block uppercase">PLACEMENT PARENT</span>
            <span className="text-white font-bold block mt-0.5">
              {user.placementId ? "Placement #75540945 (Active)" : "Platform Base Direct"}
            </span>
            <span className="text-[10px] text-gray-500 mt-1 block">Your placement parent is where you are vertically positioned.</span>
          </div>
        </div>
      </div>

      {/* KYC verified & referral details Column */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl space-y-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="text-[#B7FF2A] w-5 h-5" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">KYC & BANK VERIFICATION</h4>
          </div>

          <div className="space-y-3 pt-2 text-xs text-gray-400">
            <div className="flex justify-between items-center">
              <span>KYC Status</span>
              <span className={`font-mono font-bold uppercase ${user.kycStatus === 'verified' ? 'text-emerald-400' : 'text-amber-400'}`}>
                {user.kycStatus}
              </span>
            </div>

            {user.bankAccount && (
              <div className="bg-black/50 border border-[#151515] p-3 rounded-xl text-xs space-y-1 w-full font-mono">
                <span className="text-gray-400 block text-[10px] uppercase font-sans">Registered Bank:</span>
                <span className="block text-white">A/C: xxxx{user.bankAccount.slice(-4)}</span>
                <span className="block">IFSC: {user.ifscCode}</span>
                <span className="block">UPI: {user.upiId}</span>
              </div>
            )}
          </div>
        </div>

        {/* Copy refer link */}
        <div className="border-t border-[#1a1a1a] pt-4 mt-4">
          <span className="text-xs text-gray-400 block mb-1">Your sharing referral invite link:</span>
          <div className="flex items-center gap-2 bg-black border border-[#222] p-2.5 rounded-xl justify-between">
            <span className="text-[10px] text-gray-500 truncate max-w-[150px] font-mono">{shareLink}</span>
            <button
              id="profile-copy-link-btn"
              onClick={handleCopy}
              className="text-xs text-[#B7FF2A] hover:text-white font-bold"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

    </div>

      {/* Edit Profile Section */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black/50 border border-white/5 flex items-center justify-center">
              <Settings2 className="w-5 h-5 text-[#B7FF2A]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">EDIT PROFILE & SOCIALS</h4>
              <p className="text-xs text-gray-400 mt-1">Update your display name and link social profiles for the community.</p>
            </div>
          </div>
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)}
              className="text-xs font-bold bg-[#151515] hover:bg-[#222] border border-[#222] text-white px-4 py-2 rounded-xl transition"
            >
              Edit Details
            </button>
          ) : (
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: user.name,
                    twitter: user.socialLinks?.twitter || '',
                    linkedin: user.socialLinks?.linkedin || '',
                    instagram: user.socialLinks?.instagram || ''
                  });
                }}
                className="text-xs font-bold bg-transparent hover:bg-white/5 text-gray-400 px-4 py-2 rounded-xl transition"
                disabled={isSaving}
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveProfile}
                disabled={isSaving}
                className="text-xs font-bold bg-[#B7FF2A] hover:bg-[#a3e620] text-black px-4 py-2 rounded-xl transition flex items-center gap-2"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#1a1a1a]">
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1.5 uppercase font-mono tracking-wider">Display Name</label>
                <input 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black border border-[#222] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
                  placeholder="Your Name"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 mb-1.5 uppercase font-mono tracking-wider flex items-center gap-2">
                  <Twitter className="w-3.5 h-3.5" /> Twitter (X)
                </label>
                <input 
                  type="text"
                  value={formData.twitter}
                  onChange={(e) => setFormData({...formData, twitter: e.target.value})}
                  className="w-full bg-black border border-[#222] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
                  placeholder="https://twitter.com/username"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1.5 uppercase font-mono tracking-wider flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                </label>
                <input 
                  type="text"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                  className="w-full bg-black border border-[#222] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1.5 uppercase font-mono tracking-wider flex items-center gap-2">
                  <Instagram className="w-3.5 h-3.5" /> Instagram
                </label>
                <input 
                  type="text"
                  value={formData.instagram}
                  onChange={(e) => setFormData({...formData, instagram: e.target.value})}
                  className="w-full bg-black border border-[#222] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#B7FF2A] transition"
                  placeholder="https://instagram.com/username"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#1a1a1a]">
            <div>
              <span className="text-[10px] text-gray-500 font-mono block uppercase mb-1">Display Name</span>
              <span className="text-white font-medium text-sm">{user.name}</span>
            </div>
            <div className="flex gap-4">
              {user.socialLinks?.twitter ? (
                <a href={user.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-[#151515] hover:bg-[#222] border border-[#222] flex items-center justify-center transition group">
                  <Twitter className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </a>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-black/50 border border-[#151515] flex items-center justify-center opacity-50">
                  <Twitter className="w-4 h-4 text-gray-600" />
                </div>
              )}
              {user.socialLinks?.linkedin ? (
                <a href={user.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-[#151515] hover:bg-[#222] border border-[#222] flex items-center justify-center transition group">
                  <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </a>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-black/50 border border-[#151515] flex items-center justify-center opacity-50">
                  <Linkedin className="w-4 h-4 text-gray-600" />
                </div>
              )}
              {user.socialLinks?.instagram ? (
                <a href={user.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-[#151515] hover:bg-[#222] border border-[#222] flex items-center justify-center transition group">
                  <Instagram className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </a>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-black/50 border border-[#151515] flex items-center justify-center opacity-50">
                  <Instagram className="w-4 h-4 text-gray-600" />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
