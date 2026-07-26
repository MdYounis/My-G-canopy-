/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Transaction } from '../types';
import { Wallet, CreditCard, ShieldCheck, ArrowDownCircle, ArrowUpRight, HelpCircle, FileText, CheckCircle2, Clock, Loader2, XCircle } from 'lucide-react';

interface RewardsTabProps {
  user: User;
  transactions: Transaction[];
  onWithdrawSubmit: (amount: number, bankAccount: string, ifscCode: string, upiId: string) => Promise<any>;
  onVerifyKyc: (details: { bankAccount: string, ifscCode: string, upiId: string }) => Promise<any>;
}

export default function RewardsTab({ user, transactions, onWithdrawSubmit, onVerifyKyc }: RewardsTabProps) {
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankAccount, setBankAccount] = useState(user.bankAccount || '');
  const [ifscCode, setIfscCode] = useState(user.ifscCode || '');
  const [upiId, setUpiId] = useState(user.upiId || '');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [kycPan, setKycPan] = useState('');
  const [kycLoading, setKycLoading] = useState(false);

  const handleKycSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setKycLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      if (!bankAccount || !ifscCode || !upiId || !kycPan) {
        throw new Error("Please complete all fields for KYC verification.");
      }
      await onVerifyKyc({ bankAccount, ifscCode, upiId });
      setSuccessMsg("KYC verification successful! You can now request withdrawals.");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setKycLoading(false);
    }
  };

  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');
    try {
      if (user.kycStatus !== 'verified') {
        throw new Error("Please submit and verify your KYC credentials before requesting a withdrawal.");
      }
      if (!user.qualified) {
        throw new Error("You must complete your 10 Direct Referrals (Qualification) before withdrawing funds.");
      }
      const amt = Number(withdrawAmount);
      if (isNaN(amt) || amt <= 0) {
        throw new Error("Please enter a valid amount.");
      }
      if (amt > user.walletBalance) {
        throw new Error("Insufficient wallet balance.");
      }
      await onWithdrawSubmit(amt, bankAccount, ifscCode, upiId);
      setSuccessMsg(`Withdrawal request for ₹${amt.toLocaleString()} initiated successfully!`);
      setWithdrawAmount('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Wallet Balance Column */}
      <div className="space-y-6">
        <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl relative overflow-hidden">
          <Wallet className="text-[#B7FF2A] w-10 h-10 mb-4 stroke-[1.5]" />
          <span className="text-xs text-gray-400 block font-mono">AVAILABLE FOR WITHDRAWAL</span>
          <h3 className="text-3xl font-bold text-white tracking-tight mt-1">₹{user.walletBalance.toLocaleString()}</h3>
          <span className="text-[10px] text-gray-500 font-mono block mt-2">Locked/Dormant Earnings: ₹{user.lockedEarnings.toLocaleString()}</span>
        </div>

        {/* Withdrawal form */}
        <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="text-[#B7FF2A] w-5 h-5" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">REQUEST PAYOUT WITHDRAWAL</h4>
          </div>

          {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl text-center">{error}</div>}
          {successMsg && <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl text-center">{successMsg}</div>}

          {user.kycStatus !== 'verified' ? (
            <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl space-y-2 text-center text-xs">
              <p className="text-amber-400 font-bold uppercase tracking-wider font-mono">KYC UNVERIFIED</p>
              <p className="text-gray-400">You must submit bank and tax details in the adjacent panel to enable withdrawals.</p>
            </div>
          ) : !user.qualified ? (
            <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl space-y-2 text-center text-xs">
              <p className="text-amber-400 font-bold uppercase tracking-wider font-mono">NOT QUALIFIED</p>
              <p className="text-gray-400">You must complete your 10 Direct Referrals (Qualification) to enable withdrawals.</p>
            </div>
          ) : (
            <form onSubmit={handleWithdrawSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">WITHDRAWAL AMOUNT (INR)</label>
                <input
                  id="withdraw-amount-input"
                  type="number"
                  placeholder="e.g. 5000"
                  value={withdrawAmount}
                  onChange={e => setWithdrawAmount(e.target.value)}
                  className="w-full bg-black/60 border border-[#222] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#B7FF2A] transition"
                />
              </div>

              <div className="text-[10px] text-gray-500 font-mono bg-black/30 p-2.5 rounded-xl border border-[#1a1a1a] space-y-1">
                <span className="block text-gray-400">Destination:</span>
                <span className="block">UPI: {user.upiId}</span>
                <span className="block">Bank Account: xxxx{user.bankAccount?.slice(-4)}</span>
              </div>

              <button
                id="rewards-withdraw-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-[#B7FF2A] text-black text-xs font-bold py-3 rounded-xl hover:bg-[#a3e620] disabled:opacity-50 transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {loading ? 'Processing...' : 'Submit Withdrawal'} <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* KYC Update Form */}
      <div className="space-y-6">
        <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="text-[#B7FF2A] w-5 h-5" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">KYC & BANKING DETAILS</h4>
          </div>

          <form onSubmit={handleKycSubmit} className="space-y-3.5">
            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Permanent Account Number (PAN)</label>
              <input
                id="kyc-pan-input"
                type="text"
                placeholder="e.g. ABCDE1234F"
                value={kycPan}
                onChange={e => setKycPan(e.target.value.toUpperCase())}
                disabled={user.kycStatus === 'verified'}
                className="w-full bg-black/60 border border-[#222] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#B7FF2A] disabled:opacity-50 transition"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">Bank Account Number</label>
              <input
                id="kyc-bank-input"
                type="text"
                placeholder="e.g. 987654321012"
                value={bankAccount}
                onChange={e => setBankAccount(e.target.value)}
                disabled={user.kycStatus === 'verified'}
                className="w-full bg-black/60 border border-[#222] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#B7FF2A] disabled:opacity-50 transition"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">IFSC Code</label>
              <input
                id="kyc-ifsc-input"
                type="text"
                placeholder="e.g. HDFC0001234"
                value={ifscCode}
                onChange={e => setIfscCode(e.target.value.toUpperCase())}
                disabled={user.kycStatus === 'verified'}
                className="w-full bg-black/60 border border-[#222] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#B7FF2A] disabled:opacity-50 transition"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block mb-1">UPI ID (Unified Payments Interface)</label>
              <input
                id="kyc-upi-input"
                type="text"
                placeholder="e.g. arjun@okhdfc"
                value={upiId}
                onChange={e => setUpiId(e.target.value)}
                disabled={user.kycStatus === 'verified'}
                className="w-full bg-black/60 border border-[#222] rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#B7FF2A] disabled:opacity-50 transition"
              />
            </div>

            {user.kycStatus !== 'verified' ? (
              <button
                id="rewards-verify-kyc-btn"
                type="submit"
                disabled={kycLoading}
                className="w-full bg-black hover:bg-neutral-900 border border-[#222] text-white text-xs font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                {kycLoading ? 'Verifying...' : 'Submit & Instantly Approve KYC'}
              </button>
            ) : (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center justify-center gap-2 text-emerald-400 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" /> KYC Verification Approved
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Transaction Feed */}
      <div className="bg-[#0d0d0d] border border-[#1a1a1a] p-6 rounded-3xl space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="text-[#B7FF2A] w-5 h-5" />
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono font-bold">TRANSACTION LEDGER</h4>
        </div>

        <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {transactions.map((tx, idx) => (
            <div key={idx} className="bg-black/50 border border-[#151515] p-3.5 rounded-2xl flex flex-col justify-between gap-1">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-white truncate">{tx.description}</span>
                <span className={`text-xs font-mono font-extrabold ${tx.type === 'payout' ? 'text-red-400' : 'text-[#B7FF2A]'}`}>
                  {tx.type === 'payout' ? '-' : '+'} ₹{tx.amount.toLocaleString()}
                </span>
              </div>
              
              <div className="flex justify-between items-center text-[10px] text-gray-500 mt-1">
                <span>{new Date(tx.date).toLocaleDateString()}</span>
                <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono uppercase ${
                  tx.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' : 
                  tx.status === 'processing' ? 'bg-amber-500/10 text-amber-400' : 
                  tx.status === 'pending' ? 'bg-blue-500/10 text-blue-400' : 
                  'bg-red-500/10 text-red-400'}`}>
                  {tx.status === 'completed' && <CheckCircle2 className="w-3 h-3" />}
                  {tx.status === 'processing' && <Loader2 className="w-3 h-3 animate-spin" />}
                  {tx.status === 'pending' && <Clock className="w-3 h-3" />}
                  {tx.status === 'failed' && <XCircle className="w-3 h-3" />}
                  {tx.status}
                </span>
              </div>
            </div>
          ))}

          {transactions.length === 0 && (
            <p className="text-xs text-gray-500 py-12 text-center">No transaction logs available.</p>
          )}
        </div>
      </div>

    </div>
  );
}
