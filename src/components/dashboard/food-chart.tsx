'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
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
  type ChartConfig,
} from '@/components/ui/chart';
import { mockFoodData } from '@/lib/mock-data';

const chartConfig = {
  minutes: {
    label: 'Meal Time (min)',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export function FoodChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Weekly Meal Duration</CardTitle>
        <CardDescription>Your time spent on meals for the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <BarChart accessibilityLayer data={mockFoodData}>
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickFormatter={(value) => `${value}m`}
              />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Bar
              dataKey="minutes"
              fill="var(--color-minutes)"
              radius={8}
              barSize={30}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
