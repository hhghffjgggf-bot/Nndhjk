'use client';

import { LayoutDashboard, ShoppingBag, CreditCard, LogOut, Settings, Users, Package, Activity, Coins } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { currentUser, logout } = useStore();
  const router = useRouter();
  const isAdmin = currentUser?.email === 'admin@invest.com';

  const userTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'invest', label: 'Invest', icon: ShoppingBag },
    { id: 'deposit', label: 'Deposit', icon: CreditCard },
    { id: 'withdraw', label: 'Withdraw', icon: Coins },
  ];

  const adminTabs = [
    { id: 'admin-users', label: 'User Management', icon: Users },
    { id: 'admin-plans', label: 'Plan Manager', icon: Package },
    { id: 'admin-transactions', label: 'Transactions', icon: Activity },
    { id: 'admin-settings', label: 'Settings', icon: Settings },
  ];

  const tabs = isAdmin ? adminTabs : userTabs;

  return (
    <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
          Investlytics
        </h1>
        {currentUser && (
          <p className="text-sm text-gray-400 mt-2">Welcome, {currentUser.name}</p>
        )}
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white'
                : 'text-gray-400 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={() => {
            logout();
            router.push('/login');
          }}
          className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-red-400 hover:bg-red-400/10 transition"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
