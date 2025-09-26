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
import { mockSleepData } from '@/lib/mock-data';

const chartConfig = {
  hours: {
    label: 'Sleep (hours)',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function SleepChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Weekly Sleep</CardTitle>
        <CardDescription>Your sleep duration for the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <BarChart accessibilityLayer data={mockSleepData}>
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickFormatter={(value) => `${value}h`}
              />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Bar
              dataKey="hours"
              fill="var(--color-hours)"
              radius={8}
              barSize={30}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
