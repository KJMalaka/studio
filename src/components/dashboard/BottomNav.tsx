'use client';
import { Home, QrCode, Users, Wallet, BarChart3 } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const BottomNav = ({ currentView, setCurrentView }: BottomNavProps) => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {[
          { id: 'dashboard', icon: Home, label: 'Home' },
          { id: 'scan', icon: QrCode, label: 'Scan' },
          { id: 'cooperative', icon: Users, label: 'Co-op' },
          { id: 'wallet', icon: Wallet, label: 'Wallet' },
          { id: 'history', icon: BarChart3, label: 'History' }
        ].map(nav => (
          <button
            key={nav.id}
            onClick={() => setCurrentView(nav.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              currentView === nav.id ? 'text-blue-600 bg-blue-50' : 'text-gray-500'
            }`}
          >
            <nav.icon size={20} />
            <span className="text-xs mt-1">{nav.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

export default BottomNav;
