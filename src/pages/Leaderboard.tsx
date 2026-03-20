import React from 'react';
import { motion } from 'motion/react';
import { LEADERBOARD } from '../constants';
import { Trophy, Medal, Crown, TrendingUp, Users, Clock } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-black uppercase italic">The <span className="text-secondary">Leaderboard</span></h1>
        <p className="text-white/50">Compete with players worldwide and climb the ranks to win massive monthly prize pools.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto pt-12">
        {/* Rank 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="order-2 md:order-1 glass-card p-8 text-center space-y-4 border-slate-400/30 bg-slate-400/5"
        >
          <div className="relative inline-block">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-slate-400 shadow-lg mx-auto">
              <img src={LEADERBOARD[1].avatar} alt={LEADERBOARD[1].username} className="w-full h-full" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-400 text-black text-[10px] font-bold px-3 py-1 rounded-full">
              #2
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-lg">{LEADERBOARD[1].username}</h3>
            <div className="text-slate-400 font-mono font-bold">{LEADERBOARD[1].tokens.toLocaleString()} $REEL</div>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] text-white/40 uppercase tracking-widest">
            <Medal size={12} /> Silver Tier
          </div>
        </motion.div>

        {/* Rank 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="order-1 md:order-2 glass-card p-12 text-center space-y-6 border-secondary/50 bg-secondary/10 scale-110 relative z-10"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-secondary animate-bounce">
            <Crown size={48} fill="currentColor" />
          </div>
          <div className="relative inline-block">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-secondary shadow-[0_0_30px_rgba(251,191,36,0.4)] mx-auto">
              <img src={LEADERBOARD[0].avatar} alt={LEADERBOARD[0].username} className="w-full h-full" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary text-black text-xs font-bold px-4 py-1 rounded-full">
              #1
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="font-black text-2xl italic uppercase">{LEADERBOARD[0].username}</h3>
            <div className="text-secondary font-mono text-xl font-bold">{LEADERBOARD[0].tokens.toLocaleString()} $REEL</div>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-secondary font-bold uppercase tracking-widest">
            <Trophy size={14} /> Platinum King
          </div>
        </motion.div>

        {/* Rank 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="order-3 glass-card p-8 text-center space-y-4 border-orange-500/30 bg-orange-500/5"
        >
          <div className="relative inline-block">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-orange-500 shadow-lg mx-auto">
              <img src={LEADERBOARD[2].avatar} alt={LEADERBOARD[2].username} className="w-full h-full" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-500 text-black text-[10px] font-bold px-3 py-1 rounded-full">
              #3
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-lg">{LEADERBOARD[2].username}</h3>
            <div className="text-orange-500 font-mono font-bold">{LEADERBOARD[2].tokens.toLocaleString()} $REEL</div>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] text-white/40 uppercase tracking-widest">
            <Medal size={12} /> Bronze Tier
          </div>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest">Current Prize Pool</div>
            <div className="text-xl font-mono font-bold">50,000 $REEL</div>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center text-secondary">
            <Clock size={24} />
          </div>
          <div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest">Time Remaining</div>
            <div className="text-xl font-mono font-bold">12d 04h 22m</div>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
            <Users size={24} />
          </div>
          <div>
            <div className="text-[10px] text-white/40 uppercase tracking-widest">Total Participants</div>
            <div className="text-xl font-mono font-bold">15,482</div>
          </div>
        </div>
      </div>

      {/* Full List */}
      <div className="max-w-4xl mx-auto glass-card overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
          <h3 className="font-bold uppercase tracking-widest text-sm">Full Rankings</h3>
          <div className="text-[10px] text-white/40 uppercase">Updated every 5 minutes</div>
        </div>
        <div className="divide-y divide-white/5">
          {LEADERBOARD.slice(3).map((entry) => (
            <div key={entry.rank} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-6">
                <span className="w-8 text-center font-mono font-bold text-white/30">#{entry.rank}</span>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
                    <img src={entry.avatar} alt={entry.username} className="w-full h-full" />
                  </div>
                  <span className="font-bold">{entry.username}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono font-bold text-white/80">{entry.tokens.toLocaleString()}</div>
                <div className="text-[10px] text-white/30 uppercase">$REEL</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
