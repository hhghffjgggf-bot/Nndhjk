import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // hashed in real app
  balance: number;
  totalInvested: number;
  totalEarnings: number;
  status: 'active' | 'banned' | 'withdrawal_restricted';
  createdAt: Date;
}

export interface Investment {
  id: string;
  userId: string;
  planId: string;
  amount: number;
  dailyROI: number;
  duration: number;
  startDate: Date;
  endDate: Date;
  nextPayout: Date;
  totalPayout: number;
  status: 'active' | 'completed' | 'cancelled';
}

export interface Plan {
  id: string;
  title: string;
  imageIcon: string;
  price: number;
  dailyROI: number;
  duration: number;
  status: 'active' | 'inactive';
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  address?: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminConfig {
  depositWalletAddress: string;
  platformFee: number;
  minWithdrawal: number;
}

interface StoreState {
  users: User[];
  investments: Investment[];
  plans: Plan[];
  transactions: Transaction[];
  adminConfig: AdminConfig;
  currentUser: User | null;
  
  // User Actions
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string) => boolean;
  updateUserBalance: (userId: string, amount: number) => void;
  addInvestment: (investment: Omit<Investment, 'id'>) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTransactionStatus: (transactionId: string, status: Transaction['status']) => void;
  
  // Admin Actions
  banUser: (userId: string) => void;
  restrictWithdrawal: (userId: string) => void;
  updatePlan: (planId: string, updates: Partial<Plan>) => void;
  addPlan: (plan: Omit<Plan, 'id'>) => void;
  deletePlan: (planId: string) => void;
  updateAdminConfig: (config: Partial<AdminConfig>) => void;
  processDailyROI: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      users: [
        {
          id: '1',
          name: 'Admin User',
          email: 'admin@invest.com',
          password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // "password"
          balance: 10000,
          totalInvested: 5000,
          totalEarnings: 1200,
          status: 'active',
          createdAt: new Date(),
        },
        {
          id: '2',
          name: 'John Doe',
          email: 'john@example.com',
          password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
          balance: 2500,
          totalInvested: 1000,
          totalEarnings: 200,
          status: 'active',
          createdAt: new Date(),
        },
      ],
      investments: [],
      plans: [
        {
          id: '1',
          title: 'Crypto Mining Pool',
          imageIcon: '💰',
          price: 500,
          dailyROI: 2.5,
          duration: 30,
          status: 'active',
        },
        {
          id: '2',
          title: 'Points Rewards',
          imageIcon: '⭐',
          price: 1000,
          dailyROI: 3.0,
          duration: 60,
          status: 'active',
        },
        {
          id: '3',
          title: 'DeFi Staking',
          imageIcon: '🔷',
          price: 2500,
          dailyROI: 4.0,
          duration: 90,
          status: 'active',
        },
      ],
      transactions: [],
      adminConfig: {
        depositWalletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0',
        platformFee: 2.5,
        minWithdrawal: 50,
      },
      currentUser: null,

      login: (email, password) => {
        const user = get().users.find(u => u.email === email);
        if (user && user.status !== 'banned') {
          // In real app, use bcrypt.compare
          if (password === 'password') { // Simplified for demo
            set({ currentUser: user });
            return true;
          }
        }
        return false;
      },

      logout: () => set({ currentUser: null }),

      register: (name, email, password) => {
        const exists = get().users.some(u => u.email === email);
        if (exists) return false;
        
        const newUser: User = {
          id: Date.now().toString(),
          name,
          email,
          password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // hash in real app
          balance: 0,
          totalInvested: 0,
          totalEarnings: 0,
          status: 'active',
          createdAt: new Date(),
        };
        
        set(state => ({ users: [...state.users, newUser] }));
        return true;
      },

      updateUserBalance: (userId, amount) => {
        set(state => ({
          users: state.users.map(u =>
            u.id === userId ? { ...u, balance: u.balance + amount } : u
          ),
        }));
      },

      addInvestment: (investment) => {
        const newInvestment: Investment = {
          ...investment,
          id: Date.now().toString(),
          startDate: new Date(),
          endDate: new Date(Date.now() + investment.duration * 24 * 60 * 60 * 1000),
          nextPayout: new Date(Date.now() + 24 * 60 * 60 * 1000),
          totalPayout: 0,
          status: 'active',
        };
        
        set(state => ({
          investments: [...state.investments, newInvestment],
          users: state.users.map(u =>
            u.id === investment.userId
              ? {
                  ...u,
                  balance: u.balance - investment.amount,
                  totalInvested: u.totalInvested + investment.amount,
                }
              : u
          ),
        }));
      },

      addTransaction: (transaction) => {
        const newTransaction: Transaction = {
          ...transaction,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set(state => ({ transactions: [...state.transactions, newTransaction] }));
      },

      updateTransactionStatus: (transactionId, status) => {
        set(state => ({
          transactions: state.transactions.map(t =>
            t.id === transactionId ? { ...t, status, updatedAt: new Date() } : t
          ),
        }));
        
        const transaction = get().transactions.find(t => t.id === transactionId);
        if (transaction && status === 'completed') {
          if (transaction.type === 'deposit') {
            get().updateUserBalance(transaction.userId, transaction.amount);
          } else if (transaction.type === 'withdrawal') {
            get().updateUserBalance(transaction.userId, -transaction.amount);
          }
        }
      },

      banUser: (userId) => {
        set(state => ({
          users: state.users.map(u =>
            u.id === userId ? { ...u, status: 'banned' } : u
          ),
        }));
        if (get().currentUser?.id === userId) {
          set({ currentUser: null });
        }
      },

      restrictWithdrawal: (userId) => {
        set(state => ({
          users: state.users.map(u =>
            u.id === userId ? { ...u, status: 'withdrawal_restricted' } : u
          ),
        }));
      },

      updatePlan: (planId, updates) => {
        set(state => ({
          plans: state.plans.map(p =>
            p.id === planId ? { ...p, ...updates } : p
          ),
        }));
      },

      addPlan: (plan) => {
        const newPlan: Plan = {
          ...plan,
          id: Date.now().toString(),
        };
        set(state => ({ plans: [...state.plans, newPlan] }));
      },

      deletePlan: (planId) => {
        set(state => ({ plans: state.plans.filter(p => p.id !== planId) }));
      },

      updateAdminConfig: (config) => {
        set(state => ({
          adminConfig: { ...state.adminConfig, ...config },
        }));
      },

      processDailyROI: () => {
        const now = new Date();
        const activeInvestments = get().investments.filter(
          i => i.status === 'active' && i.nextPayout <= now
        );
        
        activeInvestments.forEach(investment => {
          const dailyPayout = (investment.amount * investment.dailyROI) / 100;
          get().updateUserBalance(investment.userId, dailyPayout);
          
          const updatedInvestment = {
            ...investment,
            totalPayout: investment.totalPayout + dailyPayout,
            nextPayout: new Date(now.getTime() + 24 * 60 * 60 * 1000),
          };
          
          if (updatedInvestment.totalPayout >= investment.amount * (1 + investment.dailyROI * investment.duration / 100)) {
            updatedInvestment.status = 'completed';
          }
          
          set(state => ({
            investments: state.investments.map(i =>
              i.id === investment.id ? updatedInvestment : i
            ),
            users: state.users.map(u =>
              u.id === investment.userId
                ? { ...u, totalEarnings: u.totalEarnings + dailyPayout }
                : u
            ),
          }));
        });
      },
    }),
    {
      name: 'investment-platform-storage',
    }
  )
);