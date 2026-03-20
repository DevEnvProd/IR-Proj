import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Lobby } from './pages/Lobby';
import { GamePage } from './pages/GamePage';
import { StorePage } from './pages/Store';
import { WalletPage } from './pages/Wallet';
import { LeaderboardPage } from './pages/Leaderboard';
import { AchievementsPage } from './pages/Achievements';
import { ReferralPage } from './pages/Referral';
import { AboutPage } from './pages/About';
import { PartnerPage } from './pages/Partner';
import { Reward } from './types';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const [tokens, setTokens] = useState(1000);
  const [notifications, setNotifications] = useState<{ id: number; message: string; type: 'win' | 'info' }[]>([]);

  const addNotification = (message: string, type: 'win' | 'info' = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const handleSpin = (amount: number) => {
    setTokens(prev => Math.max(0, prev + amount));
    if (amount > 0) {
      addNotification(`You won ${amount.toLocaleString()} $REEL!`, 'win');
    }
  };

  const handleRedeem = (reward: Reward) => {
    if (tokens >= reward.cost) {
      setTokens(prev => prev - reward.cost);
      addNotification(`Successfully redeemed: ${reward.title}!`, 'info');
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-deep-space text-white selection:bg-primary selection:text-white">
        <Header tokens={tokens} />
        
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/lobby" element={<Lobby />} />
              <Route path="/game/:id" element={<GamePage onSpin={handleSpin} />} />
              <Route path="/store" element={<StorePage tokens={tokens} onRedeem={handleRedeem} />} />
              <Route path="/wallet" element={<WalletPage tokens={tokens} />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/referral" element={<ReferralPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/partner" element={<PartnerPage />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />

        {/* Global Notifications */}
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 pointer-events-none">
          <AnimatePresence>
            {notifications.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 50, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                className={`px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-xl pointer-events-auto min-w-[280px] ${
                  n.type === 'win'
                    ? 'bg-secondary/20 border-secondary/50 text-secondary'
                    : 'bg-primary/20 border-primary/50 text-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    n.type === 'win' ? 'bg-secondary/20' : 'bg-primary/20'
                  }`}>
                    {n.type === 'win' ? '🏆' : '✨'}
                  </div>
                  <div className="font-bold text-sm">{n.message}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Router>
  );
}
