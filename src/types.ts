/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'active' | 'dormant' | 'reactivated' | 'unpaid';
  role: 'user' | 'admin';
  joinedAt: string;
  membershipExpiresAt: string;
  totalReferrals: number;
  qualified: boolean;
  qualificationDeadline: string; // 14 days from joinedAt
  currentStage: number; // 0 to 4
  walletBalance: number;
  lockedEarnings: number;
  totalEarnings: number;
  rank: number;
  spinsRemaining: number;
  networkSize?: number;
  sponsorId: string | null; // who referred this user
  placementId: string | null; // who is directly above in the tree structure
  kycStatus: 'unverified' | 'pending' | 'verified';
  bankAccount?: string;
  ifscCode?: string;
  upiId?: string;
  fraudFlag?: boolean;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  lessonsCount: number;
  lessons: { id: string; title: string; completed: boolean; duration: string; videoUrl?: string; content?: string }[];
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  isAdmin?: boolean;
  isAi?: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: 'payout' | 'commission' | 'reward' | 'membership';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  date: string;
  description: string;
  upiId?: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  referrals: number;
  points: number;
  badge?: string;
  isUser?: boolean;
}

export interface AppNotification {
  id: string;
  userId: string;
  category: 'urgent' | 'motivation';
  type: 'warning' | 'payment' | 'referral' | 'reward' | 'system';
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface SpinPrize {
  id: string;
  name: string;
  type: 'cash' | 'course' | 'spillover' | 'try_again';
  value: number;
  color: string;
}
