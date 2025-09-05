'use client';

import { Recycle, Award } from 'lucide-react';
import type { UserStats, CooperativeMember } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CooperativeViewProps {
    userStats: UserStats;
}

const CooperativeView = ({ userStats }: CooperativeViewProps) => {
    
    const leaderboard: CooperativeMember[] = [
        { name: 'Thabo M.', coins: 3421, rank: 1 },
        { name: 'Sarah K.', coins: 3156, rank: 2 },
        { name: 'You', coins: userStats.totalCoins, rank: 3 },
        { name: 'Michael D.', coins: 2634, rank: 4 },
        { name: 'Grace N.', coins: 2401, rank: 5 }
      ];

    return (
        <div className="space-y-6 p-4">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-lg">
            <CardHeader>
                <CardTitle>{userStats.cooperative}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                    <p className="text-2xl font-bold">23</p>
                    <p className="text-sm opacity-90">Active Members</p>
                </div>
                <div>
                    <p className="text-2xl font-bold">#{userStats.rank}</p>
                    <p className="text-sm opacity-90">Your Rank</p>
                </div>
                </div>
            </CardContent>
          </Card>
    
          {/* Weekly Leaderboard */}
          <Card>
            <CardHeader>
                <CardTitle>Weekly Leaderboard</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                {leaderboard.map(member => (
                    <div key={member.rank} className={`p-4 rounded-lg border flex justify-between items-center ${
                    member.name === 'You' ? 'bg-primary/10 border-primary/20' : 'bg-card'
                    }`}>
                    <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        member.rank === 1 ? 'bg-yellow-400' : member.rank === 2 ? 'bg-slate-400' : member.rank === 3 ? 'bg-orange-400' : 'bg-muted-foreground'
                        }`}>
                        {member.rank}
                        </div>
                        <span className="font-medium text-card-foreground">{member.name}</span>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-primary">{member.coins.toLocaleString()} coins</p>
                    </div>
                    </div>
                ))}
                </div>
            </CardContent>
          </Card>
    
          {/* Cooperative Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center">
              <CardContent className="p-4">
                <Recycle size={24} className="text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">847kg</p>
                <p className="text-sm text-muted-foreground">This Week</p>
              </CardContent>
            </Card>
            <Card className="text-center">
                <CardContent className="p-4">
                    <Award size={24} className="text-purple-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">R12,450</p>
                    <p className="text-sm text-muted-foreground">Shared Earnings</p>
                </CardContent>
            </Card>
          </div>
        </div>
      );
}

export default CooperativeView;
