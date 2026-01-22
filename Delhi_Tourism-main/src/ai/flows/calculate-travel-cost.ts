'use server';
/**
 * @fileOverview An AI agent that calculates estimated travel costs between two points in Delhi
 * and suggests nearby attractions.
 *
 * - calculateTravelCost - A function that handles the travel cost calculation.
 * - CalculateTravelCostInput - The input type for the calculateTravelCost function.
 * - CalculateTravelCostOutput - The return type for the calculateTravelCost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateTravelCostInputSchema = z.object({
  startDestination: z.string().describe('The starting point for the travel calculation in Delhi.'),
  endDestination: z.string().describe('The ending point for the travel calculation in Delhi.'),
});
export type CalculateTravelCostInput = z.infer<typeof CalculateTravelCostInputSchema>;

const CalculateTravelCostOutputSchema = z.object({
  metroFare: z.string().describe('Estimated cost for traveling by Delhi Metro. Should be a price range in INR (e.g., "₹40 - ₹60").'),
  metroLine: z.string().describe('Suggested metro line(s) to take for the journey, including any interchanges. E.g., "Take the Yellow Line towards HUDA City Centre, interchange at Rajiv Chowk for the Blue Line towards Dwarka Sector 21."'),
  busFare: z.string().describe('Estimated cost for traveling by DTC Bus. Should be a price range in INR (e.g., "₹10 - ₹25").'),
  olaFare: z.string().describe('Estimated cost for an Ola cab (or similar ride-hailing). Should be a price range in INR (e.g., "₹250 - ₹350").'),
  uberFare: z.string().describe('Estimated cost for an Uber cab (or similar ride-hailing). Should be a price range in INR (e.g., "₹260 - ₹360").'),
  nearbyAttractions: z.array(z.string()).describe('A list of 3-4 popular tourist attractions near the end destination.'),
});
export type CalculateTravelCostOutput = z.infer<typeof CalculateTravelCostOutputSchema>;


export async function calculateTravelCost(input: CalculateTravelCostInput): Promise<CalculateTravelCostOutput> {
  return calculateTravelCostFlow(input);
}

const calculateTravelCostPrompt = ai.definePrompt({
  name: 'calculateTravelCostPrompt',
  input: {schema: CalculateTravelCostInputSchema},
  output: {schema: CalculateTravelCostOutputSchema},
  prompt: `You are a Delhi travel expert AI. A user wants to travel from "{{startDestination}}" to "{{endDestination}}".

  Provide the estimated travel costs for the following modes of transport in Indian Rupees (INR). Give a realistic price range for each.
  - Delhi Metro
  - DTC Bus
  - Ola (Ride-hailing)
  - Uber (Ride-hailing)

  Also provide the suggested Delhi Metro line(s) to take, including any necessary interchanges.

  Finally, list 3-4 popular tourist attractions near "{{endDestination}}".
`,
});

const calculateTravelCostFlow = ai.defineFlow(
  {
    name: 'calculateTravelCostFlow',
    inputSchema: CalculateTravelCostInputSchema,
    outputSchema: CalculateTravelCostOutputSchema,
  },
  async input => {
    const {output} = await calculateTravelCostPrompt(input);
    return output!;
  }
);
