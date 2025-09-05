import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AppSidebar from "@/components/dashboard/AppSidebar";
import AppHeader from "@/components/dashboard/AppHeader";
import WasteLogForm from "@/components/dashboard/WasteLogForm";
import Leaderboard from "@/components/dashboard/Leaderboard";
import Governance from "@/components/dashboard/Governance";
import CorporateDashboard from "@/components/dashboard/CorporateDashboard";

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full flex-col">
          <AppHeader />
          <main className="flex-1 overflow-auto p-4 md:p-6">
            <Tabs defaultValue="waste-logging" className="flex h-full flex-col">
              <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0 sm:w-fit">
                <TabsTrigger value="waste-logging" className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none">
                  Waste Logging
                </TabsTrigger>
                <TabsTrigger value="leaderboard" className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none">
                  Leaderboard
                </TabsTrigger>
                <TabsTrigger value="governance" className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none">
                  Governance
                </TabsTrigger>
                <TabsTrigger value="esg" className="relative rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none">
                  ESG Dashboard
                </TabsTrigger>
              </TabsList>
              <TabsContent value="waste-logging" className="flex-1 overflow-auto pt-6">
                <WasteLogForm />
              </TabsContent>
              <TabsContent value="leaderboard" className="flex-1 overflow-auto pt-6">
                <Leaderboard />
              </TabsContent>
              <TabsContent value="governance" className="flex-1 overflow-auto pt-6">
                <Governance />
              </TabsContent>
              <TabsContent value="esg" className="flex-1 overflow-auto pt-6">
                <CorporateDashboard />
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
