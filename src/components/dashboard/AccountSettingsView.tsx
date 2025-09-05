'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, KeyRound, Mail, User, Wallet } from "lucide-react";

interface AccountSettingsViewProps {
    setCurrentView: (view: string) => void;
}

const AccountSettingsView = ({ setCurrentView }: AccountSettingsViewProps) => {

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle the form submission, e.g., call an API.
        // For now, we'll just navigate back to the profile.
        setCurrentView('profile');
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center">
                <Button variant="ghost" size="icon" onClick={() => setCurrentView('profile')} className="mr-2">
                    <ChevronLeft />
                </Button>
                <h2 className="text-3xl font-bold text-foreground font-headline">Account Settings</h2>
            </div>
            
            <form onSubmit={handleSave} className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Update your personal details here.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input id="name" defaultValue="Thabo M." className="pl-10" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                             <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input id="email" type="email" defaultValue="thabo.m@email.com" className="pl-10" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Security</CardTitle>
                        <CardDescription>Manage your account security.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="wallet">Wallet Address</Label>
                             <div className="relative">
                                <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input id="wallet" defaultValue="0x1234...5678" readOnly className="pl-10 bg-muted/50" />
                            </div>
                        </div>
                         <Button variant="outline" className="w-full">
                            <KeyRound className="mr-2"/>
                            Change Password
                         </Button>
                    </CardContent>
                </Card>

                <Button type="submit" className="w-full h-12 text-lg">Save Changes</Button>
            </form>
        </div>
    );
};

export default AccountSettingsView;
