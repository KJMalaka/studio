'use client';
import { TrendingUp } from 'lucide-react';
import type { Collection, UserStats } from '@/lib/types';

interface HistoryViewProps {
    collections: Collection[];
    userStats: UserStats;
}

const HistoryView = ({ collections, userStats }: HistoryViewProps) => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Collection History</h2>
      
      <div className="bg-white rounded-lg border p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">Today's Summary</h3>
          <span className="text-green-600 font-bold">+{userStats.todayCollection} coins</span>
        </div>
        <div className="space-y-3">
          {collections.map(item => (
            <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <div>
                <p className="font-medium text-gray-800">{item.type}</p>
                <p className="text-sm text-gray-500">{item.weight} • {item.time}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">+{item.coins}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  item.status === 'verified' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-4 text-white">
        <div className="flex items-center space-x-3">
          <TrendingUp size={24} />
          <div>
            <p className="font-bold">Weekly Growth</p>
            <p className="text-sm opacity-90">+23% from last week</p>
          </div>
        </div>
      </div>
    </div>
  );

  export default HistoryView;
