export interface LeaderboardEntry {
  rank: number;
  user: string;
  avatar: string;
  weight: number;
  ubuCoin: number;
  change: 'up' | 'down' | 'same';
}

export interface Proposal {
  id: number;
  title: string;
  description: string;
  status: 'Active' | 'Passed' | 'Failed';
  votesFor: number;
  votesAgainst: number;
  endDate: string;
  userVote?: 'for' | 'against';
}

export interface EsgMetric {
    title: string;
    value: string;
    change: string;
    icon: React.ElementType;
}

export interface WasteData {
    month: string;
    [key: string]: string | number;
}


// New types from user's code
export interface UserStats {
  totalCoins: number;
  todayCollection: number;
  weeklyTarget: number;
  rank: number;
  cooperative: string;
}

export interface Collection {
  id: number;
  type: string;
  weight: string;
  coins: number;
  status: 'verified' | 'pending';
  time: string;
}

export interface NewCollection {
  type: string;
  weight: string;
  coins: number;
}


export interface WasteCategory {
  name: string;
  coinsPerKg: number;
  color: string;
}

export interface CooperativeMember {
  name: string;
  coins: number;
  rank: number;
}

export interface DropOffHub {
  id: number;
  name: string;
  address: string;
  distance: string;
  operatingHours: string;
}

export interface UserProfile {
    name: string;
    email: string;
    avatar: string;
    memberSince: string;
}
