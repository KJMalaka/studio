'use client';

import { Recycle, Award, MapPin, Star, Trophy, Users } from 'lucide-react';
import type { UserStats, CooperativeMember, DropOffHub } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';
import { getCooperativeData } from '@/services/collectionService';
import { useEffect, useState } from 'react';

interface CooperativeViewProps {
    userStats: UserStats;
}

interface CooperativeData {
    leaderboard: CooperativeMember[];
    dropOffHubs: DropOffHub[];
    weeklyTotal: string;
    sharedEarnings: string;
}

const CooperativeView = ({ userStats }: CooperativeViewProps) => {
    
    const [cooperativeData, setCooperativeData] = useState<CooperativeData | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getCooperativeData(userStats.totalCoins);
            setCooperativeData(data);
        };
        fetchData();
    }, [userStats.totalCoins]);

    if (!cooperativeData) {
        return (
            <div className="flex justify-center items-center h-full p-4">
                <div className="text-center">
                    <Trophy className="mx-auto h-12 w-12 text-muted-foreground animate-pulse" />
                    <p className="mt-4 text-muted-foreground">Loading Cooperative Data...</p>
                </div>
            </div>
        );
    }
    
    const { leaderboard, dropOffHubs, weeklyTotal, sharedEarnings } = cooperativeData;

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground font-headline text-center">Cooperative Hub</h2>
          
            {/* Map View */}
            <Card>
                <CardHeader>
                    <CardTitle>Nearby Drop-off Hubs</CardTitle>
                    <CardDescription>Find verified locations to trade your waste.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video rounded-lg overflow-hidden relative mb-4">
                        <Image 
                            src="https://picsum.photos/800/450"
                            alt="Map showing nearby recycling drop-off hubs in a township"
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint="township map"
                        />
                         <div className="absolute inset-0 bg-black/20"></div>
                    </div>
                    <div className="space-y-3">
                        {dropOffHubs.map(hub => (
                            <div key={hub.id} className="p-3 rounded-lg border bg-card flex justify-between items-center">
                                <div className="flex items-start space-x-3">
                                    <MapPin className="text-primary mt-1 flex-shrink-0"/>
                                    <div>
                                        <p className="font-semibold text-card-foreground">{hub.name}</p>
                                        <p className="text-sm text-muted-foreground">{hub.address}</p>
                                        <p className="text-xs text-muted-foreground">{hub.operatingHours}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-primary">{hub.distance}</p>
                                    <Button size="sm" variant="ghost" className="h-8 mt-1">Navigate</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Weekly Leaderboard */}
            <Card>
                <CardHeader>
                    <CardTitle>Weekly Leaderboard</CardTitle>
                    <CardDescription>See who's leading the charge in {userStats.cooperative}.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {leaderboard.map(member => (
                            <div key={member.rank} className={`p-4 rounded-lg border flex justify-between items-center ${
                            member.name === 'You' ? 'bg-primary/10 border-primary/20' : 'bg-card'
                            }`}>
                                <div className="flex items-center space-x-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                                    member.rank === 1 ? 'bg-yellow-400' : member.rank === 2 ? 'bg-slate-400' : member.rank === 3 ? 'bg-orange-400' : 'bg-muted-foreground'
                                    }`}>
                                        {member.rank <= 3 ? <Trophy size={16} /> : member.rank}
                                    </div>
                                    <span className="font-medium text-card-foreground">{member.name}</span>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-primary">{member.coins.toLocaleString()} coins</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
    
            {/* Cooperative Stats */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="text-center">
                <CardContent className="p-4 flex flex-col items-center justify-center">
                    <Recycle size={24} className="text-green-500 mb-2" />
                    <p className="text-2xl font-bold text-foreground">{weeklyTotal}</p>
                    <p className="text-sm text-muted-foreground">Co-op Weekly Total</p>
                </CardContent>
                </Card>
                <Card className="text-center">
                    <CardContent className="p-4 flex flex-col items-center justify-center">
                        <Award size={24} className="text-purple-500 mb-2" />
                        <p className="text-2xl font-bold text-foreground">{sharedEarnings}</p>
                        <p className="text-sm text-muted-foreground">Shared Earnings</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      );
}

export default CooperativeView;
