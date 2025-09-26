'use client';

import { TrendingUp } from 'lucide-react';
import { Line, LineChart, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { mockWaterData } from '@/lib/mock-data';

const chartConfig = {
  liters: {
    label: 'Water (L)',
    color: 'hsl(var(--chart-5))',
  },
} satisfies ChartConfig;

export function WaterChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Daily Water Intake</CardTitle>
        <CardDescription>Your water intake for the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <LineChart
            accessibilityLayer
            data={mockWaterData}
            margin={{
              left: 12,
              right: 12,
              top: 10,
            }}
          >
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
            />
            <YAxis
              tickFormatter={(value) => `${value}L`}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="liters"
              type="natural"
              stroke="var(--color-liters)"
              strokeWidth={3}
              dot={{
                fill: 'var(--color-liters)',
                r: 5,
              }}
              activeDot={{
                r: 7,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
       <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              Trending up this week <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              You are drinking more water than last week.
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
