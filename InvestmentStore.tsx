'use client';

import { useStore } from '@/lib/store';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function InvestmentStore() {
  const { plans, currentUser, addInvestment } = useStore();
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  
  const activePlans = plans.filter(p => p.status === 'active');

  const handlePurchase = (plan: any) => {
    if (!currentUser) return;
    
    if (currentUser.balance < plan.price) {
      toast.error('Insufficient balance!');
      return;
    }
    
    addInvestment({
      userId: currentUser.id,
      planId: plan.id,
      amount: plan.price,
      dailyROI: plan.dailyROI,
      duration: plan.duration,
    });
    
    toast.success(`Successfully invested in ${plan.title}!`);
    setSelectedPlan(null);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Investment Plans</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activePlans.map((plan) => (
          <div key={plan.id} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-emerald-500/50 transition">
            <div className="text-4xl mb-3">{plan.imageIcon}</div>
            <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
            <p className="text-2xl font-bold text-emerald-400 mb-4">${plan.price}</p>
            <div className="space-y-2 text-gray-300 mb-6">
              <p>📈 {plan.dailyROI}% Daily Return</p>
              <p>⏱️ {plan.duration} Days Duration</p>
              <p>💰 Total ROI: {Math.round(plan.dailyROI * plan.duration)}%</p>
            </div>
            <button
              onClick={() => handlePurchase(plan)}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg transition font-medium"
            >
              Invest Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
