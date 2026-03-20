import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Gamepad2, Trophy, Store, Wallet, Info, Users, LayoutGrid, Award } from 'lucide-react';

export const Header: React.FC<{ tokens: number }> = ({ tokens }) => {
  const location = useLocation();

  const navItems = [
    { name: 'Lobby', path: '/lobby', icon: LayoutGrid },
    { name: 'Store', path: '/store', icon: Store },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Achievements', path: '/achievements', icon: Award },
    { name: 'Referral', path: '/referral', icon: Users },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-deep-space/80 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-xl font-orbitron font-black tracking-tighter neon-text-purple">
            Ins<span className="text-white">Reward</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                location.pathname === item.path
                  ? 'bg-primary/20 text-primary'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={16} />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/wallet"
            className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-all group"
          >
            <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <Wallet size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-white/40 uppercase leading-none">Balance</span>
              <span className="font-mono font-bold text-secondary">{tokens.toLocaleString()} $REEL</span>
            </div>
          </Link>

          <button className="lg:hidden p-2 text-white/60">
            <LayoutGrid size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};
