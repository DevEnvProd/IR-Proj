import { Game, Reward, Achievement, LeaderboardEntry } from './types';

export const GAMES: Game[] = [
  {
    id: 'platinum-riches',
    name: 'Platinum Riches',
    thumbnail: 'https://picsum.photos/seed/slots1/400/300',
    volatility: 'High',
    maxWin: '50,000x',
    category: 'Jackpot'
  },
  {
    id: 'neon-nights',
    name: 'Neon Nights',
    thumbnail: 'https://picsum.photos/seed/slots2/400/300',
    volatility: 'Medium',
    maxWin: '10,000x',
    category: 'Popular'
  },
  {
    id: 'arcade-adventure',
    name: 'Arcade Adventure',
    thumbnail: 'https://picsum.photos/seed/slots3/400/300',
    volatility: 'Low',
    maxWin: '2,500x',
    category: 'New'
  },
  {
    id: 'crypto-crush',
    name: 'Crypto Crush',
    thumbnail: 'https://picsum.photos/seed/slots4/400/300',
    volatility: 'High',
    maxWin: '25,000x',
    category: 'High Volatility'
  },
  {
    id: 'golden-reels',
    name: 'Golden Reels',
    thumbnail: 'https://picsum.photos/seed/slots5/400/300',
    volatility: 'Medium',
    maxWin: '5,000x',
    category: 'Popular'
  },
  {
    id: 'cyber-spin',
    name: 'Cyber Spin',
    thumbnail: 'https://picsum.photos/seed/slots6/400/300',
    volatility: 'High',
    maxWin: '15,000x',
    category: 'New'
  }
];

export const REWARDS: Reward[] = [
  {
    id: 'pc-100-spins',
    partner: 'Platinum Casino',
    title: '100 Free Spins',
    description: 'Get 100 free spins on any slot game at Platinum Casino.',
    cost: 500,
    image: 'https://picsum.photos/seed/reward1/400/300'
  },
  {
    id: 'pc-deposit-bonus',
    partner: 'Platinum Casino',
    title: '100% Deposit Bonus',
    description: 'Double your deposit up to $500 at Platinum Casino.',
    cost: 1000,
    image: 'https://picsum.photos/seed/reward2/400/300'
  },
  {
    id: 'pc-vip-access',
    partner: 'Platinum Casino',
    title: 'VIP Lounge Access',
    description: 'One-time access to the exclusive VIP Lounge at Platinum Casino.',
    cost: 5000,
    image: 'https://picsum.photos/seed/reward3/400/300'
  },
  {
    id: 'pc-weekend-stay',
    partner: 'Platinum Casino',
    title: 'Weekend Stay Package',
    description: 'A luxurious weekend stay for two at Platinum Casino Resort.',
    cost: 10000,
    image: 'https://picsum.photos/seed/reward4/400/300'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-spin',
    title: 'First Spin',
    description: 'Take your very first spin on any slot machine.',
    reward: 50,
    icon: 'Zap',
    unlocked: true
  },
  {
    id: 'daily-streak',
    title: 'Daily Streak',
    description: 'Play for 7 consecutive days.',
    reward: 500,
    icon: 'Calendar',
    unlocked: false
  },
  {
    id: 'jackpot-hunter',
    title: 'Jackpot Hunter',
    description: 'Hit your first big win over 1,000 tokens.',
    reward: 1000,
    icon: 'Target',
    unlocked: false
  },
  {
    id: 'millionaire-club',
    title: 'Millionaire Club',
    description: 'Accumulate a total of 1,000,000 $REEL tokens.',
    reward: 5000,
    icon: 'Crown',
    unlocked: false
  },
  {
    id: 'platinum-vip',
    title: 'Platinum VIP',
    description: 'Earn 10,000 $REEL tokens in a single day.',
    reward: 2500,
    icon: 'Star',
    unlocked: false
  }
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, username: 'SpinKing99', tokens: 1250000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SpinKing99' },
  { rank: 2, username: 'LuckyLydia', tokens: 980500, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LuckyLydia' },
  { rank: 3, username: 'JackpotJoe', tokens: 850200, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JackpotJoe' },
  { rank: 4, username: 'NeonNinja', tokens: 720000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NeonNinja' },
  { rank: 5, username: 'CryptoQueen', tokens: 650000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoQueen' },
  { rank: 6, username: 'ArcadeAce', tokens: 540000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ArcadeAce' },
  { rank: 7, username: 'ReelMaster', tokens: 490000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ReelMaster' },
  { rank: 8, username: 'TokenTitan', tokens: 420000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TokenTitan' },
  { rank: 9, username: 'SlotStar', tokens: 380000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SlotStar' },
  { rank: 10, username: 'WinnerCircle', tokens: 350000, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=WinnerCircle' },
];
