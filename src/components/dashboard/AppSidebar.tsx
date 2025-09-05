'use client';

import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Recycle,
  Trophy,
  Vote,
  Briefcase,
  Settings,
  HelpCircle,
} from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { href: '#waste-logging', label: 'Waste Logging', icon: Recycle },
  { href: '#leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '#governance', label: 'Governance', icon: Vote },
  { href: '#esg', label: 'ESG Dashboard', icon: Briefcase },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="border-r border-sidebar-border"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader>
        <div className="flex w-full items-center gap-2 p-2">
          <Recycle className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl group-data-[collapsible=icon]:hidden">
            UbuRecycle
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                // A simple way to check active state based on hash
                isActive={typeof window !== 'undefined' && window.location.hash === item.href}
                tooltip={{ children: item.label, side: 'right' }}
                onClick={() => window.location.href = item.href}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarContent className="p-2">
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: 'Settings', side: 'right' }}>
                    <Link href="#">
                        <Settings />
                        <span>Settings</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: 'Support', side: 'right' }}>
                    <Link href="#">
                        <HelpCircle />
                        <span>Support</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
