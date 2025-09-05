// This is a mock service to simulate backend API calls.
// In a real application, this would be replaced with actual API calls to your backend.

import type { Collection, NewCollection } from '@/lib/types';

// Mock database storage
const collections: Collection[] = [
    { id: 1, type: 'PET Bottles', weight: '5.2kg', coins: 78, status: 'verified', time: '09:15' },
    { id: 2, type: 'Aluminum Cans', weight: '2.1kg', coins: 105, status: 'verified', time: '10:30' },
    { id: 3, type: 'Cardboard', weight: '8.5kg', coins: 68, status: 'pending', time: '11:45' }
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
