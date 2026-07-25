import React, { useState, useEffect } from 'react';
import { X, Copy, Check, MessageCircle, Send, Instagram, Facebook } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareLink: string;
}

export function ShareModal({ isOpen, onClose, shareLink }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      navigator.clipboard.writeText(shareLink).catch(console.error);
      setCopied(true);
      const timer = setTimeout(() => setCopied(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, shareLink]);

  const handleManualCopy = () => {
    navigator.clipboard.writeText(shareLink).catch(console.error);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  const encodedLink = encodeURIComponent(shareLink);
  const text = encodeURIComponent("Join me on The Growth Canopy and let's grow together!");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0a0a0a] border border-[#222] rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-500 hover:text-white transition">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-white mb-2">Share your link</h2>
        <p className="text-sm text-[#B7FF2A] mb-6 flex items-center gap-2">
          <Check className="w-4 h-4" /> Link copied to clipboard automatically!
        </p>

        <div className="flex items-center gap-2 bg-[#111] border border-[#222] p-3 rounded-xl mb-6">
          <span className="text-sm text-gray-300 font-mono truncate flex-1">{shareLink}</span>
          <button 
            onClick={handleManualCopy}
            className="flex items-center gap-1 bg-black border border-[#333] hover:border-[#555] px-3 py-1.5 rounded-lg text-xs text-white transition shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#B7FF2A]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <a href={`https://wa.me/?text=${text}%20${encodedLink}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center group-hover:scale-110 transition">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">WhatsApp</span>
          </a>
          
          <a href={`https://t.me/share/url?url=${encodedLink}&text=${text}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 bg-[#0088cc]/10 text-[#0088cc] rounded-full flex items-center justify-center group-hover:scale-110 transition">
              <Send className="w-6 h-6" />
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Telegram</span>
          </a>

          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedLink}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 bg-[#1877F2]/10 text-[#1877F2] rounded-full flex items-center justify-center group-hover:scale-110 transition">
              <Facebook className="w-6 h-6" />
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Facebook</span>
          </a>

          <a href={`https://instagram.com`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
            <div className="w-12 h-12 bg-[#E1306C]/10 text-[#E1306C] rounded-full flex items-center justify-center group-hover:scale-110 transition">
              <Instagram className="w-6 h-6" />
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
}
