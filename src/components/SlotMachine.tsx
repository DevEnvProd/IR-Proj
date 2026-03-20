import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coins, Zap, Trophy, Play } from 'lucide-react';

interface SlotMachineProps {
  gameName: string;
  reels?: number;
  rows?: number;
  betOptions?: number[];
  jackpot?: number;
  onSpin?: (winAmount: number) => void;
}

const SYMBOLS = ['💎', '🍒', '🍋', '🔔', '⭐', '7️⃣', '🍀', '💰'];

export const SlotMachine: React.FC<SlotMachineProps> = ({
  gameName,
  reels = 5,
  rows = 3,
  betOptions = [10, 50, 100, 500],
  jackpot = 1250000,
  onSpin
}) => {
  const [currentReels, setCurrentReels] = useState<string[][]>(
    Array(reels).fill(0).map(() => Array(rows).fill('?'))
  );
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedBet, setSelectedBet] = useState(betOptions[0]);
  const [lastWin, setLastWin] = useState(0);
  const [showWinMessage, setShowWinMessage] = useState(false);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setLastWin(0);
    setShowWinMessage(false);

    // Simulate spinning delay
    setTimeout(() => {
      const newReels = Array(reels).fill(0).map(() => 
        Array(rows).fill(0).map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)])
      );
      
      setCurrentReels(newReels);
      setIsSpinning(false);

      // Simple win logic: if first symbol of first 3 reels match
      const win = Math.random() > 0.7;
      if (win) {
        const winAmount = selectedBet * (Math.floor(Math.random() * 10) + 2);
        setLastWin(winAmount);
        setShowWinMessage(true);
        if (onSpin) onSpin(winAmount);
      } else {
        if (onSpin) onSpin(-selectedBet);
      }
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 glass-card neon-border relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold neon-text-purple">{gameName}</h2>
          <div className="flex items-center gap-2 text-secondary font-mono text-sm">
            <Trophy size={14} />
            <span>JACKPOT: {jackpot.toLocaleString()} $REEL</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/50 uppercase tracking-widest mb-1">Last Win</div>
          <div className="text-xl font-mono font-bold text-accent">
            {lastWin > 0 ? `+${lastWin.toLocaleString()}` : '0'}
          </div>
        </div>
      </div>

      {/* Reels Container */}
      <div className="grid grid-cols-5 gap-4 mb-8 bg-black/40 p-4 rounded-xl border border-white/5 shadow-inner">
        {currentReels.map((reel, reelIdx) => (
          <div key={reelIdx} className="flex flex-col gap-2">
            {reel.map((symbol, rowIdx) => (
              <motion.div
                key={`${reelIdx}-${rowIdx}`}
                initial={false}
                animate={isSpinning ? {
                  y: [0, 20, -20, 0],
                  opacity: [1, 0.5, 0.5, 1],
                  scale: [1, 0.9, 1.1, 1]
                } : {}}
                transition={{
                  repeat: isSpinning ? Infinity : 0,
                  duration: 0.1,
                  delay: reelIdx * 0.05
                }}
                className="h-24 flex items-center justify-center text-4xl bg-white/5 rounded-lg border border-white/10 shadow-lg"
              >
                {symbol}
              </motion.div>
            ))}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex gap-2">
          {betOptions.map((bet) => (
            <button
              key={bet}
              onClick={() => setSelectedBet(bet)}
              disabled={isSpinning}
              className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                selectedBet === bet
                  ? 'bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {bet}
            </button>
          ))}
        </div>

        <button
          onClick={spin}
          disabled={isSpinning}
          className={`group relative px-12 py-4 rounded-full font-orbitron font-bold text-xl transition-all ${
            isSpinning
              ? 'bg-white/10 text-white/40 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary to-accent text-white hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(139,92,246,0.4)]'
          }`}
        >
          <span className="flex items-center gap-2">
            {isSpinning ? 'SPINNING...' : 'SPIN'}
            {!isSpinning && <Play size={20} fill="currentColor" />}
          </span>
          
          {/* Button Glow Effect */}
          {!isSpinning && (
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
          )}
        </button>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-white/40 uppercase tracking-tighter">Auto Spin</span>
            <div className="w-10 h-5 bg-white/10 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-3 h-3 bg-white/40 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Win Overlay */}
      <AnimatePresence>
        {showWinMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.5, y: -50 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="text-6xl font-press-start text-secondary drop-shadow-[0_0_20px_rgba(251,191,36,0.8)] mb-4"
              >
                BIG WIN!
              </motion.div>
              <div className="text-4xl font-mono font-bold text-white">
                +{lastWin.toLocaleString()} $REEL
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
