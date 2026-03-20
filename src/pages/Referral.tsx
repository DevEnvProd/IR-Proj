import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Copy, Check, Share2, Gift, TrendingUp, ShieldCheck } from 'lucide-react';

export const ReferralPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://insreward.io/ref/User12345";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-black uppercase italic">Refer a <span className="text-primary">Friend</span></h1>
        <p className="text-white/50">Invite your friends to join InsReward and earn massive token bonuses for every referral.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="glass-card p-10 neon-border space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Share2 size={120} />
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Your Referral Link</h2>
                <p className="text-sm text-white/40">Share this link with your friends to start earning.</p>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm text-white/60 truncate">
                  {referralLink}
                </div>
                <button
                  onClick={copyToClipboard}
                  className={`px-6 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                    copied ? 'bg-green-500 text-white' : 'bg-primary text-white hover:bg-primary/80'
                  }`}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'COPIED' : 'COPY'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                  <div className="text-2xl font-mono font-bold text-secondary">12</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Total Referrals</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                  <div className="text-2xl font-mono font-bold text-accent">6,000</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">Tokens Earned</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Gift size={20} className="text-primary" />
              Referral Rewards
            </h3>
            <div className="space-y-4">
              {[
                { title: 'New Player Bonus', reward: '500 $REEL', desc: 'Earned when your friend takes their first spin.' },
                { title: 'Activity Kickback', reward: '5% Bonus', desc: 'Earn 5% of all tokens your friends win for 30 days.' },
                { title: 'Milestone Reward', reward: '5,000 $REEL', desc: 'Earned when your friend redeems their first reward.' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 glass-card border-white/5">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-sm">{item.title}</h4>
                      <span className="text-xs font-mono font-bold text-secondary">{item.reward}</span>
                    </div>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="relative aspect-square rounded-3xl overflow-hidden glass-card neon-border p-12 flex flex-col items-center justify-center text-center space-y-8">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 pointer-events-none" />
            
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                className="w-48 h-48 border-2 border-dashed border-primary/30 rounded-full flex items-center justify-center"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Users size={64} className="text-primary drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]" />
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <h2 className="text-3xl font-black italic uppercase">Build Your <br /><span className="text-primary">Squad</span></h2>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                Gaming is better with friends. Invite your crew and dominate the leaderboards together while stacking up $REEL tokens.
              </p>
            </div>

            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4 relative z-10">
              <ShieldCheck size={24} className="text-secondary" />
              <div className="text-left">
                <div className="text-xs font-bold">Verified Partner Program</div>
                <div className="text-[10px] text-white/40">Referrals are tracked in real-time.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
