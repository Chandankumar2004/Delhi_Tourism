'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-basic-itinerary.ts';
import '@/ai/flows/generate-monthly-advice.ts';
import '@/ai/flows/calculate-travel-cost.ts';
