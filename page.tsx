// app/page.tsx - Landing Page
'use client';

import { useStore } from '@/lib/store';
import { DollarSign, TrendingUp, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const { plans } = useStore();
  const activePlans = plans.filter(p => p.status === 'active');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-transparent" />
        <nav className="relative z-10 flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Investlytics
          </div>
          <Link
            href="/login"
            className="px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 transition font-medium"
          >
            Get Started
          </Link>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
              Next Generation Investment Platform
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Automated daily returns, transparent tracking, and secure withdrawals
            </p>
            <Link
              href="/register"
              className="px-8 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 transition font-medium text-lg inline-block"
            >
              Start Earning Today
            </Link>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Investment Plans</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activePlans.map((plan) => (
            <div key={plan.id} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-emerald-500/50 transition">
              <div className="text-5xl mb-4">{plan.imageIcon}</div>
              <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
              <p className="text-3xl font-bold text-emerald-400 mb-4">${plan.price}</p>
              <div className="space-y-2 text-gray-300">
                <p>📈 {plan.dailyROI}% Daily ROI</p>
                <p>⏱️ {plan.duration} Days Duration</p>
                <p>💰 Total: {Math.round(plan.price * (1 + plan.dailyROI * plan.duration / 100))}% Return</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <Shield className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure Platform</h3>
            <p className="text-gray-400">Enterprise-grade security with real-time monitoring</p>
          </div>
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Daily Returns</h3>
            <p className="text-gray-400">Automated profits deposited every 24 hours</p>
          </div>
          <div className="text-center">
            <Zap className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Instant Withdrawals</h3>
            <p className="text-gray-400">Quick processing with dedicated support</p>
          </div>
        </div>
      </div>
    </div>
  );
}
