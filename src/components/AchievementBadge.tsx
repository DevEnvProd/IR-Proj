import React from 'react';
import { motion } from 'motion/react';
import { Achievement } from '../types';
import * as Icons from 'lucide-react';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement }) => {
  // @ts-ignore
  const Icon = Icons[achievement.icon] || Icons.Award;

  return (
    <div className={`relative p-6 glass-card border transition-all ${
      achievement.unlocked 
        ? 'border-secondary/30 bg-secondary/5' 
        : 'border-white/5 opacity-50 grayscale'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
          achievement.unlocked 
            ? 'bg-gradient-to-br from-secondary to-orange-500 text-white shadow-[0_0_20px_rgba(251,191,36,0.4)]' 
            : 'bg-white/5 text-white/20'
        }`}>
          <Icon size={32} />
        </div>

        <div className="space-y-1">
          <h4 className={`font-bold ${achievement.unlocked ? 'text-white' : 'text-white/40'}`}>
            {achievement.title}
          </h4>
          <p className="text-xs text-white/40 leading-relaxed">
            {achievement.description}
          </p>
          <div className="pt-2 flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-secondary">
              +{achievement.reward} $REEL
            </span>
            {achievement.unlocked && (
              <span className="text-[10px] font-bold text-green-400 uppercase tracking-tighter">
                Unlocked
              </span>
            )}
          </div>
        </div>
      </div>

      {achievement.unlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-black"
        >
          <Icons.Check size={14} strokeWidth={4} />
        </motion.div>
      )}
    </div>
  );
};
