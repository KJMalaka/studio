'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { EsgMetric, WasteData } from '@/lib/types';

const esgMetrics: EsgMetric[] = [
  {
    title: 'Total Waste Processed',
    value: '1,234.5 tons',
    change: '+15.2% this month',
  },
  {
    title: 'CO₂ Emissions Saved',
    value: '876 tons',
    change: '+12.1% this month',
  },
  {
    title: 'UbuCoin Distributed',
    value: '2,456,789 UBU',
    change: 'Valued at $24,567',
  },
  {
    title: 'Community Members Active',
    value: '5,210',
    change: '+201 new members',
  },
];

const chartData: WasteData[] = [
    { month: 'January', plastic: 186, paper: 80, glass: 50 },
    { month: 'February', plastic: 305, paper: 200, glass: 120 },
    { month: 'March', plastic: 237, paper: 120, glass: 90 },
    { month: 'April', plastic: 273, paper: 190, glass: 130 },
    { month: 'May', plastic: 209, paper: 130, glass: 100 },
    { month: 'June', plastic: 214, paper: 140, glass: 110 },
];

const chartConfig = {
    plastic: { label: 'Plastic', color: 'hsl(var(--chart-1))' },
    paper: { label: 'Paper', color: 'hsl(var(--chart-2))' },
    glass: { label: 'Glass', color: 'hsl(var(--primary))' },
};


export default function CorporateDashboard() {
  return (
    <div className="grid gap-6">
      <h2 className="font-headline text-3xl font-semibold">
        Corporate ESG Dashboard
      </h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {esgMetrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader>
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Waste Collection Trends</CardTitle>
          <CardDescription>Monthly waste collection data by material.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[350px] w-full">
            <BarChart data={chartData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Bar dataKey="plastic" fill="var(--color-plastic)" radius={4} />
              <Bar dataKey="paper" fill="var(--color-paper)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
