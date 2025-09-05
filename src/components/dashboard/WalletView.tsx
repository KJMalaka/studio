'use client';

import { Wallet } from 'lucide-react';
import type { UserStats } from '@/lib/types';

interface WalletViewProps {
    userStats: UserStats;
}

const WalletView = ({ userStats }: WalletViewProps) => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Ubuntu Wallet</h2>
        <p className="text-gray-600">Manage your earnings and transactions</p>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm opacity-90">Available Balance</p>
            <p className="text-3xl font-bold">{userStats.totalCoins.toLocaleString()}</p>
            <p className="text-sm opacity-75">Ubuntu Coins</p>
          </div>
          <Wallet size={32} className="opacity-75" />
        </div>
        <div className="border-t border-white/20 pt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs opacity-75">RAND VALUE</p>
            <p className="text-lg font-bold">R{(userStats.totalCoins * 0.3).toFixed(0)}</p>
          </div>
          <div>
            <p className="text-xs opacity-75">PENDING</p>
            <p className="text-lg font-bold">156 coins</p>
          </div>
        </div>
      </div>

      {/* Cash Out Options */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">Cash Out Options</h3>
        <div className="space-y-3">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg flex justify-between items-center transition-colors">
            <span className="font-medium">Mobile Money (MTN/Vodacom)</span>
            <span className="text-sm">Min: 500 coins</span>
          </button>
          <button className="w-full bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg flex justify-between items-center transition-colors">
            <span className="font-medium">Bank Transfer</span>
            <span className="text-sm">Min: 1000 coins</span>
          </button>
          <button className="w-full bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg flex justify-between items-center transition-colors">
            <span className="font-medium">Cooperative Savings</span>
            <span className="text-sm">Earn 5% monthly</span>
          </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          <div className="bg-white border rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">Cash Out - MTN Money</p>
              <p className="text-sm text-gray-500">Yesterday, 14:30</p>
            </div>
            <p className="font-bold text-red-600">-1,500 coins</p>
          </div>
          <div className="bg-white border rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-800">Weekly Bonus</p>
              <p className="text-sm text-gray-500">Monday, 09:00</p>
            </div>
            <p className="font-bold text-green-600">+250 coins</p>
          </div>
        </div>
      </div>
    </div>
  );

  export default WalletView;
