'use client';
import React, { useState } from 'react';
import { 
  Recycle,
  User,
} from 'lucide-react';

import DashboardView from '@/components/dashboard/DashboardView';
import ScanView from '@/components/dashboard/ScanView';
import CooperativeView from '@/components/dashboard/CooperativeView';
import HistoryView from '@/components/dashboard/HistoryView';
import WalletView from '@/components/dashboard/WalletView';
import BottomNav from '@/components/dashboard/BottomNav';
import type { Collection, UserStats, WasteCategory } from '@/lib/types';


const UbuntuWasteApp = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [userStats, setUserStats] = useState<UserStats>({
    totalCoins: 2847,
    todayCollection: 156,
    weeklyTarget: 1000,
    rank: 3,
    cooperative: "Alexandra Eco Warriors"
  });
  const [collections, setCollections] = useState<Collection[]>([
    { id: 1, type: 'PET Bottles', weight: '5.2kg', coins: 78, status: 'verified', time: '09:15' },
    { id: 2, type: 'Aluminum Cans', weight: '2.1kg', coins: 105, status: 'verified', time: '10:30' },
    { id: 3, type: 'Cardboard', weight: '8.5kg', coins: 68, status: 'pending', time: '11:45' }
  ]);
  const [isScanning, setIsScanning] = useState(false);

  const wasteCategories: WasteCategory[] = [
    { name: 'Aluminum Cans', coinsPerKg: 50, color: 'bg-yellow-500' },
    { name: 'PET Bottles (Clear)', coinsPerKg: 15, color: 'bg-blue-500' },
    { name: 'Cardboard', coinsPerKg: 8, color: 'bg-orange-500' },
    { name: 'Steel Cans', coinsPerKg: 12, color: 'bg-gray-500' },
    { name: 'Mixed Paper', coinsPerKg: 5, color: 'bg-green-500' },
    { name: 'HDPE Plastics', coinsPerKg: 10, color: 'bg-purple-500' }
  ];

  const handleScanWaste = (wasteType: string) => {
    setIsScanning(true);
    setTimeout(() => {
      const weight = (Math.random() * 10 + 1).toFixed(1);
      const category = wasteCategories.find(cat => cat.name === wasteType);
      if (!category) {
        setIsScanning(false);
        return;
      }
      const coins = Math.floor(parseFloat(weight) * category.coinsPerKg);
      
      const newItem: Collection = {
        id: collections.length + 1,
        type: wasteType,
        weight: `${weight}kg`,
        coins: coins,
        status: 'pending',
        time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
      };
      
      setCollections([newItem, ...collections]);
      setUserStats(prev => ({
        ...prev,
        todayCollection: prev.todayCollection + coins,
        totalCoins: prev.totalCoins + coins
      }));
      
      setIsScanning(false);
      setCurrentView('dashboard');
    }, 2000);
  };

  const renderView = () => {
    switch (currentView) {
      case 'scan': return <ScanView isScanning={isScanning} wasteCategories={wasteCategories} handleScanWaste={handleScanWaste} />;
      case 'cooperative': return <CooperativeView userStats={userStats} />;
      case 'history': return <HistoryView collections={collections} userStats={userStats} />;
      case 'wallet': return <WalletView userStats={userStats} />;
      default: return <DashboardView userStats={userStats} collections={collections} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <Recycle size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">Ubuntu Waste</h1>
            <p className="text-xs text-gray-500">Community Mining</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <User size={16} className="text-gray-600" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4">
        {renderView()}
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
    </div>
  );
};

export default UbuntuWasteApp;
