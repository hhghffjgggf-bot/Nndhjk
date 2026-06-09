'use client';

import { useStore } from '@/lib/store';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function WithdrawalModule() {
  const { currentUser, adminConfig, addTransaction } = useStore();
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentUser?.status === 'withdrawal_restricted') {
      toast.error('Withdrawal locked on your account. Contact support.');
      return;
    }
    
    const withdrawAmount = parseFloat(amount);
    
    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (withdrawAmount < adminConfig.minWithdrawal) {
      toast.error(`Minimum withdrawal is $${adminConfig.minWithdrawal}`);
      return;
    }
    
    if (!currentUser || currentUser.balance < withdrawAmount) {
      toast.error('Insufficient balance');
      return;
    }
    
    if (!address.trim()) {
      toast.error('Please enter withdrawal address');
      return;
    }
    
    addTransaction({
      userId: currentUser.id,
      type: 'withdrawal',
      amount: withdrawAmount,
      address: address,
      status: 'pending',
    });
    
    toast.success('Withdrawal request submitted for approval');
    setAmount('');
    setAddress('');
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Withdraw Funds</h2>
      
      <form onSubmit={handleWithdrawal} className="bg-slate-800 rounded-xl p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Withdrawal Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
              placeholder="Enter wallet address"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Amount (USD)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={adminConfig.minWithdrawal}
              step="1"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
              placeholder={`Min. $${adminConfig.minWithdrawal}`}
            />
            <p className="text-xs text-gray-500 mt-1">Available: ${currentUser?.balance.toFixed(2)}</p>
          </div>
          
          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-medium transition"
          >
            Request Withdrawal
          </button>
        </div>
      </form>
    </div>
  );
}
