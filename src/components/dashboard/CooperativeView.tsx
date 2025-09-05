'use client';

import { Recycle, Award } from 'lucide-react';
import type { UserStats, CooperativeMember } from '@/lib/types';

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
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
            <h2 className="text-xl font-bold mb-2">{userStats.cooperative}</h2>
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
          </div>
    
          {/* Weekly Leaderboard */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Weekly Leaderboard</h3>
            <div className="space-y-3">
              {leaderboard.map(member => (
                <div key={member.rank} className={`p-4 rounded-lg border flex justify-between items-center ${
                  member.name === 'You' ? 'bg-blue-50 border-blue-200' : 'bg-white'
                }`}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                      member.rank === 1 ? 'bg-yellow-500' : member.rank === 2 ? 'bg-gray-400' : member.rank === 3 ? 'bg-orange-500' : 'bg-gray-300'
                    }`}>
                      {member.rank}
                    </div>
                    <span className="font-medium text-gray-800">{member.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{member.coins.toLocaleString()} coins</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
    
          {/* Cooperative Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg border p-4 text-center">
              <Recycle size={24} className="text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-800">847kg</p>
              <p className="text-sm text-gray-600">This Week</p>
            </div>
            <div className="bg-white rounded-lg border p-4 text-center">
              <Award size={24} className="text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-800">R12,450</p>
              <p className="text-sm text-gray-600">Shared Earnings</p>
            </div>
          </div>
        </div>
      );
}

export default CooperativeView;
