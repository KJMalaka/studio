'use client';
import { QrCode, Users, CheckCircle, Clock } from 'lucide-react';
import type { UserStats, Collection } from '@/lib/types';

interface DashboardViewProps {
  userStats: UserStats;
  collections: Collection[];
  setCurrentView: (view: string) => void;
}

const DashboardView = ({ userStats, collections, setCurrentView }: DashboardViewProps) => (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold mb-1">Ubuntu Coins</h2>
            <p className="text-3xl font-bold">{userStats.totalCoins.toLocaleString()}</p>
            <p className="text-green-200 text-sm">≈ R{(userStats.totalCoins * 0.3).toFixed(0)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Today's Collection</p>
            <p className="text-xl font-bold">{userStats.todayCollection} coins</p>
            <p className="text-xs opacity-75">Target: {userStats.weeklyTarget}/week</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Weekly Progress</span>
            <span>{Math.floor(((userStats.todayCollection * 7) / userStats.weeklyTarget) * 100)}%</span>
          </div>
          <div className="bg-white/20 rounded-full h-2">
            <div 
              className="bg-white rounded-full h-2 transition-all duration-500"
              style={{ width: `${Math.min(((userStats.todayCollection * 7) / userStats.weeklyTarget) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setCurrentView('scan')}
          className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
        >
          <QrCode size={24} />
          <span className="font-semibold">Scan Waste</span>
        </button>
        <button 
          onClick={() => setCurrentView('cooperative')}
          className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
        >
          <Users size={24} />
          <span className="font-semibold">Cooperative</span>
        </button>
      </div>

      {/* Recent Collections */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Today's Collections</h3>
          <button 
            onClick={() => setCurrentView('history')}
            className="text-blue-500 text-sm font-medium"
          >
            View All
          </button>
        </div>
        
        <div className="space-y-3">
          {collections.slice(0, 3).map(item => (
            <div key={item.id} className="bg-white rounded-lg border p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-800">{item.type}</p>
                <p className="text-sm text-gray-500">{item.weight} • {item.time}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">+{item.coins} coins</p>
                <div className="flex items-center justify-end">
                  {item.status === 'verified' ? (
                    <CheckCircle size={16} className="text-green-500 mr-1" />
                  ) : (
                    <Clock size={16} className="text-orange-500 mr-1" />
                  )}
                  <span className={`text-xs ${item.status === 'verified' ? 'text-green-600' : 'text-orange-600'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  export default DashboardView;
