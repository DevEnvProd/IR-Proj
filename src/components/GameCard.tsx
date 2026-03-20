import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Game } from '../types';
import { Play, Zap, TrendingUp } from 'lucide-react';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative glass-card overflow-hidden neon-border"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-transparent to-transparent opacity-80" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="px-2 py-1 bg-primary/80 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-tighter">
            {game.category}
          </span>
          {game.volatility === 'High' && (
            <span className="px-2 py-1 bg-accent/80 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-tighter flex items-center gap-1">
              <Zap size={10} /> High Vol
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{game.name}</h3>
            <p className="text-xs text-white/40">Max Win: <span className="text-secondary font-mono">{game.maxWin}</span></p>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all">
            <TrendingUp size={18} />
          </div>
        </div>

        <Link
          to={`/game/${game.id}`}
          className="w-full py-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 font-orbitron text-xs font-bold hover:bg-primary hover:border-primary transition-all"
        >
          <Play size={14} fill="currentColor" />
          PLAY NOW
        </Link>
      </div>
    </motion.div>
  );
};
