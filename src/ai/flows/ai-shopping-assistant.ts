'use server';

/**
 * @fileOverview Provides an AI shopping assistant chatbot flow.
 *
 * - aiShoppingAssistant - A function that handles the AI shopping assistant process.
 * - AiShoppingAssistantInput - The input type for the aiShoppingAssistant function.
 * - AiShoppingAssistantOutput - The return type for the aiShoppingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiShoppingAssistantInputSchema = z.object({
  query: z.string().describe('The user query about the product.'),
});
export type AiShoppingAssistantInput = z.infer<typeof AiShoppingAssistantInputSchema>;

const AiShoppingAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer from the AI shopping assistant chatbot.'),
});
export type AiShoppingAssistantOutput = z.infer<typeof AiShoppingAssistantOutputSchema>;

export async function aiShoppingAssistant(input: AiShoppingAssistantInput): Promise<AiShoppingAssistantOutput> {
  return aiShoppingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiShoppingAssistantPrompt',
  input: {schema: AiShoppingAssistantInputSchema},
  output: {schema: AiShoppingAssistantOutputSchema},
  prompt: `You are an AI shopping assistant chatbot. Your goal is to answer questions about products to help customers make informed purchasing decisions.

  User Query: {{{query}}}
  `,
});

const aiShoppingAssistantFlow = ai.defineFlow(
  {
    name: 'aiShoppingAssistantFlow',
    inputSchema: AiShoppingAssistantInputSchema,
    outputSchema: AiShoppingAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
