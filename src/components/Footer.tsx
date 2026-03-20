import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Twitter, Github, MessageCircle, ShieldAlert } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black/40 border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-lg font-orbitron font-black tracking-tighter neon-text-purple">
                Ins<span className="text-white">Reward</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              The world's premier play-to-earn gaming platform. Spin free slots, earn $REEL tokens, and redeem them for exclusive rewards at Platinum Casino.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-all">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/60 hover:text-primary hover:bg-primary/10 transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold mb-6 uppercase tracking-widest">Platform</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link to="/lobby" className="hover:text-primary transition-colors">Game Lobby</Link></li>
              <li><Link to="/store" className="hover:text-primary transition-colors">Rewards Store</Link></li>
              <li><Link to="/leaderboard" className="hover:text-primary transition-colors">Leaderboard</Link></li>
              <li><Link to="/achievements" className="hover:text-primary transition-colors">Achievements</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm font-bold mb-6 uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link to="/about" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link to="/partner" className="hover:text-primary transition-colors">Partner Program</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-orbitron text-sm font-bold mb-6 uppercase tracking-widest">Responsible Gaming</h4>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-secondary">
                <ShieldAlert size={16} />
                <span className="text-xs font-bold">18+ ONLY</span>
              </div>
              <p className="text-[10px] text-white/40 leading-tight">
                InsReward is a free-to-play platform. No real money gambling occurs on this site. Tokens have no real-world monetary value outside of partner redemptions.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© 2026 InsReward. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Powered by Platinum Casino</span>
            <div className="w-px h-4 bg-white/10" />
            <span>Play Responsibly</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
