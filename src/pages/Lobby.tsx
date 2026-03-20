import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GAMES } from '../constants';
import { GameCard } from '../components/GameCard';
import { Search, Filter, Sparkles, Flame, Trophy, Clock } from 'lucide-react';

export const Lobby: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { name: 'All', icon: Sparkles },
    { name: 'Popular', icon: Flame },
    { name: 'New', icon: Clock },
    { name: 'Jackpot', icon: Trophy },
    { name: 'High Volatility', icon: Filter },
  ];

  const filteredGames = GAMES.filter(game => {
    const matchesFilter = activeFilter === 'All' || game.category === activeFilter;
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-4xl font-black uppercase italic">Game <span className="text-primary">Lobby</span></h1>
          <p className="text-white/50">Choose your machine and start earning $REEL tokens.</p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 focus:outline-none focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter.name}
            onClick={() => setActiveFilter(filter.name)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
              activeFilter === filter.name
                ? 'bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            <filter.icon size={16} />
            {filter.name}
          </button>
        ))}
      </div>

      {/* Featured Section */}
      <section className="relative rounded-3xl overflow-hidden glass-card neon-border p-8 md:p-12">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/20 text-secondary rounded text-[10px] font-bold uppercase tracking-widest">
              Featured Game
            </div>
            <h2 className="text-4xl font-black italic uppercase">Platinum <span className="text-primary">Riches</span></h2>
            <p className="text-white/60 leading-relaxed max-w-lg">
              Our flagship partner-themed slot machine. Experience the luxury of Platinum Casino with massive multipliers and a progressive jackpot that never stops growing.
            </p>
            <div className="flex items-center gap-8">
              <div>
                <div className="text-xs text-white/40 uppercase mb-1">Max Win</div>
                <div className="text-xl font-mono font-bold text-secondary">50,000x</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <div className="text-xs text-white/40 uppercase mb-1">Volatility</div>
                <div className="text-xl font-mono font-bold text-accent">HIGH</div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src="https://picsum.photos/seed/featured/800/600"
              alt="Platinum Riches"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {filteredGames.length === 0 && (
        <div className="text-center py-24 glass-card">
          <p className="text-white/40 italic">No games found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};
