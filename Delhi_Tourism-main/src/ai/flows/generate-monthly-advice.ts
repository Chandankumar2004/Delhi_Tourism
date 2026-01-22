'use server';
/**
 * @fileOverview An AI agent that provides travel advice for visiting Delhi based on the selected month.
 *
 * - generateMonthlyAdvice - A function that provides travel advice for visiting Delhi.
 * - GenerateMonthlyAdviceInput - The input type for the generateMonthlyAdvice function.
 * - GenerateMonthlyAdviceOutput - The return type for the generateMonthlyAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMonthlyAdviceInputSchema = z.object({
  month: z.string().describe('The month for which to generate travel advice for Delhi.'),
});
export type GenerateMonthlyAdviceInput = z.infer<typeof GenerateMonthlyAdviceInputSchema>;

const GenerateMonthlyAdviceOutputSchema = z.object({
  advice: z
    .string()
    .describe('Travel advice for visiting Delhi in the specified month, presented as 4-5 bullet points.'),
});
export type GenerateMonthlyAdviceOutput = z.infer<typeof GenerateMonthlyAdviceOutputSchema>;

export async function generateMonthlyAdvice(input: GenerateMonthlyAdviceInput): Promise<GenerateMonthlyAdviceOutput> {
  return generateMonthlyAdviceFlow(input);
}

const generateMonthlyAdvicePrompt = ai.definePrompt({
  name: 'generateMonthlyAdvicePrompt',
  input: {schema: GenerateMonthlyAdviceInputSchema},
  output: {schema: GenerateMonthlyAdviceOutputSchema},
  prompt: `You are an AI travel assistant specializing in Delhi.

  Provide travel advice for visiting Delhi in {{month}}. The advice should be concise and formatted as a list of 4 to 5 bullet points.

  Consider the following aspects in your advice:
  - Weather conditions (e.g., temperature, humidity, rain).
  - Key festivals or events happening during that month.
  - Recommended clothing and what to pack.
  - Potential pros and cons of visiting in that month.
  - Use '*' for bullet points.
`,
});

const generateMonthlyAdviceFlow = ai.defineFlow(
  {
    name: 'generateMonthlyAdviceFlow',
    inputSchema: GenerateMonthlyAdviceInputSchema,
    outputSchema: GenerateMonthlyAdviceOutputSchema,
  },
  async input => {
    const {output} = await generateMonthlyAdvicePrompt(input);
    return output!;
  }
);
