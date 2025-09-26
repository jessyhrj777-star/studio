'use client';

import * as React from 'react';
import { generatePersonalizedInsights } from '@/ai/flows/personalized-health-insights';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Sparkles } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const exampleData = `July 1: Started period. Mild cramps, feeling tired. Mood: Irritable. Slept 6 hours. Water intake: 1.5L. Food: Had 3 meals.
July 2: Heavy flow. More intense cramps. Mood: Sad. Slept 5.5 hours, woke up a few times. Water intake: 1.2L. Food: Had 2 meals.
July 3: Flow lightening. Cramps subsided. Mood: Neutral. Slept 7 hours. Water intake: 2L. Food: Had 3 meals.
...
July 14: Ovulation. High energy. Mood: Happy, confident. Slept 8 hours. Water intake: 2.5L. Food: Had 3 meals and a snack.
...
July 25: PMS symptoms starting. Bloating, breast tenderness. Mood: Anxious. Slept 6.5 hours. Craving sweets. Water intake: 1.8L. Food: Had 3 meals.`;

export function InsightsGenerator() {
  const [symptomData, setSymptomData] = React.useState(exampleData);
  const [insights, setInsights] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setInsights('');
    try {
      const result = await generatePersonalizedInsights({ symptomData });
      setInsights(result.insights);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to generate insights. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Personalized Insights</CardTitle>
        <CardDescription>
          Enter your tracked data below to get AI-powered insights into your health patterns.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Enter your symptom data here..."
          value={symptomData}
          onChange={(e) => setSymptomData(e.target.value)}
          rows={8}
          className="font-body"
        />
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {insights && (
          <div className="prose prose-sm max-w-none rounded-lg border bg-secondary/50 p-4 text-secondary-foreground">
            <p>{insights}</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerate} disabled={isLoading}>
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? 'Generating...' : 'Generate Insights'}
        </Button>
      </CardFooter>
    </Card>
  );
}
