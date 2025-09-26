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
import { mockWorkData } from '@/lib/mock-data';

const chartConfig = {
  hours: {
    label: 'Work (hours)',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

export function WorkChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Weekly Work</CardTitle>
        <CardDescription>Your work hours for the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <BarChart accessibilityLayer data={mockWorkData}>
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
