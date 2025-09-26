'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { getHealthRecommendations } from '@/ai/flows/ai-powered-health-recommendations';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Sparkles } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const recommendationsSchema = z.object({
  symptoms: z.string().min(3, 'Please describe your symptoms.'),
  moodChanges: z.string().optional(),
  sleepPatterns: z.string().optional(),
});

export function RecommendationsForm() {
  const [recommendations, setRecommendations] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof recommendationsSchema>>({
    resolver: zodResolver(recommendationsSchema),
    defaultValues: {
      symptoms: '',
      moodChanges: '',
      sleepPatterns: '',
    },
  });

  async function onSubmit(values: z.infer<typeof recommendationsSchema>) {
    setIsLoading(true);
    setRecommendations('');
    try {
      const result = await getHealthRecommendations({
        symptoms: values.symptoms.split(',').map(s => s.trim()),
        moodChanges: values.moodChanges?.split(',').map(s => s.trim()),
        sleepPatterns: values.sleepPatterns,
      });
      setRecommendations(result.recommendations);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error',
        description: 'Failed to get recommendations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">AI Health Recommendations</CardTitle>
        <CardDescription>
          Describe your current health status to receive general recommendations from our AI assistant. This is not medical advice.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="symptoms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Symptoms</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Headache, fatigue, bloating"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Separate symptoms with a comma.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="moodChanges"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mood Changes (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Irritable, anxious, feeling low"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Describe any recent changes in your mood.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sleepPatterns"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sleep Patterns (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Slept for 6 hours, woke up multiple times"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Describe your sleep from the last 24 hours.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             {isLoading && (
              <div className="space-y-2 pt-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            )}
            {recommendations && (
              <div className="pt-4">
                <h3 className="mb-2 font-headline text-lg font-semibold">Recommendations</h3>
                <div className="prose prose-sm max-w-none rounded-lg border bg-secondary/50 p-4 text-secondary-foreground">
                    <p>{recommendations}</p>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              <Sparkles className="mr-2 h-4 w-4" />
              {isLoading ? 'Getting Recommendations...' : 'Get Recommendations'}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
