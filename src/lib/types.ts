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
}

export interface EsgMetric {
    title: string;
    value: string;
    change: string;
}

export interface WasteData {
    month: string;
    [key: string]: string | number;
}
