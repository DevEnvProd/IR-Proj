import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, Trophy, Coins, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { SlotMachine } from '../components/SlotMachine';
import { REWARDS } from '../constants';

export const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-primary uppercase tracking-widest"
              >
                <Star size={14} fill="currentColor" />
                The Ultimate Play-to-Earn Platform
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-black leading-tight"
              >
                SPIN. EARN. <br />
                <span className="neon-text-purple">REDEEM.</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-white/60 max-w-xl mx-auto lg:mx-0"
              >
                Play free slots, accumulate $REEL tokens, and unlock exclusive rewards at Platinum Casino and partner venues worldwide with InsReward.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap justify-center lg:justify-start gap-4"
              >
                <Link
                  to="/lobby"
                  className="px-8 py-4 bg-primary rounded-full font-orbitron font-bold text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center gap-2"
                >
                  PLAY NOW <Play size={16} fill="currentColor" />
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-orbitron font-bold text-sm hover:bg-white/10 transition-all"
                >
                  HOW IT WORKS
                </Link>
              </motion.div>

              <div className="flex justify-center lg:justify-start items-center gap-8 pt-4">
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-mono font-bold text-secondary">1,234,567</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Global Jackpot</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-mono font-bold text-accent">24,892</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Active Players</div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="flex-1 w-full"
            >
              <SlotMachine gameName="Platinum Riches" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="container mx-auto px-4">
        <div className="glass-card p-12 neon-border flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Official Rewards Partner</h3>
            <p className="text-white/50 text-sm">Redeem your $REEL tokens exclusively at our premier partner.</p>
          </div>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center border border-white/10 group-hover:border-primary transition-all">
              <ShieldCheck size={32} className="text-primary" />
            </div>
            <div>
              <div className="text-xl font-orbitron font-black tracking-tighter">PLATINUM</div>
              <div className="text-xs text-white/40 tracking-[0.3em]">CASINO & RESORT</div>
            </div>
          </div>
          <Link to="/partner" className="text-primary font-bold text-sm flex items-center gap-2 hover:underline">
            View Partner Benefits <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl font-black uppercase italic">How to <span className="text-primary">Win</span></h2>
          <p className="text-white/50">Follow these three simple steps to start earning real casino rewards today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Pick a Game', desc: 'Choose from our wide selection of high-quality slot machines in the lobby.', icon: Gamepad2 },
            { step: '02', title: 'Earn Tokens', desc: 'Spin the reels and hit winning combinations to accumulate $REEL tokens.', icon: Coins },
            { step: '03', title: 'Redeem Rewards', desc: 'Visit the rewards store to exchange your tokens for real casino bonuses.', icon: Store }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-8 space-y-6 relative overflow-hidden group">
              <div className="text-6xl font-black text-white/5 absolute -top-4 -right-4 group-hover:text-primary/10 transition-colors">
                {item.step}
              </div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                {/* @ts-ignore */}
                <item.icon size={28} />
              </div>
              <h4 className="text-xl font-bold">{item.title}</h4>
              <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Rewards */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-black uppercase italic">Featured <span className="text-secondary">Rewards</span></h2>
            <p className="text-white/50 text-sm">Top picks from the Rewards Store this week.</p>
          </div>
          <Link to="/store" className="text-white/60 hover:text-white text-sm font-bold flex items-center gap-2">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REWARDS.map((reward) => (
            <div key={reward.id} className="glass-card overflow-hidden border-white/5 group">
              <div className="aspect-video relative overflow-hidden">
                <img src={reward.image} alt={reward.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-space to-transparent opacity-60" />
              </div>
              <div className="p-4 space-y-3">
                <div className="text-[10px] text-primary font-bold uppercase tracking-widest">{reward.partner}</div>
                <h4 className="font-bold text-sm line-clamp-1">{reward.title}</h4>
                <div className="flex items-center gap-2 text-secondary font-mono text-sm font-bold">
                  <Coins size={14} /> {reward.cost.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// Mock icons for the How It Works section
const Gamepad2 = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>
);
const Store = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>
);
