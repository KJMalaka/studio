// This is a mock service to simulate backend API calls.
// In a real application, this would be replaced with actual API calls to your backend.

import type { Collection, NewCollection, Proposal, CooperativeMember, DropOffHub, UserProfile, EsgMetric } from '@/lib/types';
import { Leaf, Droplets, Zap } from 'lucide-react';


// Mock database storage
const collections: Collection[] = [
    { id: 1, type: 'PET Bottles', weight: '5.2kg', coins: 78, status: 'verified', time: '09:15' },
    { id: 2, type: 'Aluminum Cans', weight: '2.1kg', coins: 105, status: 'verified', time: '10:30' },
    { id: 3, type: 'Cardboard', weight: '8.5kg', coins: 68, status: 'pending', time: '11:45' }
];

const proposals: Proposal[] = [
    { 
        id: 1, 
        title: 'Partner with Alex Mall for new drop-off point?',
        description: 'Proposal to establish a new, permanent recycling drop-off kiosk at the entrance of Alexandra Mall to increase collection volume and accessibility for the community.',
        status: 'Active', 
        votesFor: 142, 
        votesAgainst: 12, 
        endDate: '2024-08-15'
    },
    { 
        id: 2, 
        title: 'Use Co-op funds to buy a bailing machine?', 
        description: 'A bailing machine would allow us to compress plastics and cardboard, which will increase our storage capacity and fetch a higher price from bulk buyers.',
        status: 'Active', 
        votesFor: 88, 
        votesAgainst: 45, 
        endDate: '2024-08-20'
    },
    { 
        id: 3, 
        title: 'Increase coin reward for glass bottles by 10%?',
        description: 'To encourage more glass recycling, this proposal suggests a 10% increase in the Ubuntu Coin reward per kilogram of glass, funded by our recent surplus.',
        status: 'Passed', 
        votesFor: 210, 
        votesAgainst: 31, 
        endDate: '2024-07-30'
    },
];

let nextId = 4;

export const getCollections = async (): Promise<Collection[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return collections.sort((a, b) => b.id - a.id);
};

export const addCollection = async (newCollection: NewCollection): Promise<Collection> => {
  // Simulate network delay and backend processing
  await new Promise(resolve => setTimeout(resolve, 1000));

  const collection: Collection = {
    id: nextId++,
    status: 'pending',
    time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    ...newCollection
  };
  
  collections.push(collection);

  // In a real app, the backend would handle this, but we'll add it to the beginning of our mock data
  console.log("New collection added:", collection);

  return collection;
};

export const getProposals = async (): Promise<Proposal[]> => {
    await new Promise(resolve => setTimeout(resolve, 700));
    return proposals;
};

export const getCooperativeData = async (userCoins: number) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const leaderboard: CooperativeMember[] = [
        { name: 'Thabo M.', coins: 3421, rank: 1 },
        { name: 'Sarah K.', coins: 3156, rank: 2 },
        { name: 'You', coins: userCoins, rank: 3 },
        { name: 'Michael D.', coins: 2634, rank: 4 },
        { name: 'Grace N.', coins: 2401, rank: 5 }
      ].sort((a, b) => b.coins - a.coins).map((member, index) => ({ ...member, rank: index + 1 }));
    
    const dropOffHubs: DropOffHub[] = [
        { id: 1, name: 'Alex Recycling Hub', address: '123 Main St, Alexandra', distance: '1.2km', operatingHours: '8am - 5pm' },
        { id: 2, name: 'East Bank Drop-off', address: '456 River Park Dr', distance: '2.5km', operatingHours: '9am - 4pm' },
        { id: 3, name: 'GreenCo Depot', address: '789 Watt Ave', distance: '3.1km', operatingHours: '7am - 6pm' },
    ];

    return {
        leaderboard,
        dropOffHubs,
        weeklyTotal: '847kg',
        sharedEarnings: 'R12,450'
    };
};

export const getProfileData = async (): Promise<{profile: UserProfile, esgMetrics: EsgMetric[]}> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const profile: UserProfile = {
        name: 'Thabo M.',
        email: 'thabo.m@email.com',
        avatar: 'https://picsum.photos/200',
        memberSince: 'January 2023',
    };

    const esgMetrics: EsgMetric[] = [
        { title: 'CO2 Offset', value: '1,250 kg', change: '+15% this month', icon: Leaf },
        { title: 'Water Saved', value: '8,000 L', change: '+12% this month', icon: Droplets },
        { title: 'Energy Saved', value: '450 kWh', change: '+18% this month', icon: Zap },
    ];

    return { profile, esgMetrics };
};
