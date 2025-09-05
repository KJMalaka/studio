'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useToast } from "@/hooks/use-toast"
import { processImageWithAI } from '@/app/actions';
import { addCollection, getCollections, getProposals } from '@/services/collectionService';
import { login } from '@/services/authService';

import DashboardView from '@/components/dashboard/DashboardView';
import ScanView from '@/components/dashboard/ScanView';
import CooperativeView from '@/components/dashboard/CooperativeView';
import HistoryView from '@/components/dashboard/HistoryView';
import WalletView from '@/components/dashboard/WalletView';
import BottomNav from '@/components/dashboard/BottomNav';
import LoginView from '@/components/dashboard/LoginView';
import GovernanceView from '@/components/dashboard/GovernanceView';
import ProfileView from '@/components/dashboard/ProfileView';
import AccountSettingsView from '@/components/dashboard/AccountSettingsView';
import NotificationsView from '@/components/dashboard/NotificationsView';
import type { Collection, UserStats, WasteCategory, Proposal } from '@/lib/types';


const UbuntuWasteApp = () => {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [userStats, setUserStats] = useState<UserStats>({
    totalCoins: 2847,
    todayCollection: 156,
    weeklyTarget: 1000,
    rank: 3,
    cooperative: "Alexandra Eco Warriors"
  });
  const [collections, setCollections] = useState<Collection[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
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
    const fetchData = async () => {
      if (isAuthenticated) {
        const [initialCollections, initialProposals] = await Promise.all([
          getCollections(),
          getProposals(),
        ]);
        setCollections(initialCollections);
        setProposals(initialProposals);
      }
    };
    fetchData();
  }, [isAuthenticated]);
  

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

  const handleLogin = async () => {
    try {
      // In a real app, this would involve a wallet connection library like ethers.js
      const mockWalletAddress = '0x' + Array(40).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
      const mockSignature = 'mock-signature';
      
      const { success, token } = await login(mockWalletAddress, mockSignature);
      if (success) {
        // In a real app, you'd store the JWT token securely
        console.log('Authentication successful, token:', token);
        setIsAuthenticated(true);
        toast({
          title: 'Login Successful',
          description: 'Welcome to UbuRecycle!',
        });
      } else {
        throw new Error('Authentication failed');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Could not connect wallet. Please try again.',
      });
    }
  };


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
        
        const newCollection = {
          type: category.name,
          weight: `${weight}kg`,
          coins: coins,
        };

        const savedCollection = await addCollection(newCollection);
        
        setCollections(prev => [savedCollection, ...prev]);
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
          title: 'API Error',
          description: 'Could not save the collection. Please try again.',
        });
      } finally {
        setIsScanning(false);
      }
    }
  };

  const handleVote = (proposalId: number, vote: 'for' | 'against') => {
    setProposals(proposals.map(p => {
        if (p.id === proposalId && !p.userVote) {
            return {
                ...p,
                votesFor: vote === 'for' ? p.votesFor + 1 : p.votesFor,
                votesAgainst: vote === 'against' ? p.votesAgainst + 1 : p.votesAgainst,
                userVote: vote
            }
        }
        return p;
    }));
    toast({
        title: 'Vote Cast!',
        description: `Your vote on "${proposals.find(p=>p.id === proposalId)?.title}" has been recorded.`,
    });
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
      case 'wallet': return <WalletView userStats={userStats} toast={toast} />;
      case 'governance': return <GovernanceView proposals={proposals} handleVote={handleVote} />;
      case 'profile': return <ProfileView userStats={userStats} setCurrentView={setCurrentView} />;
      case 'account-settings': return <AccountSettingsView setCurrentView={setCurrentView} />;
      case 'notifications': return <NotificationsView setCurrentView={setCurrentView} />;
      default: return <DashboardView userStats={userStats} collections={collections} setCurrentView={setCurrentView} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="max-w-md mx-auto bg-background text-foreground min-h-screen flex flex-col">
      <main className="flex-1 pb-24 p-4">
        {renderView()}
      </main>
      <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
    </div>
  );
};

export default UbuntuWasteApp;
