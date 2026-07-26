/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import * as dotenv from "dotenv";
import { User, Course, ChatMessage, Transaction, LeaderboardEntry, AppNotification } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini Client:", err);
  }
} else {
  console.log("GEMINI_API_KEY not configured. AI features will run in offline simulation mode.");
}

// Global Middlewares
app.use(express.json());

// Database Path
const DB_PATH = path.join(process.cwd(), "db.json");

// Default Data Seed
const DEFAULT_COURSES: Course[] = [
  {
    id: "course-1",
    title: "Fundamentals of Personal Growth",
    description: "Learn how to build a powerful mindset, establish daily routines, and align your goals with practical execution.",
    category: "Mindset",
    duration: "45 mins",
    lessonsCount: 3,
    lessons: [
      { id: "c1-l1", title: "The Seed Mindset: Preparing for Success", completed: false, duration: "12 mins", content: "Success starts in the mind. To grow a mighty canopy, you must nurture your roots. In this lesson, we cover self-discipline, limiting beliefs, and how to define your true north." },
      { id: "c1-l2", title: "Daily Habit Stacking for Rapid Progress", completed: false, duration: "18 mins", content: "Habits are the compound interest of self-improvement. By stacking small positive actions together, you unlock exponential progress over time." },
      { id: "c1-l3", title: "Designing Your 12-Month Growth Roadmap", completed: false, duration: "15 mins", content: "A goal without a plan is just a wish. Here, we outline a step-by-step framework to translate your long-term ambitions into immediate, bite-sized weekly milestones." }
    ]
  },
  {
    id: "course-2",
    title: "The Art of Professional Networking",
    description: "Master the psychology of connection, trust building, and structured referral generation.",
    category: "Connection",
    duration: "1 hr 10 mins",
    lessonsCount: 4,
    lessons: [
      { id: "c2-l1", title: "Psychology of Human Connection", completed: false, duration: "15 mins", content: "People don't connect with logos; they connect with individuals. Learn the principles of deep listening, empathy, and active conversational triggers." },
      { id: "c2-l2", title: "The Trust Funnel: From Stranger to Partner", completed: false, duration: "20 mins", content: "Trust is built in layers. This module analyzes the exact stages required to warm up cold professional leads and establish credibility." },
      { id: "c2-l3", title: "Formulating Your Core Value Proposition", completed: false, duration: "15 mins", content: "Clearly communicate what you bring to the table in under 60 seconds. Craft an elevator pitch that triggers natural curiosity and follow-up." },
      { id: "c2-l4", title: "Managing Relationships and Lineage Growth", completed: false, duration: "20 mins", content: "Building a network is one thing; sustaining it is another. Discover how to provide value to your direct team, enabling them to replicate your results." }
    ]
  },
  {
    id: "course-3",
    title: "Sponsorship vs Placement & Spillover Systems",
    description: "Deep dive into structural placement commissions, level rewards, and how upward vertical tree models generate shared progress.",
    category: "Strategy",
    duration: "50 mins",
    lessonsCount: 3,
    lessons: [
      { id: "c3-l1", title: "The Dual Referral Blueprint", completed: false, duration: "15 mins", content: "Understand the structural difference between Sponsor (who invites) and Placement (where they are placed). This setup is the foundation of high-performance community architectures." },
      { id: "c3-l2", title: "Leveraging Vertical Spillovers Safely", completed: false, duration: "18 mins", content: "Spillovers let direct efforts benefit downlines under the same lineage. We explain how spots are filled using the vertical nearest-level search algorithm." },
      { id: "c3-l3", title: "Reward Tiering & 14-Day Qualification Logic", completed: false, duration: "17 mins", content: "Unlock the keys to sustainable compensation. Complete your 10 direct referrals in 14 days to escape dormant state and unlock unlimited payouts." }
    ]
  }
];

const DEFAULT_USERS: User[] = [
  {
    id: "admin-1",
    name: "Growth Admin",
    email: "admin@growthcanopy.com",
    phone: "9999999999",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active",
    role: "admin",
    joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
    membershipExpiresAt: new Date(Date.now() + 300 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 45,
    qualified: true,
    qualificationDeadline: new Date(Date.now() + 300 * 24 * 60 * 60 * 1000).toISOString(),
    currentStage: 4,
    walletBalance: 125000,
    lockedEarnings: 0,
    totalEarnings: 345000,
    rank: 1,
    spinsRemaining: 2,
    sponsorId: null,
    placementId: null,
    kycStatus: "verified"
  },
  {
    id: "arjun-1",
    name: "Arjun Malhotra",
    email: "arjun@growthcanopy.com",
    phone: "9876543210",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active",
    role: "user",
    joinedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago (still has 9 days left for qualification!)
    membershipExpiresAt: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 6,
    qualified: false,
    qualificationDeadline: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
    currentStage: 0,
    walletBalance: 0,
    lockedEarnings: 0,
    totalEarnings: 0,
    rank: 3,
    spinsRemaining: 1,
    sponsorId: "admin-1",
    placementId: "admin-1",
    kycStatus: "verified",
    fraudFlag: true,
    bankAccount: "987654321012",
    ifscCode: "HDFC0001234",
    upiId: "arjun@okhdfc"
  },
  {
    id: "rohit-1",
    name: "Rohit Verma",
    email: "rohit@growthcanopy.com",
    phone: "9123456780",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active",
    role: "user",
    joinedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 days ago
    membershipExpiresAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 12,
    qualified: true,
    qualificationDeadline: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    currentStage: 2,
    walletBalance: 45000,
    lockedEarnings: 0,
    totalEarnings: 85000,
    rank: 1,
    spinsRemaining: 2,
    sponsorId: "admin-1",
    placementId: "admin-1",
    kycStatus: "verified"
  },
  {
    id: "neha-1",
    name: "Neha Kapoor",
    email: "neha@growthcanopy.com",
    phone: "9123456781",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active",
    role: "user",
    joinedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12 days ago
    membershipExpiresAt: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 11,
    qualified: true,
    qualificationDeadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    currentStage: 2,
    walletBalance: 28000,
    lockedEarnings: 0,
    totalEarnings: 58000,
    rank: 2,
    spinsRemaining: 1,
    sponsorId: "arjun-1",
    placementId: "arjun-1",
    kycStatus: "verified"
  },
  {
    id: "vikram-1",
    name: "Vikram Sharma",
    email: "vikram@growthcanopy.com",
    phone: "9123456782",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active",
    role: "user",
    joinedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    membershipExpiresAt: new Date(Date.now() + 27 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 3,
    qualified: false,
    qualificationDeadline: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000).toISOString(),
    currentStage: 1,
    walletBalance: 5000,
    lockedEarnings: 1500,
    totalEarnings: 6500,
    rank: 4,
    spinsRemaining: 0,
    sponsorId: "arjun-1",
    placementId: "arjun-1",
    kycStatus: "unverified"
  },
  {
    id: "sim-1", name: "Kavya Singh", email: "kavya@growthcanopy.com", phone: "9123456001",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active", role: "user", joinedAt: new Date().toISOString(), membershipExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 0, qualified: false, qualificationDeadline: new Date().toISOString(), currentStage: 0, walletBalance: 0, lockedEarnings: 0, totalEarnings: 0,
    rank: 6, spinsRemaining: 0, sponsorId: "arjun-1", placementId: "arjun-1", kycStatus: "unverified"
  },
  {
    id: "sim-2", name: "Rahul Das", email: "rahul@growthcanopy.com", phone: "9123456002",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active", role: "user", joinedAt: new Date().toISOString(), membershipExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 0, qualified: false, qualificationDeadline: new Date().toISOString(), currentStage: 0, walletBalance: 0, lockedEarnings: 0, totalEarnings: 0,
    rank: 7, spinsRemaining: 0, sponsorId: "arjun-1", placementId: "arjun-1", kycStatus: "unverified"
  },
  {
    id: "sim-3", name: "Neha Patel", email: "neha@growthcanopy.com", phone: "9123456003",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active", role: "user", joinedAt: new Date().toISOString(), membershipExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 0, qualified: false, qualificationDeadline: new Date().toISOString(), currentStage: 0, walletBalance: 0, lockedEarnings: 0, totalEarnings: 0,
    rank: 8, spinsRemaining: 0, sponsorId: "arjun-1", placementId: "arjun-1", kycStatus: "unverified"
  },
  {
    id: "sim-4", name: "Anil Kumar", email: "anil@growthcanopy.com", phone: "9123456004",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    status: "active", role: "user", joinedAt: new Date().toISOString(), membershipExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 0, qualified: false, qualificationDeadline: new Date().toISOString(), currentStage: 0, walletBalance: 0, lockedEarnings: 0, totalEarnings: 0,
    rank: 9, spinsRemaining: 0, sponsorId: "arjun-1", placementId: "arjun-1", kycStatus: "unverified"
  },
  {
    id: "dormant-1",
    name: "Aman Verma",
    email: "aman@growthcanopy.com",
    phone: "9123456783",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
    status: "dormant",
    role: "user",
    joinedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(), // Joined 25 days ago, didn't do 10 directs in 14 days
    membershipExpiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // membership still active
    totalReferrals: 2,
    qualified: false,
    qualificationDeadline: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(), // expired 11 days ago
    currentStage: 0,
    walletBalance: 0,
    lockedEarnings: 4000,
    totalEarnings: 0,
    rank: 5,
    spinsRemaining: 0,
    sponsorId: "rohit-1",
    placementId: "rohit-1",
    kycStatus: "unverified"
  }
];

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    userId: "admin-1",
    userName: "Growth Admin",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Welcome everyone to The Growth Canopy community! Keep pushing your qualification goals. Remember: Join, Learn, Qualify, Grow, Rise! 🚀🌱",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    isAdmin: true
  },
  {
    id: "msg-2",
    userId: "rohit-1",
    userName: "Rohit Verma",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Just completed Stage 2 (The Builder)! The learning modules on spillover systems were extremely helpful. High-value content!",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "msg-3",
    userId: "neha-1",
    userName: "Neha Kapoor",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Almost qualified for Stage 2 as well! Only 4 members remaining in my vertical tree lineage. Let's do this team! 💪🙌",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    userId: "admin-1",
    amount: 1000,
    type: "reward",
    status: "completed",
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Stage 1 (The Pioneer) Milestone Release Reward"
  },
  {
    id: "tx-2",
    userId: "admin-1",
    amount: 11630,
    type: "commission",
    status: "completed",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Vertical Tree Placement Commission (Level 1 downlines)"
  },
  {
    id: "tx-3",
    userId: "admin-1",
    amount: 5000,
    type: "payout",
    status: "pending",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Wallet Balance Withdrawal request"
  }
];

const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-1",
    userId: "arjun-1",
    category: 'urgent',
    type: 'warning',
    title: 'Dormant Warning!',
    message: 'You have 3 days left to complete your 10 direct referrals. Earning will be locked if you fail to complete this goal on time!',
    date: new Date().toISOString(),
    read: false
  },
  {
    id: "notif-2",
    userId: "arjun-1",
    category: 'urgent',
    type: 'payment',
    title: 'Action Required',
    message: 'Please update your UPI ID to receive placement commissions. Your pending payouts are currently on hold until this is resolved.',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: "notif-3",
    userId: "arjun-1",
    category: 'motivation',
    type: 'referral',
    title: 'Tree Growth!',
    message: 'Alex just joined your tree! Next generation unlocked. Keep going and build your strong network.',
    date: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: "notif-4",
    userId: "arjun-1",
    category: 'motivation',
    type: 'reward',
    title: 'Leaderboard Update',
    message: 'You jumped 5 spots! Currently Rank #8 for the Monthly Spin. Keep referring to reach Rank #1 and win the mega prize.',
    date: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    read: false
  }
];

// Helper to Load / Save state
interface DbSchema {
  users: User[];
  courses: Course[];
  messages: ChatMessage[];
  transactions: Transaction[];
  notifications: AppNotification[];
  activeUserSession: string; // user id of logged in user
}

function loadDb(): DbSchema {
  if (fs.existsSync(DB_PATH)) {
    try {
      const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
      if (!data.notifications) {
        data.notifications = [...DEFAULT_NOTIFICATIONS];
        saveDb(data);
      }
      return data;
    } catch (err) {
      console.error("Error reading database file, loading defaults.", err);
    }
  }

  const defaultDb: DbSchema = {
    users: DEFAULT_USERS,
    courses: DEFAULT_COURSES,
    messages: DEFAULT_MESSAGES,
    transactions: DEFAULT_TRANSACTIONS,
    notifications: DEFAULT_NOTIFICATIONS,
    activeUserSession: "arjun-1" // Arjun Malhotra default session
  };
  saveDb(defaultDb);
  return defaultDb;
}

function saveDb(data: DbSchema) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing to database file", err);
  }
}

// Automatically evaluate qualification window logic on fetch
function checkQualifications(db: DbSchema) {
  const now = new Date();
  let updated = false;

  db.users.forEach(user => {
    // If unpaid, don't trigger countdown logic
    if (user.status === "unpaid") return;

    // Check 14-day qualification window
    if (!user.qualified) {
      const deadline = new Date(user.qualificationDeadline);
      if (now > deadline) {
        // Did user reach 10 direct referrals?
        if (user.totalReferrals >= 10) {
          user.qualified = true;
          db.notifications = db.notifications.filter(n => !(n.userId === user.id && n.title === 'Dormant Warning!'));
          updateStageTiers(db, user.id);
          updated = true;
        } else {
          // Qualification failed. If user is currently active, transition to dormant!
          if (user.status === "active") {
            user.status = "dormant";
            updated = true;
          }
        }
      } else {
        // Has user completed 10 direct referrals within the window?
        if (user.totalReferrals >= 10) {
          user.qualified = true;
          db.notifications = db.notifications.filter(n => !(n.userId === user.id && n.title === 'Dormant Warning!'));
          updateStageTiers(db, user.id);
          updated = true;
        }
      }
    }

    // Release locked earnings if qualified
    if (user.qualified && user.lockedEarnings > 0) {
      user.walletBalance += user.lockedEarnings;
      user.lockedEarnings = 0;
      
      // Update all pending commission/reward transactions to completed
      db.transactions.forEach(tx => {
        if (tx.userId === user.id && tx.status === 'pending' && (tx.type === 'commission' || tx.type === 'reward')) {
          tx.status = 'completed';
        }
      });
      
      updated = true;
    }

    // Check membership expiration
    const expiry = new Date(user.membershipExpiresAt);
    if (now > expiry) {
      // 3 days grace period as per recent spec
      const gracePeriodEnd = new Date(expiry.getTime() + 3 * 24 * 60 * 60 * 1000);
      if (now > gracePeriodEnd) {
        if (user.status !== "dormant" && (user.status as string) !== "unpaid") {
          user.status = "unpaid"; // expired beyond grace period
          updated = true;
        }
      }
    }
  });

  if (updated) {
    saveDb(db);
  }
}

// Spillover Breadth-First-Search placement finder
function findPlacementSpot(db: DbSchema, rootSponsorId: string): string {
  const queue: string[] = [rootSponsorId];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    visited.add(currentId);

    // Find children currently placed under currentId
    const children = db.users.filter(u => u.placementId === currentId);

    // Limit of binary tree (up to 2 children directly per placement node)
    if (children.length < 2) {
      return currentId;
    }

    // Add children to queue to search lower levels
    children.forEach(child => {
      if (!visited.has(child.id)) {
        queue.push(child.id);
      }
    });
  }

  return rootSponsorId; // Fallback
}

// Update Stage Tier of the user based on member count
function updateStageTiers(db: DbSchema, userId: string) {
  const user = db.users.find(u => u.id === userId);
  if (!user) return;

  // Auto-qualify if they hit 10 directs and aren't dormant
  if (user.status !== 'dormant' && user.totalReferrals >= 10 && !user.qualified) {
    user.qualified = true;
  }

  // Let's count vertical tree members in user's lineage
  // To find vertical tree size, we find all descendants in the placement tree
  let lineageCount = 0;
  const queue: string[] = [user.id];
  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const directChildren = db.users.filter(u => u.placementId === currentId);
    lineageCount += directChildren.length;
    directChildren.forEach(c => queue.push(c.id));
  }

  // Set Stage based on direct referrals & vertical members:
  // Level 1: 10 directs (Qualified)
  // Level 2: 100 members
  // Level 3: 1,000 members
  // Level 4: 10,000 members
  // Level 5: 100,000 members
  let stage = 0;
  let rewardPayout = 0;

  if (lineageCount >= 111110) {
    stage = 5;
  } else if (lineageCount >= 11110) {
    stage = 4;
  } else if (lineageCount >= 1110) {
    stage = 3;
  } else if (lineageCount >= 110) {
    stage = 2;
  } else if (lineageCount >= 10) {
    stage = 1;
  } else {
    stage = 0;
  }

  // If stage increased, add reward to transaction & wallet/locked
  if (stage > user.currentStage) {
    const stageNames = ["The Seed", "Level 1", "Level 2", "Level 3", "Level 4", "Level 5"];
    const rewards = [0, 1000, 5000, 30000, 200000, 1000000];

    for (let s = user.currentStage + 1; s <= stage; s++) {
      const rewardPayout = rewards[s];
      const newStageName = stageNames[s];

      const newTx: Transaction = {
        id: `reward-${Date.now()}-${s}`,
        userId: user.id,
        amount: rewardPayout,
        type: "reward",
        status: user.qualified ? "completed" : "pending",
        date: new Date().toISOString(),
        description: `Unlocked ${newStageName} Stage Milestone Reward`
      };

      if (user.qualified) {
        user.walletBalance += rewardPayout;
        user.totalEarnings += rewardPayout;
      } else {
        user.lockedEarnings += rewardPayout;
        user.totalEarnings += rewardPayout;
      }

      db.transactions.unshift(newTx);
      
      db.notifications.unshift({
        id: `notif-stage-${Date.now()}-${s}-${Math.random()}`,
        userId: user.id,
        category: 'motivation',
        type: 'reward',
        title: 'Level Up!',
        message: `Congratulations! You have reached ${newStageName}. Your reward of ₹${rewardPayout} has been processed.`,
        date: new Date().toISOString(),
        read: false
      });
    }
    user.currentStage = stage;
  }
}

// Endpoints

// Authentication & Session
app.get("/api/auth/me", (req, res) => {
  const db = loadDb();
  checkQualifications(db);
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  // Calculate lineage stats
  let lineageCount = 0;
  const queue: string[] = [me.id];
  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const directChildren = db.users.filter(u => u.placementId === currentId);
    lineageCount += directChildren.length;
    directChildren.forEach(c => queue.push(c.id));
  }

  res.json({ user: me, lineageCount });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const db = loadDb();
  
  // For easy demonstration, user can login with any existing email
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(400).json({ error: "User not found. Use a default user email (e.g. arjun@growthcanopy.com or admin@growthcanopy.com)" });
  }

  db.activeUserSession = user.id;
  saveDb(db);
  res.json({ success: true, user });
});

app.post("/api/auth/logout", (req, res) => {
  const db = loadDb();
  db.activeUserSession = null;
  saveDb(db);
  res.json({ success: true });
});

app.post("/api/auth/signup", (req, res) => {
  const { name, email, phone, sponsorEmail } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: "Please fill all required fields" });
  }

  const db = loadDb();

  // Check email duplicate
  const exists = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(400).json({ error: "Email already registered" });
  }

  // Find Sponsor
  let sponsor: User | undefined;
  if (sponsorEmail) {
    sponsor = db.users.find(u => u.email.toLowerCase() === sponsorEmail.toLowerCase());
  }
  // Default sponsor is Admin if none supplied or found
  if (!sponsor) {
    sponsor = db.users.find(u => u.role === "admin") || db.users[0];
  }

  // Find Placement via Spillover Breadth-First-Search
  const placementId = findPlacementSpot(db, sponsor.id);

  const newUser: User = {
    id: `user-${Date.now()}`,
    name,
    email,
    phone,
    avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?auto=format&fit=crop&w=150&h=150&q=80`,
    status: "unpaid", // Needs ₹500 prepaid membership purchase first
    role: "user",
    joinedAt: new Date().toISOString(),
    membershipExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    totalReferrals: 0,
    qualified: false,
    qualificationDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    currentStage: 0,
    walletBalance: 0,
    lockedEarnings: 0,
    totalEarnings: 0,
    rank: db.users.length + 1,
    spinsRemaining: 0,
    sponsorId: sponsor.id,
    placementId: placementId,
    kycStatus: "unverified"
  };

  // Add referral count to sponsor
  sponsor.totalReferrals += 1;
  updateStageTiers(db, sponsor.id);

  db.users.push(newUser);
  db.activeUserSession = newUser.id;
  saveDb(db);

  res.json({ success: true, user: newUser });
});

// Razorpay Membership Purchase simulation
app.post("/api/auth/membership/pay", (req, res) => {
  const { paymentId, amount } = req.body;
  if (!paymentId) {
    return res.status(400).json({ error: "Razorpay payment id is required" });
  }

  const db = loadDb();
  const user = db.users.find(u => u.id === db.activeUserSession);
  if (!user) {
    return res.status(404).json({ error: "User session expired" });
  }

  // Update status and membership details
  user.status = "active";
  user.membershipExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  // Ensure we restart/reset qualification deadline if reactivated
  user.qualificationDeadline = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();

  // Create membership payment transaction
  const newTx: Transaction = {
    id: `tx-pay-${Date.now()}`,
    userId: user.id,
    amount: amount || 500,
    type: "membership",
    status: "completed",
    date: new Date().toISOString(),
    description: "Prepaid Monthly Membership (Simulated Razorpay Gateway)"
  };

  db.transactions.unshift(newTx);

  // Still need to recalculate stages for all upline members, as their network size has grown
  let currentPlacementId = user.placementId;
  let level = 1;

  while (currentPlacementId && level <= 4) {
    const parent = db.users.find(u => u.id === currentPlacementId);
    
    if (parent && parent.status === "active" && parent.currentStage < 5) {
      updateStageTiers(db, parent.id);
    }
    
    // Level still increments even if skipped to maintain true tree depth, or we can just skip the user visually.
    level++;
    currentPlacementId = parent ? parent.placementId : null;
  }

  saveDb(db);
  res.json({ success: true, user });
});

// Simulated Time Travel: Jump days forward to test grace periods, countdown alerts, dormancy
app.post("/api/sim/time", (req, res) => {
  const { daysToJump } = req.body;
  if (typeof daysToJump !== "number") {
    return res.status(400).json({ error: "Invalid days specified" });
  }

  const db = loadDb();
  const msToJump = daysToJump * 24 * 60 * 60 * 1000;

  db.users.forEach(user => {
    // Offset critical timestamps backwards to simulate time moving forward
    user.joinedAt = new Date(new Date(user.joinedAt).getTime() - msToJump).toISOString();
    user.membershipExpiresAt = new Date(new Date(user.membershipExpiresAt).getTime() - msToJump).toISOString();
    user.qualificationDeadline = new Date(new Date(user.qualificationDeadline).getTime() - msToJump).toISOString();
  });

  db.transactions.forEach(tx => {
    tx.date = new Date(new Date(tx.date).getTime() - msToJump).toISOString();
  });

  saveDb(db);
  checkQualifications(db);

  res.json({ success: true, message: `Time traveled ${daysToJump} days forward! System qualifications recalculated.` });
});

// Simulated Referrals Generator: Adds direct referrals to test progression and spillovers
app.post("/api/sim/referrals", (req, res) => {
  const { count } = req.body;
  const referralCount = Number(count) || 1;

  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me) {
    return res.status(404).json({ error: "Active user not found" });
  }

  const generatedUsers: User[] = [];

  for (let i = 0; i < referralCount; i++) {
    const randomName = `${["Rahul", "Sneha", "Karan", "Priya", "Amit", "Simran", "Deepak", "Anjali", "Suresh", "Divya"][Math.floor(Math.random() * 10)]} ${["Gupta", "Sharma", "Singh", "Reddy", "Patel", "Joshi", "Das", "Mehta", "Iyer", "Kumar"][Math.floor(Math.random() * 10)]}`;
    const randomId = `sim-ref-${Date.now()}-${i}`;
    
    // Find spillover placement spot under current user lineage
    const placementId = findPlacementSpot(db, me.id);

    const refUser: User = {
      id: randomId,
      name: randomName,
      email: `ref.${randomId}@growthcanopy.com`,
      phone: `99${Math.floor(10000000 + Math.random() * 90000000)}`,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?auto=format&fit=crop&w=150&h=150&q=80`,
      status: "active",
      role: "user",
      joinedAt: new Date().toISOString(),
      membershipExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      totalReferrals: 0,
      qualified: false,
      qualificationDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      currentStage: 0,
      walletBalance: 0,
      lockedEarnings: 0,
      totalEarnings: 0,
      rank: db.users.length + 1,
      spinsRemaining: 0,
      sponsorId: me.id,
      placementId: placementId,
      kycStatus: "unverified"
    };

    generatedUsers.push(refUser);
    db.users.push(refUser);
  }

  // Update sponsor stats
  me.totalReferrals += referralCount;

  generatedUsers.forEach(ref => {
    const sponsor = db.users.find(u => u.id === ref.sponsorId);
    if (sponsor) {
      db.notifications.unshift({
        id: `notif-ref-${Date.now()}-${Math.random()}`,
        userId: sponsor.id,
        category: 'motivation',
        type: 'referral',
        title: 'Tree Growth!',
        message: `${ref.name} just joined your tree! Next generation unlocked. Keep going and build your strong network.`,
        date: new Date().toISOString(),
        read: false
      });
    }
  });

  // Recalculate stages for all upline members
  generatedUsers.forEach(ref => {
    let currentPlacementId = ref.placementId;
    let level = 1;

    while (currentPlacementId && level <= 4) {
      const parent = db.users.find(u => u.id === currentPlacementId);
      if (parent && parent.status === "active" && parent.currentStage < 5) {
        updateStageTiers(db, parent.id);
      }
      currentPlacementId = parent ? parent.placementId : null;
      level++;
    }
  });

  checkQualifications(db);
  updateStageTiers(db, me.id);
  saveDb(db);

  res.json({ success: true, message: `Successfully simulated ${referralCount} referrals under your network using Spillover BFS!` });
});

// Reactivate dormant user manually or request reactivation
app.post("/api/auth/reactivate", (req, res) => {
  const db = loadDb();
  const user = db.users.find(u => u.id === db.activeUserSession);
  if (!user) {
    return res.status(404).json({ error: "User session expired" });
  }

  // Cooldown constraint checks
  // Page 7 dormant rule: 14 days fail leads to dormant status. Cool-down is 60 days, then reactivation.
  // Let's check if user is dormant
  if (user.status !== "dormant") {
    return res.status(400).json({ error: "User is not in dormant state" });
  }

  // Perform reactivation
  user.status = "reactivated";
  user.joinedAt = new Date().toISOString(); // Reset joins for fresh qualification journey
  user.qualificationDeadline = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();
  user.totalReferrals = 0; // zero restart
  user.qualified = false;
  user.currentStage = 0;

  // Re-place user in next available tree node under sponsor
  const sponsorId = user.sponsorId || db.users.find(u => u.role === "admin")!.id;
  user.placementId = findPlacementSpot(db, sponsorId);

  saveDb(db);
  res.json({ success: true, user, message: "Reactivation successful! Your 14-day qualification countdown has restarted from zero." });
});

// Reset simulation database
app.post("/api/sim/reset", (req, res) => {
  const defaultDb: DbSchema = {
    users: DEFAULT_USERS,
    courses: DEFAULT_COURSES,
    messages: DEFAULT_MESSAGES,
    transactions: DEFAULT_TRANSACTIONS,
    notifications: DEFAULT_NOTIFICATIONS,
    activeUserSession: "arjun-1"
  };
  saveDb(defaultDb);
  res.json({ success: true, message: "Database reset to original high-fidelity seed data." });
});

// Notifications
app.get("/api/notifications", (req, res) => {
  const db = loadDb();
  const notifications = db.notifications.filter(n => n.userId === db.activeUserSession);
  // Sort by date descending
  notifications.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json({ notifications });
});

app.post("/api/notifications/read", (req, res) => {
  const db = loadDb();
  const { id } = req.body || {};
  let updated = false;
  
  if (id) {
    const notif = db.notifications.find(n => n.id === id && n.userId === db.activeUserSession);
    if (notif) {
      notif.read = true;
      updated = true;
    }
  } else {
    // Mark all as read
    const userNotifs = db.notifications.filter(n => n.userId === db.activeUserSession && !n.read);
    userNotifs.forEach(n => {
      n.read = true;
      updated = true;
    });
  }

  if (updated) saveDb(db);
  res.json({ success: true });
});

app.post("/api/notifications/clear", (req, res) => {
  const db = loadDb();
  const originalLength = db.notifications.length;
  db.notifications = db.notifications.filter(n => n.userId !== db.activeUserSession);
  if (db.notifications.length !== originalLength) {
    saveDb(db);
  }
  res.json({ success: true });
});

// Learning Hub
app.get("/api/learning/courses", (req, res) => {
  const db = loadDb();
  res.json({ courses: db.courses });
});

app.post("/api/learning/complete-lesson", (req, res) => {
  const { courseId, lessonId } = req.body;
  const db = loadDb();

  const course = db.courses.find(c => c.id === courseId);
  if (!course) return res.status(404).json({ error: "Course not found" });

  const lesson = course.lessons.find(l => l.id === lessonId);
  if (!lesson) return res.status(404).json({ error: "Lesson not found" });

  lesson.completed = true;
  saveDb(db);
  res.json({ success: true, courses: db.courses });
});

// Live Community & AI Canopy Coach Chat
app.get("/api/community/messages", (req, res) => {
  const db = loadDb();
  res.json({ messages: db.messages });
});

app.post("/api/community/messages", async (req, res) => {
  const { content } = req.body;
  if (!content || content.trim() === "") {
    return res.status(400).json({ error: "Message content cannot be empty" });
  }

  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me) return res.status(401).json({ error: "Unauthorized" });

  const newMessage: ChatMessage = {
    id: `msg-${Date.now()}`,
    userId: me.id,
    userName: me.name,
    userAvatar: me.avatar,
    content,
    timestamp: new Date().toISOString(),
    isAdmin: me.role === "admin"
  };

  db.messages.push(newMessage);

  // Keep messages capped to last 50
  if (db.messages.length > 50) {
    db.messages.shift();
  }

  saveDb(db);

  // AI Canopy Coach response trigger (starts with @ai or contains keyword Coach)
  const query = content.toLowerCase();
  const triggerAi = query.includes("@coach") || query.includes("coach") || query.includes("ai") || query.includes("spillover") || query.includes("qualification");

  if (triggerAi && ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are the Canopy AI Coach, an expert in network marketing, user psychology, professional networking, leadership, and personal growth for the platform "The Growth Canopy".
The user asking is ${me.name}, who is currently in Stage ${me.currentStage} of their growth tree.
Their total refers are ${me.totalReferrals}. Their status is ${me.status} and they are ${me.qualified ? "qualified" : "unqualified (still working towards 10 direct referrals)"}.
Provide a brief, highly motivating, professional, and psychologically encouraging answer (max 3 sentences) in the style of a legendary team captain. Make reference to "The Growth Canopy" and stages of growth (The Seed -> The Pioneer -> The Builder -> The Leader -> The Canopy Master -> The Forest Legend). Do not use markdown headers, lists, or long blocks of text.`,
      });

      const aiMessage: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        userId: "canopy-ai",
        userName: "Canopy Coach AI",
        userAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&h=150&q=80",
        content: response.text || "Keep climbing high! The branches of the canopy stretch far for those who persist in learning and leading.",
        timestamp: new Date().toISOString(),
        isAi: true
      };

      db.messages.push(aiMessage);
      saveDb(db);
    } catch (err) {
      console.error("Gemini AI error: ", err);
    }
  } else if (triggerAi) {
    // Simulated Offline Coach
    setTimeout(() => {
      const dbOffline = loadDb();
      const offlineMsg: ChatMessage = {
        id: `msg-ai-off-${Date.now()}`,
        userId: "canopy-ai",
        userName: "Canopy Coach AI (Offline Mode)",
        userAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&h=150&q=80",
        content: "Consistency is key! Complete your 10 direct referrals within your 14-day gate to unlock unlimited vertical spillover earnings. Let's grow together!",
        timestamp: new Date().toISOString(),
        isAi: true
      };
      dbOffline.messages.push(offlineMsg);
      saveDb(dbOffline);
    }, 1000);
  }

  res.json({ success: true });
});

// Spin Wheel Wheel Prize Wheel Endpoint
app.post("/api/rewards/spin", (req, res) => {
  const db = loadDb();
  const user = db.users.find(u => u.id === db.activeUserSession);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (user.spinsRemaining <= 0) {
    return res.status(400).json({ error: "No spins remaining this month" });
  }

  // Spin Prizes Config
  const prizes = [
    { name: "₹500 Cash Boost", value: 500, type: "cash" },
    { name: "Exclusive Personal Branding Course", value: 1500, type: "course" },
    { name: "Double Spillover Allocation", value: 0, type: "spillover" },
    { name: "₹1,000 Milestone Bonus", value: 1000, type: "cash" },
    { name: "VIP Webinar Pass", value: 500, type: "course" },
    { name: "Try Again Next Month", value: 0, type: "try_again" }
  ];

  // Random spin
  const prizeIndex = Math.floor(Math.random() * prizes.length);
  const selectedPrize = prizes[prizeIndex];

  user.spinsRemaining -= 1;

  if (selectedPrize.type === "cash") {
    if (user.qualified) {
      user.walletBalance += selectedPrize.value;
      user.totalEarnings += selectedPrize.value;
    } else {
      user.lockedEarnings += selectedPrize.value;
    }

    db.transactions.unshift({
      id: `tx-spin-${Date.now()}`,
      userId: user.id,
      amount: selectedPrize.value,
      type: "reward",
      status: "completed",
      date: new Date().toISOString(),
      description: `Spin Wheel Reward: ${selectedPrize.name}`
    });
  }

  saveDb(db);
  res.json({ success: true, prize: selectedPrize, user });
});

// Leaderboard list
app.get("/api/leaderboard", (req, res) => {
  const db = loadDb();
  checkQualifications(db);

  // Derive Leaderboard dynamically based on referrals
  const leaders: LeaderboardEntry[] = db.users
    .filter(u => u.role !== "admin")
    .map((u, i) => ({
      rank: 0,
      userId: u.id,
      name: u.name,
      avatar: u.avatar,
      referrals: u.totalReferrals,
      points: u.totalReferrals * 1000 + (u.currentStage * 2500),
      badge: u.totalReferrals >= 10 ? "Top Performer" : undefined,
      isUser: u.id === db.activeUserSession
    }))
    .sort((a, b) => b.points - a.points)
    .map((item, index) => ({
      ...item,
      rank: index + 1
    }));

  res.json({ leaderboard: leaders });
});

// Withdrawal Request
app.post("/api/rewards/withdraw", (req, res) => {
  const { amount, bankAccount, ifscCode, upiId } = req.body;
  const db = loadDb();
  const user = db.users.find(u => u.id === db.activeUserSession);
  if (!user) return res.status(404).json({ error: "User session expired" });

  if (user.kycStatus !== "verified") {
    return res.status(400).json({ error: "KYC must be verified in Settings before withdrawing funds." });
  }

  if (!user.qualified) {
    return res.status(400).json({ error: "You must complete your 10 Direct Referrals (Qualification) before withdrawing funds." });
  }

  const withdrawAmount = Number(amount);
  if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
    return res.status(400).json({ error: "Please specify a valid withdrawal amount" });
  }

  if (user.walletBalance < withdrawAmount) {
    return res.status(400).json({ error: "Insufficient wallet balance" });
  }

  // Deduct from wallet balance
  user.walletBalance -= withdrawAmount;

  // Save payment coordinates if supplied
  if (bankAccount) user.bankAccount = bankAccount;
  if (ifscCode) user.ifscCode = ifscCode;
  if (upiId) user.upiId = upiId;

  const newTx: Transaction = {
    id: `tx-withdraw-${Date.now()}`,
    userId: user.id,
    amount: withdrawAmount,
    type: "payout",
    status: "processing",
    date: new Date().toISOString(),
    description: `Wallet Balance Withdrawal to ${upiId || 'Bank Account'}`
  };

  db.transactions.unshift(newTx);
  saveDb(db);

  res.json({ success: true, user, transaction: newTx });
});

// Update KYC / Settings
app.post("/api/profile/update", (req, res) => {
  const { name, phone, email, bankAccount, ifscCode, upiId, kycSubmit, socialLinks } = req.body;
  const db = loadDb();
  const user = db.users.find(u => u.id === db.activeUserSession);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (email) user.email = email;
  if (bankAccount) user.bankAccount = bankAccount;
  if (ifscCode) user.ifscCode = ifscCode;
  if (upiId) user.upiId = upiId;
  if (socialLinks) {
    user.socialLinks = {
      ...user.socialLinks,
      ...socialLinks
    };
  }

  if (kycSubmit) {
    user.kycStatus = "verified"; // auto approve for simulation smoothness
  }

  saveDb(db);
  res.json({ success: true, user });
});

// Fetch Transactions
app.get("/api/rewards/transactions", (req, res) => {
  const db = loadDb();
  const txs = db.transactions.filter(t => t.userId === db.activeUserSession);
  res.json({ transactions: txs });
});

// Admin Panel endpoints
app.get("/api/admin/users", (req, res) => {
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied. Admin only." });
  }
  res.json({ users: db.users });
});

app.post("/api/admin/update-user-status", (req, res) => {
  const { userId, status } = req.body;
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const target = db.users.find(u => u.id === userId);
  if (!target) return res.status(404).json({ error: "User not found" });

  target.status = status;
  if (status === "active") {
    // Reset deadline
    target.qualificationDeadline = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();
  }
  saveDb(db);
  res.json({ success: true });
});

app.post("/api/admin/process-payout", (req, res) => {
  const { transactionId, status } = req.body;
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const tx = db.transactions.find(t => t.id === transactionId);
  if (!tx) return res.status(404).json({ error: "Transaction not found" });

  tx.status = status;
  saveDb(db);
  res.json({ success: true });
});

app.get("/api/admin/pending-withdrawals", (req, res) => {
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const pending = db.transactions.filter(t => t.type === "payout" && t.status === "processing");
  res.json({ pending });
});

app.post("/api/admin/users/:userId/status", (req, res) => {
  const { status } = req.body;
  const { userId } = req.params;
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const target = db.users.find(u => u.id === userId);
  if (!target) return res.status(404).json({ error: "User not found" });

  target.status = status;
  if (status === "active") {
    // Reset deadline
    target.qualificationDeadline = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();
  }
  saveDb(db);
  res.json({ success: true });
});

app.get("/api/admin/withdrawals/:txId/audit", (req, res) => {
  const { txId } = req.params;
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const tx = db.transactions.find(t => t.id === txId);
  if (!tx) return res.status(404).json({ error: "Transaction not found" });

  const user = db.users.find(u => u.id === tx.userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const auditData = {
    isQualified: user.qualified,
    isLevelCompleted: user.currentStage >= 1, // Simplified assumption
    hasBeenPaidBefore: db.transactions.some(t => t.userId === user.id && t.type === "payout" && t.status === "completed"),
    userId: user.id,
    userName: user.name,
    amount: tx.amount
  };

  res.json({ audit: auditData });
});

app.post("/api/admin/withdrawals/:txId/approve", (req, res) => {
  const { txId } = req.params;
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const tx = db.transactions.find(t => t.id === txId);
  if (!tx) return res.status(404).json({ error: "Transaction not found" });

  const user = db.users.find(u => u.id === tx.userId);
  if (user) {
     // Perform final check before payout
     if (!user.qualified) {
        return res.status(400).json({ error: "User is not qualified for payouts." });
     }
  }

  tx.status = "completed";
  saveDb(db);
  res.json({ success: true });
});

app.get("/api/admin/stats", (req, res) => {
  const db = loadDb();
  const me = db.users.find(u => u.id === db.activeUserSession);
  if (!me || me.role !== "admin") {
    return res.status(403).json({ error: "Access denied" });
  }

  const totalUsers = db.users.length;
  const activeUsers = db.users.filter(u => u.status === "active").length;
  const dormantUsers = db.users.filter(u => u.status === "dormant").length;
  const pendingWithdrawals = db.transactions.filter(t => t.type === "payout" && t.status === "processing").length;
  const totalRevenue = db.transactions.filter(t => t.type === "membership" && t.status === "completed").reduce((sum, t) => sum + t.amount, 0);

  res.json({
    totalUsers,
    activeUsers,
    dormantUsers,
    pendingWithdrawals,
    totalRevenue
  });
});

// Load DB & Start Vite Server
const dbData = loadDb();
checkQualifications(dbData);

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Growth Canopy server is live on http://localhost:${PORT}`);
  });
}

startServer();
