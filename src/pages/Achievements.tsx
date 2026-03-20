import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import { AchievementBadge } from '../components/AchievementBadge';
import { Award, Star, Zap, Trophy } from 'lucide-react';

export const AchievementsPage: React.FC = () => {
  const unlockedCount = ACHIEVEMENTS.filter(a => a.unlocked).length;
  const totalReward = ACHIEVEMENTS.reduce((acc, a) => acc + (a.unlocked ? a.reward : 0), 0);

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-4xl font-black uppercase italic">Your <span className="text-accent">Achievements</span></h1>
          <p className="text-white/50">Complete challenges to unlock badges and earn bonus $REEL tokens.</p>
        </div>

        <div className="flex gap-4">
          <div className="glass-card px-6 py-4 flex items-center gap-4 border-accent/20">
            <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center text-accent">
              <Award size={20} />
            </div>
            <div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest">Unlocked</div>
              <div className="text-xl font-mono font-bold">{unlockedCount} / {ACHIEVEMENTS.length}</div>
            </div>
          </div>
          <div className="glass-card px-6 py-4 flex items-center gap-4 border-secondary/20">
            <div className="w-10 h-10 bg-secondary/20 rounded-xl flex items-center justify-center text-secondary">
              <Star size={20} />
            </div>
            <div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest">Total Earned</div>
              <div className="text-xl font-mono font-bold">{totalReward} $REEL</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="glass-card p-8 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold uppercase tracking-widest">Overall Progress</span>
          <span className="text-sm font-mono font-bold text-accent">{Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}%</span>
        </div>
        <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-1 border border-white/10">
          <div 
            className="h-full bg-gradient-to-r from-primary via-accent to-secondary rounded-full shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-1000"
            style={{ width: `${(unlockedCount / ACHIEVEMENTS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ACHIEVEMENTS.map((achievement) => (
          <AchievementBadge key={achievement.id} achievement={achievement} />
        ))}
      </div>

      {/* Locked Teaser */}
      <div className="text-center py-12 space-y-6">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-white/20">
          <Zap size={32} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold">More Challenges Coming Soon</h3>
          <p className="text-sm text-white/40 max-w-md mx-auto">
            We're constantly adding new ways to earn. Keep spinning to discover hidden achievements and secret rewards!
          </p>
        </div>
      </div>
    </div>
  );
};
