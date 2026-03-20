import React from 'react';
import { motion } from 'motion/react';
import { Wallet, ArrowUpRight, ArrowDownLeft, History, Coins, CreditCard, RefreshCw } from 'lucide-react';
import { Transaction } from '../types';

export const WalletPage: React.FC<{ tokens: number }> = ({ tokens }) => {
  const transactions: Transaction[] = [
    { id: '1', type: 'Win', amount: 500, date: '2026-03-20 14:30', description: 'Big Win on Platinum Riches' },
    { id: '2', type: 'Spin', amount: -50, date: '2026-03-20 14:28', description: 'Spin on Platinum Riches' },
    { id: '3', type: 'Bonus', amount: 100, date: '2026-03-20 10:00', description: 'Daily Login Bonus' },
    { id: '4', type: 'Referral', amount: 500, date: '2026-03-19 18:45', description: 'Friend Referral: LuckyLydia' },
    { id: '5', type: 'Reward', amount: -1000, date: '2026-03-18 22:15', description: 'Redeemed: 100% Deposit Bonus' },
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-4xl font-black uppercase italic">Token <span className="text-primary">Wallet</span></h1>
        <p className="text-white/50">Manage your $REEL tokens and track your earnings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Balance Card */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-12 neon-border relative overflow-hidden bg-gradient-to-br from-primary/10 to-transparent">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Wallet size={120} />
            </div>
            
            <div className="relative z-10 space-y-8">
              <div className="space-y-2">
                <div className="text-sm text-white/40 uppercase tracking-widest font-bold">Total Balance</div>
                <div className="flex items-baseline gap-4">
                  <span className="text-6xl font-mono font-black text-white">{tokens.toLocaleString()}</span>
                  <span className="text-2xl font-orbitron font-bold text-primary">$REEL</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-3 bg-primary rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-primary/80 transition-all">
                  <ArrowUpRight size={18} />
                  Withdraw to Partner
                </button>
                <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-white/10 transition-all">
                  <RefreshCw size={18} />
                  Exchange Tokens
                </button>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="glass-card p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <History size={20} className="text-primary" />
                Transaction History
              </h3>
              <button className="text-xs text-white/40 hover:text-white transition-colors">View All</button>
            </div>

            <div className="space-y-4">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.amount > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {tx.amount > 0 ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{tx.description}</div>
                      <div className="text-[10px] text-white/30">{tx.date}</div>
                    </div>
                  </div>
                  <div className={`font-mono font-bold ${
                    tx.amount > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-8">
          <div className="glass-card p-8 space-y-6">
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/40">Earnings Breakdown</h3>
            <div className="space-y-6">
              {[
                { label: 'Gameplay Wins', value: 12500, color: 'bg-primary' },
                { label: 'Daily Bonuses', value: 2400, color: 'bg-secondary' },
                { label: 'Referrals', value: 5000, color: 'bg-accent' },
                { label: 'Achievements', value: 1500, color: 'bg-blue-500' },
              ].map((stat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/60">{stat.label}</span>
                    <span className="font-mono font-bold">{stat.value.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${stat.color}`} style={{ width: `${(stat.value / 21400) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 space-y-6 border-secondary/20 bg-secondary/5">
            <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary">
              <CreditCard size={24} />
            </div>
            <div className="space-y-2">
              <h4 className="font-bold">Platinum Rewards Card</h4>
              <p className="text-xs text-white/50 leading-relaxed">
                Link your Platinum Casino loyalty card to instantly sync your $REEL tokens and unlock VIP benefits.
              </p>
            </div>
            <button className="w-full py-3 bg-secondary text-black font-bold text-xs rounded-xl hover:bg-secondary/80 transition-all">
              LINK CARD NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
