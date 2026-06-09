'use client';

import { useStore } from '@/lib/store';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Copy, Check } from 'lucide-react';

export default function DepositModule() {
  const { adminConfig, currentUser, addTransaction } = useStore();
  const [amount, setAmount] = useState('');
  const [copied, setCopied] = useState(false);

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const depositAmount = parseFloat(amount);
    
    if (isNaN(depositAmount) || depositAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (!currentUser) return;
    
    addTransaction({
      userId: currentUser.id,
      type: 'deposit',
      amount: depositAmount,
      address: adminConfig.depositWalletAddress,
      status: 'pending',
    });
    
    toast.success('Deposit request submitted! Awaiting admin approval.');
    setAmount('');
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(adminConfig.depositWalletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Address copied!');
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Deposit Funds</h2>
      
      <div className="bg-slate-800 rounded-xl p-6 mb-6">
        <p className="text-sm text-gray-400 mb-2">Deposit Wallet Address</p>
        <div className="flex items-center space-x-2 bg-slate-900 rounded-lg p-3">
          <code className="flex-1 text-sm font-mono break-all">{adminConfig.depositWalletAddress}</code>
          <button
            onClick={copyAddress}
            className="p-2 hover:bg-slate-700 rounded transition"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">Send exactly the amount you specify below to this address</p>
      </div>
      
      <form onSubmit={handleDeposit} className="bg-slate-800 rounded-xl p-6">
        <label className="block mb-4">
          <span className="text-sm font-medium mb-2 block">Amount (USD)</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="10"
            step="1"
            required
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
            placeholder="Min. $10"
          />
        </label>
        
        <button
          type="submit"
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-medium transition"
        >
          Submit Deposit Request
        </button>
      </form>
    </div>
  );
}
