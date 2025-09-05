'use client';

import { Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import type { UserStats } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '../ui/button';

interface WalletViewProps {
    userStats: UserStats;
}

const WalletView = ({ userStats }: WalletViewProps) => (
    <div className="space-y-6 p-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground">Ubuntu Wallet</h2>
        <p className="text-muted-foreground">Manage your earnings and transactions</p>
      </div>

      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-primary to-green-400 text-primary-foreground border-0 shadow-lg">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-semibold opacity-90">Total Balance</CardTitle>
            <Wallet size={32} className="opacity-75" />
          </div>
          <p className="text-4xl font-bold">{userStats.totalCoins.toLocaleString()} Coins</p>
        </CardHeader>
        <CardContent>
          <div className="border-t border-white/20 pt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs opacity-75 uppercase">Rand Value</p>
              <p className="text-lg font-bold">R{(userStats.totalCoins * 0.3).toFixed(0)}</p>
            </div>
            <div>
              <p className="text-xs opacity-75 uppercase">Pending</p>
              <p className="text-lg font-bold">156 coins</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cash Out Options */}
      <div>
        <h3 className="text-lg font-bold text-foreground mb-4">Cash Out Options</h3>
        <div className="space-y-3">
            <Button variant="secondary" className="w-full justify-between h-14 text-base">
                <span>Mobile Money</span>
                <span className="text-sm text-muted-foreground">MTN/Vodacom</span>
            </Button>
            <Button variant="secondary" className="w-full justify-between h-14 text-base">
                <span>Bank Transfer</span>
                <span className="text-sm text-muted-foreground">EFT</span>
            </Button>
             <Button variant="secondary" className="w-full justify-between h-14 text-base">
                <span>Co-op Savings</span>
                <span className="text-sm text-muted-foreground">+5% APR</span>
            </Button>
        </div>
      </div>

      {/* Recent Transactions */}
       <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-500/10 rounded-full">
                        <ArrowUpRight className="text-red-500" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Cash Out - MTN</p>
                      <p className="text-sm text-muted-foreground">Yesterday, 14:30</p>
                    </div>
                </div>
                <p className="font-bold text-red-500">-1,500 coins</p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500/10 rounded-full">
                        <ArrowDownLeft className="text-green-500" />
                    </div>
                    <div>
                        <p className="font-medium text-foreground">Weekly Bonus</p>
                        <p className="text-sm text-muted-foreground">Monday, 09:00</p>
                    </div>
                </div>
                <p className="font-bold text-green-500">+250 coins</p>
              </div>
            </div>
        </CardContent>
       </Card>
    </div>
  );

  export default WalletView;
