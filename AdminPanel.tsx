'use client';

import { AdminGuard } from '@/components/AdminGuard';
import { Sidebar } from '@/components/Sidebar';
import { useStore } from '@/lib/store';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Ban, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('admin-users');
  const { 
    users, plans, transactions, adminConfig,
    banUser, restrictWithdrawal, updatePlan, addPlan, deletePlan,
    updateAdminConfig, updateTransactionStatus
  } = useStore();

  return (
    <AdminGuard>
      <div className="flex h-screen bg-slate-900">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 overflow-y-auto p-8">
          {activeTab === 'admin-users' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">User Management</h2>
              <div className="bg-slate-800 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-slate-700">
                    <tr>
                      <th className="text-left p-4">Name</th>
                      <th className="text-left p-4">Email</th>
                      <th className="text-left p-4">Balance</th>
                      <th className="text-left p-4">Status</th>
                      <th className="text-left p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id} className="border-t border-slate-700">
                        <td className="p-4">{user.name}</td>
                        <td className="p-4">{user.email}</td>
                        <td className="p-4">${user.balance.toFixed(2)}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            user.status === 'banned' ? 'bg-red-500/20 text-red-400' :
                            user.status === 'withdrawal_restricted' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-4 space-x-2">
                          <button
                            onClick={() => banUser(user.id)}
                            className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded transition"
                            title="Ban User"
                          >
                            <Ban className="w-4 h-4 text-red-400" />
                          </button>
                          <button
                            onClick={() => restrictWithdrawal(user.id)}
                            className="p-2 bg-yellow-500/10 hover:bg-yellow-500/20 rounded transition"
                            title="Restrict Withdrawal"
                          >
                            <AlertTriangle className="w-4 h-4 text-yellow-400" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'admin-plans' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Plan Manager</h2>
                <button
                  onClick={() => {
                    const title = prompt('Enter plan title');
                    if (title) {
                      addPlan({
                        title,
                        imageIcon: prompt('Enter emoji/icon') || '💰',
                        price: parseFloat(prompt('Enter price') || '0'),
                        dailyROI: parseFloat(prompt('Enter daily ROI %') || '0'),
                        duration: parseInt(prompt('Enter duration days') || '0'),
                        status: 'active',
                      });
                      toast.success('Plan added successfully');
                    }
                  }}
                  className="px-4 py-2 bg-emerald-600 rounded-lg hover:bg-emerald-700 transition"
                >
                  Add New Plan
                </button>
              </div>
              
              <div className="grid gap-6">
                {plans.map(plan => (
                  <div key={plan.id} className="bg-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="text-3xl">{plan.imageIcon}</div>
                        <h3 className="text-xl font-bold">{plan.title}</h3>
                        <p className="text-emerald-400">${plan.price}</p>
                        <p>{plan.dailyROI}% daily · {plan.duration} days</p>
                      </div>
                      <div className="space-x-2">
                        <button
                          onClick={() => {
                            const newTitle = prompt('New title', plan.title);
                            if (newTitle) updatePlan(plan.id, { title: newTitle });
                          }}
                          className="p-2 bg-blue-500/10 hover:bg-blue-500/20 rounded"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Delete plan?')) deletePlan(plan.id);
                          }}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                        <button
                          onClick={() => updatePlan(plan.id, { 
                            status: plan.status === 'active' ? 'inactive' : 'active' 
                          })}
                          className={`px-3 py-1 rounded text-sm ${
                            plan.status === 'active' 
                              ? 'bg-emerald-500/20 text-emerald-400' 
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {plan.status}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'admin-transactions' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Transaction Queue</h2>
              
              <div className="space-y-8">
                {/* Pending Deposits */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Pending Deposits</h3>
                  {transactions.filter(t => t.type === 'deposit' && t.status === 'pending').map(tx => {
                    const user = users.find(u => u.id === tx.userId);
                    return (
                      <div key={tx.id} className="bg-slate-800 rounded-lg p-4 mb-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold">{user?.name}</p>
                            <p className="text-emerald-400">${tx.amount}</p>
                            <p className="text-xs text-gray-500">{tx.address}</p>
                          </div>
                          <div className="space-x-2">
                            <button
                              onClick={() => updateTransactionStatus(tx.id, 'completed')}
                              className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 rounded"
                            >
                              <CheckCircle className="w-5 h-5 text-emerald-400" />
                            </button>
                            <button
                              onClick={() => updateTransactionStatus(tx.id, 'failed')}
                              className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded"
                            >
                              <XCircle className="w-5 h-5 text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pending Withdrawals */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Pending Withdrawals</h3>
                  {transactions.filter(t => t.type === 'withdrawal' && t.status === 'pending').map(tx => {
                    const user = users.find(u => u.id === tx.userId);
                    return (
                      <div key={tx.id} className="bg-slate-800 rounded-lg p-4 mb-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold">{user?.name}</p>
                            <p className="text-red-400">-${tx.amount}</p>
                            <p className="text-xs text-gray-500">To: {tx.address}</p>
                          </div>
                          <div className="space-x-2">
                            <button
                              onClick={() => updateTransactionStatus(tx.id, 'completed')}
                              className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 rounded"
                            >
                              <CheckCircle className="w-5 h-5 text-emerald-400" />
                            </button>
                            <button
                              onClick={() => updateTransactionStatus(tx.id, 'failed')}
                              className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded"
                            >
                              <XCircle className="w-5 h-5 text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'admin-settings' && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold mb-6">Platform Settings</h2>
              <div className="bg-slate-800 rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Deposit Wallet Address</label>
                  <input
                    type="text"
                    value={adminConfig.depositWalletAddress}
                    onChange={(e) => updateAdminConfig({ depositWalletAddress: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Minimum Withdrawal (USD)</label>
                  <input
                    type="number"
                    value={adminConfig.minWithdrawal}
                    onChange={(e) => updateAdminConfig({ minWithdrawal: parseFloat(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Platform Fee (%)</label>
                  <input
                    type="number"
                    value={adminConfig.platformFee}
                    onChange={(e) => updateAdminConfig({ platformFee: parseFloat(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </AdminGuard>
  );
}
