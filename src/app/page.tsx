'use client';
import React, { useState, useEffect, useRef } from 'react';
import { 
  Recycle,
  User,
} from 'lucide-react';
import { useToast } from "@/hooks/use-toast"
import { processImageWithAI } from '@/app/actions';

import DashboardView from '@/components/dashboard/DashboardView';
import ScanView from '@/components/dashboard/ScanView';
import CooperativeView from '@/components/dashboard/CooperativeView';
import HistoryView from '@/components/dashboard/HistoryView';
import WalletView from '@/components/dashboard/WalletView';
import BottomNav from '@/components/dashboard/BottomNav';
import type { Collection, UserStats, WasteCategory } from '@/lib/types';


const UbuntuWasteApp = () => {
  const { toast } = useToast();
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
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const wasteCategories: WasteCategory[] = [
    { name: 'Aluminum Cans', coinsPerKg: 50, color: 'bg-yellow-500' },
    { name: 'PET Bottles (Clear)', coinsPerKg: 15, color: 'bg-blue-500' },
    { name: 'Cardboard', coinsPerKg: 8, color: 'bg-orange-500' },
    { name: 'Steel Cans', coinsPerKg: 12, color: 'bg-gray-500' },
    { name: 'Mixed Paper', coinsPerKg: 5, color: 'bg-green-500' },
    { name: 'HDPE Plastics', coinsPerKg: 10, color: 'bg-purple-500' }
  ];

  useEffect(() => {
    if (currentView === 'scan') {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({video: true});
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings to use this app.',
          });
        }
      };

      getCameraPermission();
    } else {
        // Stop camera stream when leaving scan view
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }
  }, [currentView, toast]);


  const handleScanWaste = async () => {
    if (!videoRef.current) {
      toast({
        variant: 'destructive',
        title: 'Camera not ready',
        description: 'Please wait for the camera to initialize.',
      });
      return;
    }

    setIsScanning(true);

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const photoDataUri = canvas.toDataURL('image/jpeg');
      
      try {
        const result = await processImageWithAI(photoDataUri);
        const wasteType = result.wasteType;

        const weight = (Math.random() * 2 + 0.5).toFixed(1); // Simulate weight between 0.5kg and 2.5kg
        const category = wasteCategories.find(cat => cat.name.toLowerCase().includes(wasteType.toLowerCase())) || wasteCategories.find(cat => wasteType.toLowerCase().includes(cat.name.toLowerCase()));
        
        if (!category) {
          toast({
            variant: 'destructive',
            title: 'Waste Not Recognized',
            description: `Could not find a matching category for "${wasteType}".`,
          });
          setIsScanning(false);
          return;
        }

        const coins = Math.floor(parseFloat(weight) * category.coinsPerKg);
        
        const newItem: Collection = {
          id: collections.length + 1,
          type: category.name,
          weight: `${weight}kg`,
          coins: coins,
          status: 'pending',
          time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
        };
        
        setCollections(prev => [newItem, ...prev]);
        setUserStats(prev => ({
          ...prev,
          todayCollection: prev.todayCollection + coins,
          totalCoins: prev.totalCoins + coins
        }));

        toast({
            title: 'Waste Logged!',
            description: `You earned ${coins} coins for ${weight}kg of ${category.name}.`,
        });
        
        setCurrentView('dashboard');
      } catch (error) {
        console.error('AI processing error:', error);
        toast({
          variant: 'destructive',
          title: 'AI Error',
          description: 'Could not process the image. Please try again.',
        });
      } finally {
        setIsScanning(false);
      }
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'scan': return <ScanView 
                            isScanning={isScanning} 
                            handleScanWaste={handleScanWaste} 
                            videoRef={videoRef}
                            hasCameraPermission={hasCameraPermission}
                           />;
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
