export interface Game {
  id: string;
  name: string;
  thumbnail: string;
  volatility: 'Low' | 'Medium' | 'High';
  maxWin: string;
  category: 'Popular' | 'New' | 'Jackpot' | 'High Volatility';
}

export interface Reward {
  id: string;
  partner: string;
  title: string;
  description: string;
  cost: number;
  image: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  reward: number;
  icon: string;
  unlocked: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  tokens: number;
  avatar: string;
}

export interface Transaction {
  id: string;
  type: 'Spin' | 'Win' | 'Reward' | 'Referral' | 'Bonus';
  amount: number;
  date: string;
  description: string;
}
