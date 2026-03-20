import React from 'react';
import { motion } from 'motion/react';
import { Reward } from '../types';
import { Coins, ExternalLink } from 'lucide-react';

interface RewardCardProps {
  reward: Reward;
  userTokens: number;
  onRedeem: (reward: Reward) => void;
}

export const RewardCard: React.FC<RewardCardProps> = ({ reward, userTokens, onRedeem }) => {
  const canAfford = userTokens >= reward.cost;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card overflow-hidden border-white/10 hover:border-primary/50 transition-colors group"
    >
      <div className="aspect-video relative overflow-hidden">
        <img
          src={reward.image}
          alt={reward.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-space to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded backdrop-blur-md">
            {reward.partner}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{reward.title}</h3>
        <p className="text-sm text-white/50 mb-6 line-clamp-2">{reward.description}</p>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center text-secondary">
              <Coins size={16} />
            </div>
            <span className="font-mono font-bold text-lg text-secondary">{reward.cost.toLocaleString()}</span>
          </div>

          <button
            onClick={() => onRedeem(reward)}
            disabled={!canAfford}
            className={`flex-1 py-3 rounded-xl font-orbitron text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              canAfford
                ? 'bg-primary hover:bg-primary/80 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                : 'bg-white/5 text-white/20 cursor-not-allowed'
            }`}
          >
            {canAfford ? 'REDEEM' : 'INSUFFICIENT $REEL'}
            {canAfford && <ExternalLink size={14} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
