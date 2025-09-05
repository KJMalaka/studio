'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ChevronLeft } from "lucide-react";

interface NotificationsViewProps {
    setCurrentView: (view: string) => void;
}

const NotificationsView = ({ setCurrentView }: NotificationsViewProps) => {

    const notificationSettings = [
        { id: 'wallet', label: 'Wallet Activity', description: 'Get notified for every transaction.' },
        { id: 'governance', label: 'New Proposals', description: 'Stay updated on new governance votes.' },
        { id: 'coop', label: 'Co-op Updates', description: 'Leaderboard changes and news.' },
        { id: 'promotions', label: 'Promotions', description: 'Receive special offers and bonuses.' },
    ];
    
    return (
        <div className="space-y-6">
            <div className="flex items-center">
                <Button variant="ghost" size="icon" onClick={() => setCurrentView('profile')} className="mr-2">
                    <ChevronLeft />
                </Button>
                <h2 className="text-3xl font-bold text-foreground font-headline">Notifications</h2>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Push Notifications</CardTitle>
                    <CardDescription>Manage what alerts you receive on your device.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {notificationSettings.map(setting => (
                         <div key={setting.id} className="flex items-center justify-between p-4 rounded-lg border">
                            <div>
                                <p className="font-medium">{setting.label}</p>
                                <p className="text-sm text-muted-foreground">{setting.description}</p>
                            </div>
                            <Switch id={setting.id} defaultChecked={setting.id !== 'promotions'} />
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Email Notifications</CardTitle>
                    <CardDescription>Manage what alerts you receive via email.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                            <p className="font-medium">Weekly Summary</p>
                            <p className="text-sm text-muted-foreground">Receive a summary of your activity.</p>
                        </div>
                        <Switch id="email-summary" defaultChecked />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default NotificationsView;
