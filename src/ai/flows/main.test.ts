import { describe, it, expect, vi } from 'vitest';
import { analyzeReviewSentiment } from './analyze-review-sentiment';
import { generateProductDescription } from './generate-product-description';
import { aiShoppingAssistant } from './ai-shopping-assistant';
import { ai } from '@/ai/genkit';

// Mock the AI model responses
vi.mock('@/ai/genkit', () => {
    const mockAi = {
        generate: vi.fn(),
        defineFlow: vi.fn((opts, impl) => impl),
        definePrompt: vi.fn().mockImplementation(() => async (input: any) => {
            if (input.reviewText === 'Great product!') {
                return { output: { sentiment: 'positive', confidence: 0.9, reason: 'Positive language used.' } };
            }
            if (input.prompt) {
                return { output: { description: `Description for ${input.prompt}` } };
            }
            if (input.query) {
                return { output: { answer: `Answer for ${input.query}` } };
            }
            return { output: {} };
        }),
    };
    return {
        ai: mockAi,
    };
});

describe('AI Flows', () => {

    describe('analyzeReviewSentiment', () => {
        it('should return a valid sentiment analysis for a positive review', async () => {
            const input = { reviewText: 'Great product!' };
            const result = await analyzeReviewSentiment(input);
            expect(result.sentiment).toBe('positive');
            expect(result.confidence).toBeGreaterThan(0);
            expect(result.reason).toBeDefined();
        });

        it('should handle empty review text gracefully', async () => {
            const input = { reviewText: '' };
            // Depending on model behavior, it might throw an error or return a neutral/error state.
            // Let's assume Zod validation catches this on the input schema if it's non-empty.
            // For this test, we'll assume the flow is called and the model provides a fallback.
            (ai.definePrompt as vi.Mock).mockImplementationOnce(() => async () => ({ output: { sentiment: 'neutral', confidence: 0.5, reason: 'Empty input.' } }))();
            const result = await analyzeReviewSentiment(input);
            expect(result.sentiment).toBe('neutral');
        });
    });

    describe('generateProductDescription', () => {
        it('should generate a product description from a prompt', async () => {
            const input = { prompt: 'a new red t-shirt' };
            const result = await generateProductDescription(input);
            expect(result.description).toBe('Description for a new red t-shirt');
        });

        it('should handle an empty prompt', async () => {
            const input = { prompt: '' };
            (ai.definePrompt as vi.Mock).mockImplementationOnce(() => async () => ({ output: { description: '' } }))();
            const result = await generateProductDescription(input);
            expect(result.description).toBe('');
        });
    });

    describe('aiShoppingAssistant', () => {
        it('should return an answer for a valid query', async () => {
            const input = { query: 'What is the warranty?' };
            const result = await aiShoppingAssistant(input);
            expect(result.answer).toBe('Answer for What is the warranty?');
        });

        it('should handle an empty query', async () => {
            const input = { query: '' };
             (ai.definePrompt as vi.Mock).mockImplementationOnce(() => async () => ({ output: { answer: 'Please provide a query.' } }))();
            const result = await aiShoppingAssistant(input);
            expect(result.answer).toBe('Please provide a query.');
        });
    });
});
