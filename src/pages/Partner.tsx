import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Star, Zap, ExternalLink, Gift, Trophy, ArrowRight, ShieldAlert } from 'lucide-react';

export const PartnerPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 space-y-24">
      {/* Hero */}
      <section className="relative rounded-3xl overflow-hidden glass-card neon-border p-12 md:p-24 text-center space-y-8">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-deep-space to-slate-900 opacity-80" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/casino/1920/1080')] bg-cover bg-center mix-blend-overlay opacity-20" />
        
        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 bg-gradient-to-br from-slate-700 to-slate-900 rounded-3xl flex items-center justify-center border border-white/10 mx-auto mb-8 shadow-2xl"
          >
            <ShieldCheck size={48} className="text-primary" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter">
            PLATINUM <br />
            <span className="text-primary">CASINO & RESORT</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            Our premier rewards partner. Experience world-class gaming, luxury accommodations, and five-star dining.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <a
              href="https://platinumcasino.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-primary text-white font-orbitron font-bold text-sm rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] flex items-center gap-2"
            >
              VISIT PLATINUM CASINO <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[
          { title: 'Exclusive Bonuses', desc: 'Get access to deposit matches and free spins available only to InsReward players.', icon: Gift },
          { title: 'VIP Treatment', desc: 'Redeem tokens for VIP lounge access, priority seating, and dedicated concierge services.', icon: Star },
          { title: 'Real-World Luxury', desc: 'Exchange $REEL for weekend stays, fine dining vouchers, and spa packages.', icon: Trophy },
        ].map((benefit, idx) => (
          <div key={idx} className="glass-card p-10 space-y-6 border-white/5 hover:border-primary/30 transition-all group">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <benefit.icon size={28} />
            </div>
            <h3 className="text-2xl font-bold">{benefit.title}</h3>
            <p className="text-sm text-white/50 leading-relaxed">{benefit.desc}</p>
          </div>
        ))}
      </section>

      {/* How to Redeem */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl font-black uppercase italic">How to <span className="text-secondary">Redeem</span></h2>
          <div className="space-y-12">
            {[
              { step: '01', title: 'Earn $REEL Tokens', desc: 'Play any slot game in the InsReward lobby to accumulate tokens in your wallet.' },
              { step: '02', title: 'Choose Your Reward', desc: 'Browse the Rewards Store and select your preferred Platinum Casino bonus.' },
              { step: '03', title: 'Get Your Code', desc: 'Upon redemption, you will receive a unique voucher code in your transaction history.' },
              { step: '04', title: 'Claim at Platinum', desc: 'Enter your code at Platinum Casino or present it at the rewards desk in-person.' },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-8 group">
                <div className="text-4xl font-mono font-black text-white/10 group-hover:text-secondary transition-colors shrink-0">
                  {item.step}
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <div className="glass-card p-10 neon-border space-y-8 bg-gradient-to-br from-secondary/5 to-transparent">
            <div className="flex items-center gap-4">
              <ShieldAlert size={32} className="text-secondary" />
              <h3 className="text-2xl font-bold uppercase italic">Special <span className="text-secondary">Notice</span></h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              All redemptions at Platinum Casino are subject to their standard terms and conditions. Players must be 18+ and have a valid Platinum Rewards account to claim bonuses.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs font-bold">Redemption Processing</span>
                <span className="text-xs font-mono text-secondary">INSTANT</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs font-bold">Voucher Validity</span>
                <span className="text-xs font-mono text-secondary">30 DAYS</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs font-bold">Minimum Redemption</span>
                <span className="text-xs font-mono text-secondary">500 $REEL</span>
              </div>
            </div>
            <button className="w-full py-4 bg-secondary text-black font-bold text-sm rounded-xl hover:bg-secondary/80 transition-all flex items-center justify-center gap-2">
              LEARN MORE AT PLATINUM <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
