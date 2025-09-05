'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { LeaderboardEntry } from '@/lib/types';
import { Trophy } from 'lucide-react';

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, user: 'Jabu Molefe', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a', weight: 450.2, ubuCoin: 2251, change: 'up' },
  { rank: 2, user: 'Sarah van der Merwe', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704b', weight: 421.8, ubuCoin: 2109, change: 'down' },
  { rank: 3, user: 'Themba Williams', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704c', weight: 398.5, ubuCoin: 1992, change: 'same' },
  { rank: 4, user: 'Fatima Omar', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', weight: 350.1, ubuCoin: 1750, change: 'up' },
  { rank: 5, user: 'Pieter Botha', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', weight: 325.6, ubuCoin: 1628, change: 'down' },
];

const getRankIndicator = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Trophy className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Trophy className="h-5 w-5 text-amber-700" />;
    return <span className="font-bold">{rank}</span>;
}

export default function Leaderboard() {
  return (
    <div className="space-y-6">
      <h2 className="font-headline text-3xl font-semibold">Weekly Leaderboard</h2>
      <div className="overflow-hidden rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="text-right">Weight (kg)</TableHead>
              <TableHead className="text-right">UbuCoin Earned</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaderboardData.map((entry) => (
              <TableRow key={entry.rank}>
                <TableCell className="font-medium">
                    <div className="flex items-center justify-center">
                        {getRankIndicator(entry.rank)}
                    </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={entry.avatar} alt={entry.user} />
                      <AvatarFallback>{entry.user.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{entry.user}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">{entry.weight.toFixed(1)}</TableCell>
                <TableCell className="text-right">
                    <Badge variant="secondary" className="text-base font-semibold">
                      {entry.ubuCoin.toLocaleString()} UBU
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
