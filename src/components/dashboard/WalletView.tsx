'use client';

import { Wallet, ArrowUpRight, ArrowDownLeft, Banknote, Smartphone, PiggyBank } from 'lucide-react';
import type { UserStats } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '../ui/button';

interface WalletViewProps {
    userStats: UserStats;
    toast: (options: { title: string; description: string; variant?: 'default' | 'destructive' }) => void;
}

const WalletView = ({ userStats, toast }: WalletViewProps) => {

    const handleCashOut = (method: string) => {
        toast({
            title: 'Cash Out Initiated',
            description: `Your request to cash out via ${method} is being processed.`,
        });
    };

    const handleSavings = () => {
        toast({
            title: 'Contribution Successful',
            description: 'Your coins have been added to the Co-op Savings pool.',
        });
    }

    return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground font-headline">Ubuntu Wallet</h2>
        <p className="text-muted-foreground">Manage your earnings and transactions</p>
      </div>

      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-primary to-green-400 text-primary-foreground border-0 shadow-lg">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-semibold opacity-90 font-headline">Total Balance</CardTitle>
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
            <Button variant="outline" className="w-full justify-start h-16 text-base" onClick={() => handleCashOut('Mobile Money')}>
                <Smartphone className="mr-4 text-primary"/>
                <div className="text-left">
                    <p>Mobile Money</p>
                    <p className="text-sm font-normal text-muted-foreground">MTN/Vodacom</p>
                </div>
            </Button>
            <Button variant="outline" className="w-full justify-start h-16 text-base" onClick={() => handleCashOut('Bank Transfer')}>
                <Banknote className="mr-4 text-primary"/>
                <div className="text-left">
                    <p>Bank Transfer</p>
                    <p className="text-sm font-normal text-muted-foreground">EFT to any SA bank</p>
                </div>
            </Button>
             <Button variant="outline" className="w-full justify-start h-16 text-base" onClick={handleSavings}>
                <PiggyBank className="mr-4 text-primary"/>
                <div className="text-left">
                    <p>Co-op Savings</p>
                    <p className="text-sm font-normal text-muted-foreground">+5% bonus yield</p>
                </div>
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
}

export default WalletView;
