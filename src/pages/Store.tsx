import React, { useState } from 'react';
import { motion } from 'motion/react';
import { REWARDS } from '../constants';
import { RewardCard } from '../components/RewardCard';
import { Store, ShoppingBag, History, Sparkles, ShieldCheck } from 'lucide-react';
import { Reward } from '../types';

export const StorePage: React.FC<{ tokens: number; onRedeem: (reward: Reward) => void }> = ({ tokens, onRedeem }) => {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Platinum Casino', 'Partner Rewards', 'Digital Assets'];

  const filteredRewards = REWARDS.filter(reward => 
    activeTab === 'All' || reward.partner === activeTab
  );

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-4xl font-black uppercase italic">Rewards <span className="text-secondary">Store</span></h1>
          <p className="text-white/50">Exchange your hard-earned $REEL tokens for exclusive real-world rewards.</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold hover:bg-white/10 transition-all">
            <History size={18} />
            Redemption History
          </button>
        </div>
      </div>

      {/* Partner Spotlight */}
      <section className="glass-card p-8 md:p-12 neon-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 blur-[80px] pointer-events-none" />
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-24 h-24 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl flex items-center justify-center border border-white/10 shrink-0">
            <ShieldCheck size={48} className="text-primary" />
          </div>
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h2 className="text-2xl font-bold">Platinum Casino Exclusive</h2>
            <p className="text-white/60 text-sm max-w-2xl">
              As our premier partner, Platinum Casino offers the highest value redemptions. From free spins to luxury resort stays, your $REEL tokens go further at Platinum.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <div className="px-3 py-1 bg-primary/10 border border-primary/20 rounded text-[10px] font-bold text-primary uppercase tracking-widest">
                Best Value
              </div>
              <div className="px-3 py-1 bg-secondary/10 border border-secondary/20 rounded text-[10px] font-bold text-secondary uppercase tracking-widest">
                Instant Delivery
              </div>
            </div>
          </div>
          <div className="shrink-0">
            <div className="text-center p-6 bg-black/40 rounded-2xl border border-white/5">
              <div className="text-[10px] text-white/40 uppercase mb-1">Your Balance</div>
              <div className="text-3xl font-mono font-bold text-secondary">{tokens.toLocaleString()}</div>
              <div className="text-[10px] text-secondary font-bold uppercase tracking-tighter">$REEL TOKENS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-4 border-b border-white/10 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 text-sm font-bold transition-all relative ${
              activeTab === tab ? 'text-secondary' : 'text-white/40 hover:text-white'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-[17px] left-0 right-0 h-1 bg-secondary shadow-[0_0_10px_rgba(251,191,36,0.8)]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRewards.map((reward) => (
          <RewardCard
            key={reward.id}
            reward={reward}
            userTokens={tokens}
            onRedeem={onRedeem}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredRewards.length === 0 && (
        <div className="text-center py-24 glass-card space-y-4">
          <ShoppingBag size={48} className="mx-auto text-white/10" />
          <p className="text-white/40 italic">Coming soon! New partner rewards are added every week.</p>
        </div>
      )}

      {/* FAQ Link */}
      <div className="text-center pt-12">
        <p className="text-white/40 text-sm">
          Questions about redemptions? Check our <a href="#" className="text-primary hover:underline">Redemption Guide</a>.
        </p>
      </div>
    </div>
  );
};
