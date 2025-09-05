'use client';

import { Wallet, Recycle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView = ({ onLogin }: LoginViewProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-primary/20 via-background to-background p-4">
      <div className="w-full max-w-sm text-center">
        
        <div className="relative w-48 h-48 mx-auto mb-6">
           <Image 
              src="https://picsum.photos/200/200" 
              alt="UbuRecycle logo" 
              layout="fill"
              objectFit="cover"
              className="rounded-full shadow-lg border-4 border-white"
              data-ai-hint="recycling logo"
            />
        </div>

        <h1 className="text-4xl font-headline text-primary font-bold">
          UbuRecycle
        </h1>
        <p className="text-foreground/80 mt-2 mb-8">
          Community Mining for a Cleaner Future.
        </p>
        
        <Button 
          onClick={onLogin} 
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg rounded-xl shadow-lg transition-transform transform hover:scale-105"
        >
          <Wallet className="mr-3 h-6 w-6" />
          Connect Wallet to Start
        </Button>

        <p className="text-xs text-muted-foreground mt-8">
          By connecting your wallet, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default LoginView;
