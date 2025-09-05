'use client';
import { useEffect, useState } from 'react';
import type { UserStats, UserProfile, EsgMetric } from '@/lib/types';
import { getProfileData } from '@/services/collectionService';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Skeleton } from '../ui/skeleton';
import { LogOut, ChevronRight, Award, Coins } from 'lucide-react';

interface ProfileViewProps {
    userStats: UserStats;
    setCurrentView: (view: string) => void;
}

const ProfileView = ({ userStats, setCurrentView }: ProfileViewProps) => {

    const [profileData, setProfileData] = useState<{profile: UserProfile, esgMetrics: EsgMetric[]} | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getProfileData();
            setProfileData(data);
        }
        fetchData();
    }, []);

    const ProfileSkeleton = () => (
        <div className="space-y-6">
             <div className="flex flex-col items-center space-y-4">
                <Skeleton className="h-24 w-24 rounded-full" />
                <div className="space-y-2 text-center">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-48" />
                </div>
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-5 w-40" />
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col items-center space-y-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-5 w-16" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                     <div className="flex flex-col items-center space-y-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-5 w-16" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                     <div className="flex flex-col items-center space-y-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-5 w-16" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                </CardContent>
            </Card>
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
        </div>
    );

    if (!profileData) {
        return <ProfileSkeleton />;
    }

    const { profile, esgMetrics } = profileData;

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground font-headline text-center">My Profile</h2>
            
            <div className="flex flex-col items-center space-y-4">
                <Avatar className="h-24 w-24 border-4 border-primary/20">
                    <AvatarImage src={profile.avatar} alt={profile.name} />
                    <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-center">
                    <p className="text-2xl font-bold font-headline text-foreground">{profile.name}</p>
                    <p className="text-muted-foreground">{profile.email}</p>
                </div>
                <div className="flex space-x-6 text-center">
                    <div>
                        <p className="font-bold text-primary text-lg">{userStats.rank}</p>
                        <p className="text-xs text-muted-foreground">Co-op Rank</p>
                    </div>
                     <div>
                        <p className="font-bold text-primary text-lg">{userStats.totalCoins.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Total Coins</p>
                    </div>
                </div>
                 <p className="text-xs text-muted-foreground mt-1">Member since {profile.memberSince}</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>My ESG Impact</CardTitle>
                    <CardDescription>Your contribution to a greener planet.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4 text-center">
                    {esgMetrics.map(metric => (
                        <div key={metric.title} className="flex flex-col items-center">
                           <div className="p-3 bg-primary/10 rounded-full mb-2">
                             <metric.icon size={24} className="text-primary" />
                           </div>
                           <p className="font-bold text-foreground text-lg">{metric.value}</p>
                           <p className="text-xs text-muted-foreground">{metric.title}</p>
                           <p className="text-xs text-green-600 font-medium">{metric.change}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <div className="space-y-2">
                <Button variant="outline" className="w-full justify-between h-14 text-base" onClick={() => setCurrentView('account-settings')}>
                    <span>Account Settings</span>
                    <ChevronRight />
                </Button>
                <Button variant="outline" className="w-full justify-between h-14 text-base" onClick={() => setCurrentView('notifications')}>
                    <span>Notifications</span>
                    <ChevronRight />
                </Button>
                <Button variant="destructive" className="w-full h-14 text-base mt-4">
                    <LogOut className="mr-2" />
                    <span>Log Out</span>
                </Button>
            </div>
        </div>
    );
}

export default ProfileView;
