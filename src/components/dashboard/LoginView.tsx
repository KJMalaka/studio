'use client';

import { Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView = ({ onLogin }: LoginViewProps) => {
  return (
    <div className="relative flex flex-col items-center justify-end min-h-screen bg-gradient-to-br from-primary/20 via-background to-background p-4 text-white">
      <Image 
        src="https://picsum.photos/800/1200" 
        alt="A vibrant community scene in a township, focused on recycling and sustainability"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-40"
        data-ai-hint="community recycling"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10" />

      <div className="relative z-20 w-full max-w-sm text-center pb-12">
        <div className="mb-6">
          <div className="inline-block bg-white/20 backdrop-blur-md p-3 rounded-full">
            <div className="bg-primary p-4 rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-recycle text-primary-foreground"><path d="M7 19H4.81a2 2 0 0 1-1.94-2.52l1.4-4.22"/><path d="M10.23 7.51 7.48 4.76A2 2 0 0 0 6.07 4H5"/><path d="m13.77 7.51 2.75-2.75A2 2 0 0 1 17.93 4H19"/><path d="M17 19h2.19a2 2 0 0 0 1.94-2.52l-1.4-4.22"/><path d="M8.77 16.51 11.52 19.26a2 2 0 0 0 1.41.58h.14a2 2 0 0 0 1.41-.58l2.75-2.75"/><path d="M12 12v-2"/><path d="m10.53 10.53-1.06-1.06"/><path d="m13.47 10.53 1.06-1.06"/></svg>
            </div>
          </div>
        </div>

        <h1 className="text-5xl font-headline text-white font-bold">
          UbuRecycle
        </h1>
        <p className="text-white/90 mt-3 mb-10 text-lg font-body">
          Turn Waste into Worth.
        </p>
        
        <Button 
          onClick={onLogin} 
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-7 text-lg rounded-xl shadow-lg transition-transform transform hover:scale-105"
        >
          <Wallet className="mr-3 h-6 w-6" />
          Connect Wallet & Start Earning
        </Button>

        <p className="text-xs text-white/60 mt-8 px-4 font-body">
          By connecting, you join a community revolutionizing recycling and building a greener future, together.
        </p>
      </div>
    </div>
  );
};

export default LoginView;
