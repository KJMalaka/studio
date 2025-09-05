'use client';
import { TrendingUp } from 'lucide-react';
import type { Collection, UserStats } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartConfig } from '@/components/ui/chart';

interface HistoryViewProps {
    collections: Collection[];
    userStats: UserStats;
}

const chartData = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Plastics",
    color: "hsl(var(--primary))",
  },
  mobile: {
    label: "Paper",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig;


const HistoryView = ({ collections, userStats }: HistoryViewProps) => (
    <div className="space-y-6 p-4">
      <h2 className="text-3xl font-bold text-foreground">Collection History</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Recycling Journey</CardTitle>
          <CardDescription>Monthly collection trends</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
              <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Today's Summary</CardTitle>
            <CardDescription>You've collected <span className="font-bold text-primary">+{userStats.todayCollection} coins</span> today!</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
              {collections.map(item => (
                <div key={item.id} className="flex justify-between items-center py-3 border-b last:border-b-0">
                  <div>
                    <p className="font-medium text-foreground">{item.type}</p>
                    <p className="text-sm text-muted-foreground">{item.weight} • {item.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">+{item.coins}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                      item.status === 'verified' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );

  export default HistoryView;