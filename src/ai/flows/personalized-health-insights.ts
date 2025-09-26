'use server';

/**
 * @fileOverview A personalized health insights AI agent.
 *
 * - generatePersonalizedInsights - A function that generates personalized health insights based on user data.
 * - PersonalizedInsightsInput - The input type for the generatePersonalizedInsights function.
 * - PersonalizedInsightsOutput - The return type for the generatePersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedInsightsInputSchema = z.object({
  symptomData: z.string().describe('A string containing the user\u2019s tracked symptom data, including menstrual cycle, mood changes, sleep patterns, and any other relevant health information.'),
});
export type PersonalizedInsightsInput = z.infer<typeof PersonalizedInsightsInputSchema>;

const PersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized health insights based on the user\u2019s tracked data, identifying trends and patterns in their health.'),
});
export type PersonalizedInsightsOutput = z.infer<typeof PersonalizedInsightsOutputSchema>;

export async function generatePersonalizedInsights(input: PersonalizedInsightsInput): Promise<PersonalizedInsightsOutput> {
  return personalizedHealthInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHealthInsightsPrompt',
  input: {schema: PersonalizedInsightsInputSchema},
  output: {schema: PersonalizedInsightsOutputSchema},
  prompt: `You are a health and wellness expert specializing in women's health.

You will analyze the provided symptom data and identify trends and patterns in the user's health.
Based on this analysis, you will provide personalized insights and recommendations to help the user make informed decisions about their health. Note that this should not be taken as medical advice.

Symptom Data: {{{symptomData}}}`,
});

const personalizedHealthInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedHealthInsightsFlow',
    inputSchema: PersonalizedInsightsInputSchema,
    outputSchema: PersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
