'use server';
/**
 * @fileOverview AI-Powered Health Recommendations Flow.
 *
 * This file defines a Genkit flow that provides personalized health recommendations based on user-logged data.
 * - getHealthRecommendations - A function that takes user data and returns health recommendations.
 * - HealthRecommendationsInput - The input type for the getHealthRecommendations function.
 * - HealthRecommendationsOutput - The return type for the getHealthRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for health recommendations
const HealthRecommendationsInputSchema = z.object({
  symptoms: z
    .array(z.string())
    .describe('List of symptoms the user is experiencing.'),
  menstrualCycleData: z
    .string()
    .optional()
    .describe('User menstrual cycle data, if available'),
  moodChanges: z
    .array(z.string())
    .optional()
    .describe('List of mood changes experienced by the user.'),
  sleepPatterns: z
    .string()
    .optional()
    .describe('Description of the user sleep patterns.'),
});
export type HealthRecommendationsInput = z.infer<
  typeof HealthRecommendationsInputSchema
>;

// Define the output schema for health recommendations
const HealthRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('AI-generated health recommendations based on user data.'),
});
export type HealthRecommendationsOutput = z.infer<
  typeof HealthRecommendationsOutputSchema
>;

// Define the tool to fetch recommendations
const getHealthRecommendationsTool = ai.defineTool({
  name: 'getHealthRecommendations',
  description: 'Provides general health recommendations based on user-logged data.',
  inputSchema: HealthRecommendationsInputSchema,
  outputSchema: HealthRecommendationsOutputSchema,
},
async (input) => {
  // This can call any typescript function.
  // Return the health recommendations

  return await healthRecommendationsFlow(input);
})

// Define the prompt for generating health recommendations
const healthRecommendationsPrompt = ai.definePrompt({
  name: 'healthRecommendationsPrompt',
  input: {schema: HealthRecommendationsInputSchema},
  output: {schema: HealthRecommendationsOutputSchema},
  prompt: `You are a helpful AI assistant providing general health recommendations.

  Based on the user's logged data, provide personalized health recommendations and information.

  Symptoms: {{#if symptoms}}{{#each symptoms}}- {{{this}}}
  {{/each}}{{else}}No symptoms logged.{{/if}}
  Menstrual Cycle Data: {{#if menstrualCycleData}}{{{menstrualCycleData}}}{{else}}No menstrual cycle data provided.{{/if}}
  Mood Changes: {{#if moodChanges}}{{#each moodChanges}}- {{{this}}}
  {{/each}}{{else}}No mood changes logged.{{/if}}
  Sleep Patterns: {{#if sleepPatterns}}{{{sleepPatterns}}}{{else}}No sleep patterns logged.{{/if}}

  Provide general health recommendations:
  `, // Updated prompt to use Handlebars syntax correctly
});

// Define the Genkit flow for health recommendations
const healthRecommendationsFlow = ai.defineFlow(
  {
    name: 'healthRecommendationsFlow',
    inputSchema: HealthRecommendationsInputSchema,
    outputSchema: HealthRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await healthRecommendationsPrompt(input);
    return output!;
  }
);

/**
 * Asynchronously retrieves health recommendations based on user input.
 * @param input - The HealthRecommendationsInput object containing user data.
 * @returns A Promise that resolves to a HealthRecommendationsOutput object.
 */
export async function getHealthRecommendations(
  input: HealthRecommendationsInput
): Promise<HealthRecommendationsOutput> {
  return healthRecommendationsFlow(input);
}
