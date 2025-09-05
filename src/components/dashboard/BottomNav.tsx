'use client';
import { Home, ScanLine, Users, Wallet, History, Vote, User } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const BottomNav = ({ currentView, setCurrentView }: BottomNavProps) => (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t border-border">
      <div className="flex justify-around items-center max-w-md mx-auto h-20">
        {[
          { id: 'dashboard', icon: Home, label: 'Home' },
          { id: 'scan', icon: ScanLine, label: 'Scan' },
          { id: 'cooperative', icon: Users, label: 'Co-op' },
          { id: 'wallet', icon: Wallet, label: 'Wallet' },
          { id: 'governance', icon: Vote, label: 'Votes' },
          { id: 'profile', icon: User, label: 'Profile' }
        ].map(nav => (
          <button
            key={nav.id}
            onClick={() => setCurrentView(nav.id)}
            className={`flex flex-col items-center justify-center h-16 w-full transition-colors duration-300 rounded-lg gap-1 ${
              currentView === nav.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <nav.icon size={24} strokeWidth={currentView === nav.id ? 2.5 : 2} />
            <span className={`text-xs font-medium ${currentView === nav.id ? 'text-primary font-semibold' : ''}`}>{nav.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

export default BottomNav;
