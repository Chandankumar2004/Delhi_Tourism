'use server';
/**
 * @fileOverview An AI agent that generates a basic itinerary for a trip to Delhi based on the specified duration.
 *
 * - generateBasicItinerary - A function that generates a basic itinerary for a trip to Delhi.
 * - GenerateBasicItineraryInput - The input type for the generateBasicItinerary function.
 * - GenerateBasicItineraryOutput - The return type for the generateBasicItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBasicItineraryInputSchema = z.object({
  duration: z
    .number()
    .describe('The duration of the trip to Delhi in days.')
    .min(1)
    .max(7),
});
export type GenerateBasicItineraryInput = z.infer<typeof GenerateBasicItineraryInputSchema>;

const GenerateBasicItineraryOutputSchema = z.object({
  itinerary: z
    .string()
    .describe('A basic itinerary for a trip to Delhi, including references to available information on the website.'),
});
export type GenerateBasicItineraryOutput = z.infer<typeof GenerateBasicItineraryOutputSchema>;

export async function generateBasicItinerary(input: GenerateBasicItineraryInput): Promise<GenerateBasicItineraryOutput> {
  return generateBasicItineraryFlow(input);
}

const generateBasicItineraryPrompt = ai.definePrompt({
  name: 'generateBasicItineraryPrompt',
  input: {schema: GenerateBasicItineraryInputSchema},
  output: {schema: GenerateBasicItineraryOutputSchema},
  prompt: `You are an AI travel assistant specializing in creating basic itineraries for Delhi.

  Based on the duration of the trip ({{duration}} days), generate a concise itinerary that includes:
  - Major tourist spots (India Gate, Qutub Minar, etc.)
  - Culinary experiences (street food, famous dining locations)
  - Cultural and heritage sites (museums, historical places)
  - Shopping destinations (Chandni Chowk, Connaught Place)

  The itinerary should include references to available information on the website where possible.  The itinerary should contain realistic suggestions for the time available.  Don't overload any day with too many things to do.
`,
});

const generateBasicItineraryFlow = ai.defineFlow(
  {
    name: 'generateBasicItineraryFlow',
    inputSchema: GenerateBasicItineraryInputSchema,
    outputSchema: GenerateBasicItineraryOutputSchema,
  },
  async input => {
    const {output} = await generateBasicItineraryPrompt(input);
    return output!;
  }
);
