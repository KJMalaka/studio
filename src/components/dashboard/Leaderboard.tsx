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
import Image from 'next/image';

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, user: 'Jabu Molefe', avatar: 'https://picsum.photos/seed/jabu/150/150', weight: 450.2, ubuCoin: 2251, change: 'up' },
  { rank: 2, user: 'Sarah Khumalo', avatar: 'https://picsum.photos/seed/sarah/150/150', weight: 421.8, ubuCoin: 2109, change: 'down' },
  { rank: 3, user: 'Themba Williams', avatar: 'https://picsum.photos/seed/themba/150/150', weight: 398.5, ubuCoin: 1992, change: 'same' },
  { rank: 4, user: 'Fatima Omar', avatar: 'https://picsum.photos/seed/fatima/150/150', weight: 350.1, ubuCoin: 1750, change: 'up' },
  { rank: 5, user: 'Lethabo Botha', avatar: 'https://picsum.photos/seed/lethabo/150/150', weight: 325.6, ubuCoin: 1628, change: 'down' },
];

const getRankIndicator = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-400" />;
    if (rank === 2) return <Trophy className="h-5 w-5 text-slate-400" />;
    if (rank === 3) return <Trophy className="h-5 w-5 text-amber-600" />;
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
                       <Image 
                        src={entry.avatar} 
                        alt={entry.user}
                        width={40}
                        height={40}
                        data-ai-hint="south african person"
                        className="rounded-full"
                      />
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
