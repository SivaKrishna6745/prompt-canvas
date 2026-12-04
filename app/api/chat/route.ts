import { google } from '@ai-sdk/google';
import {
    convertToModelMessages,
    createUIMessageStreamResponse,
    stepCountIs,
    streamText,
    tool,
    toUIMessageStream,
} from 'ai';
import { z } from 'zod';

export async function POST(req: Request) {
    const { messages } = await req.json();

    const result = streamText({
        model: google('gemini-3.5-flash-lite'),
        system: 'You are a financial and data analytics assistant. Whenever the user asks for comparisons, trends, or breakdowns, always call the renderChart tool with realistic data.',
        messages: await convertToModelMessages(messages),
        tools: {
            renderChart: tool({
                description: 'Render an interactive bar chart for financial or metric comparisons.',
                inputSchema: z.object({
                    title: z.string().describe('Title of the chart'),
                    summary: z.string().describe('A brief 1-sentence takeaway insight'),
                    data: z.array(
                        z.object({
                            label: z.string().describe('Category or time period, e.g., Q1, Jan, Cloud'),
                            value: z.number().describe('Numeric value for the bar'),
                        }),
                    ),
                }),
                execute: async (params) => {
                    return params;
                },
            }),
        },
        stopWhen: stepCountIs(3),
        onError({ error }) {
            console.error('Stream error:', error); // Logs the actual cause in your terminal
        },
    });

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({ stream: result.stream }),
    });
}
