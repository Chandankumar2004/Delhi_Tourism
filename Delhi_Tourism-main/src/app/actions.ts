'use server';

import { generateBasicItinerary } from '@/ai/flows/generate-basic-itinerary';
import { generateMonthlyAdvice } from '@/ai/flows/generate-monthly-advice';
import { calculateTravelCost } from '@/ai/flows/calculate-travel-cost';

export async function getAiItinerary(duration: number) {
  if (duration < 1 || duration > 7) {
    return { success: false, error: 'Please enter a duration between 1 and 7 days.' };
  }
  try {
    const result = await generateBasicItinerary({ duration });
    if (!result.itinerary) {
      throw new Error("AI did not return an itinerary.");
    }
    return { success: true, itinerary: result.itinerary };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate itinerary. The AI model may be temporarily unavailable. Please try again later.' };
  }
}

export async function getMonthlyAdvice(month: string) {
  try {
    const result = await generateMonthlyAdvice({ month });
    if (!result.advice) {
      throw new Error("AI did not return any advice.");
    }
    return { success: true, advice: result.advice };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate advice. The AI model may be temporarily unavailable. Please try again later.' };
  }
}

export async function getTravelCost(startDestination: string, endDestination: string) {
    if (!startDestination || !endDestination) {
        return { success: false, error: 'Please enter both a start and end destination.' };
    }
    try {
        const result = await calculateTravelCost({ startDestination, endDestination });
        return { success: true, costs: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to calculate travel costs. The AI model may be temporarily unavailable. Please try again later.' };
    }
}
