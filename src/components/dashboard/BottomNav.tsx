'use client';
import { Home, QrCode, Users, Wallet, BarChart3 } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const BottomNav = ({ currentView, setCurrentView }: BottomNavProps) => (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t border-border/50">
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
            className={`flex flex-col items-center justify-center h-16 w-full transition-colors duration-300 ${
              currentView === nav.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <nav.icon size={24} strokeWidth={currentView === nav.id ? 2.5 : 2} />
            <span className={`text-xs mt-1 font-medium ${currentView === nav.id ? 'text-primary' : ''}`}>{nav.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

export default BottomNav;
