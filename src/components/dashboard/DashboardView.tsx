'use client';
import { Users, CheckCircle, Clock } from 'lucide-react';
import type { UserStats, Collection } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface DashboardViewProps {
  userStats: UserStats;
  collections: Collection[];
  setCurrentView: (view: string) => void;
}

const DashboardView = ({ userStats, collections, setCurrentView }: DashboardViewProps) => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
            <p className="text-muted-foreground">Welcome Back</p>
            <h1 className="text-2xl font-bold text-foreground font-headline">Thabo M.</h1>
        </div>
        <div className="w-12 h-12 bg-gray-200 rounded-full">
            {/* User Avatar */}
        </div>
      </div>


      {/* Balance Card */}
      <div className="bg-gradient-to-br from-primary to-green-400 rounded-2xl p-6 text-primary-foreground shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-lg font-semibold mb-1 opacity-90 font-headline">Total Balance</h2>
            <p className="text-4xl font-bold">{userStats.totalCoins.toLocaleString()}</p>
            <p className="opacity-80 text-sm">UBU Coins</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Today's Haul</p>
            <p className="text-xl font-bold">+{userStats.todayCollection}</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-1 opacity-90">
            <span>Weekly Goal</span>
            <span>{Math.floor(((userStats.todayCollection * 7) / userStats.weeklyTarget) * 100)}%</span>
          </div>
          <div className="bg-white/20 rounded-full h-2.5">
            <div 
              className="bg-white rounded-full h-2.5 transition-all duration-500"
              style={{ width: `${Math.min(((userStats.todayCollection * 7) / userStats.weeklyTarget) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          onClick={() => setCurrentView('scan')}
          className="bg-accent hover:bg-accent/90 text-accent-foreground p-4 rounded-xl flex items-center justify-center space-x-3 transition-colors shadow h-16 text-base"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scan-line"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg>
          <span className="font-semibold">Scan Waste</span>
        </Button>
        <Button 
          onClick={() => setCurrentView('cooperative')}
          variant="outline"
          className="bg-card hover:bg-gray-100 text-foreground p-4 rounded-xl flex items-center justify-center space-x-3 transition-colors border border-border/80 shadow h-16 text-base"
        >
          <Users size={24} />
          <span className="font-semibold">Cooperative</span>
        </Button>
      </div>

      {/* Recent Collections */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800 font-headline">Recent Collections</h3>
          <button 
            onClick={() => setCurrentView('history')}
            className="text-primary text-sm font-medium"
          >
            View All
          </button>
        </div>
        
        <div className="space-y-3">
          {collections.length > 0 ? collections.slice(0, 3).map(item => (
            <div key={item.id} className="bg-card rounded-lg border p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-foreground">{item.type}</p>
                <p className="text-sm text-muted-foreground">{item.weight} • {item.time}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">+{item.coins} coins</p>
                <div className="flex items-center justify-end gap-1">
                  {item.status === 'verified' ? (
                    <CheckCircle size={16} className="text-green-500" />
                  ) : (
                    <Clock size={16} className="text-accent" />
                  )}
                  <span className={`text-xs capitalize ${item.status === 'verified' ? 'text-green-600' : 'text-accent'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-8 bg-card rounded-lg border border-dashed">
                <p className="text-muted-foreground">No collections yet today.</p>
                <p className="text-sm text-muted-foreground">Start scanning to see your earnings!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  export default DashboardView;
