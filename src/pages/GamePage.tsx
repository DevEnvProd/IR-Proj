import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { GAMES, LEADERBOARD } from '../constants';
import { SlotMachine } from '../components/SlotMachine';
import { ArrowLeft, Info, Trophy, Users, ShieldCheck, Zap } from 'lucide-react';

export const GamePage: React.FC<{ onSpin: (amount: number) => void }> = ({ onSpin }) => {
  const { id } = useParams<{ id: string }>();
  const game = GAMES.find(g => g.id === id) || GAMES[0];
  const [isRealMode, setIsRealMode] = useState(true);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Breadcrumbs / Back */}
      <div className="flex items-center justify-between">
        <Link to="/lobby" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10">
            <ArrowLeft size={16} />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest">Back to Lobby</span>
        </Link>

        <div className="flex items-center gap-4 bg-white/5 p-1 rounded-full border border-white/10">
          <button
            onClick={() => setIsRealMode(true)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all ${
              isRealMode ? 'bg-primary text-white shadow-lg' : 'text-white/40 hover:text-white'
            }`}
          >
            Play with $REEL
          </button>
          <button
            onClick={() => setIsRealMode(false)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all ${
              !isRealMode ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            Demo Mode
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Game Area */}
        <div className="lg:col-span-3 space-y-8">
          <SlotMachine
            gameName={game.name}
            onSpin={(amount) => {
              if (isRealMode) onSpin(amount);
            }}
          />

          {/* Game Info Tabs */}
          <div className="glass-card p-8 space-y-6">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <button className="text-primary font-bold text-sm border-b-2 border-primary pb-4 -mb-[18px]">Game Info</button>
              <button className="text-white/40 font-bold text-sm pb-4 -mb-[18px] hover:text-white transition-colors">Paytable</button>
              <button className="text-white/40 font-bold text-sm pb-4 -mb-[18px] hover:text-white transition-colors">History</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Info size={20} className="text-primary" />
                  About {game.name}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  Experience the thrill of {game.name}, a high-octane slot adventure featuring {game.volatility} volatility and a massive {game.maxWin} maximum win potential. Spin the reels to unlock special bonus rounds and progressive jackpots.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-[10px] text-white/40 uppercase mb-1">RTP</div>
                    <div className="text-sm font-mono font-bold text-secondary">96.5%</div>
                  </div>
                  <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-[10px] text-white/40 uppercase mb-1">Lines</div>
                    <div className="text-sm font-mono font-bold text-secondary">243 Ways</div>
                  </div>
                  <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-[10px] text-white/40 uppercase mb-1">Min Bet</div>
                    <div className="text-sm font-mono font-bold text-secondary">10 $REEL</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <ShieldCheck size={20} className="text-primary" />
                  Partner Branding
                </h3>
                <div className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-white/10 flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    <Zap size={32} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-lg font-orbitron font-black tracking-tighter">PLATINUM</div>
                    <div className="text-[10px] text-white/40 tracking-[0.3em] mb-2">CASINO & RESORT</div>
                    <p className="text-[10px] text-white/30 leading-tight">
                      Official rewards partner of InsReward. Play now to earn exclusive Platinum Casino bonuses.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Leaderboard for this game */}
          <div className="glass-card p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <Trophy size={18} className="text-secondary" />
                Top Winners
              </h3>
              <Users size={16} className="text-white/20" />
            </div>

            <div className="space-y-4">
              {LEADERBOARD.slice(0, 5).map((entry, idx) => (
                <div key={idx} className="flex items-center justify-between gap-4 p-3 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10">
                      <img src={entry.avatar} alt={entry.username} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-xs font-bold truncate max-w-[80px]">{entry.username}</div>
                  </div>
                  <div className="text-xs font-mono font-bold text-secondary">
                    {Math.floor(entry.tokens / 100).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full py-3 text-[10px] font-bold text-white/40 uppercase tracking-widest hover:text-white transition-colors">
              View Full Leaderboard
            </button>
          </div>

          {/* Promo Card */}
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4] group cursor-pointer">
            <img
              src="https://picsum.photos/seed/promo/600/800"
              alt="Promo"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <div className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Limited Time</div>
              <h4 className="text-xl font-black italic uppercase">Double <br />Tokens</h4>
              <p className="text-xs text-white/80">Earn 2x $REEL tokens on all spins this weekend!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
