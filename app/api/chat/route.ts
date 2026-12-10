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
        model: google('gemini-3.5-flash'),
        system: "You are a financial and data analytics assistant. Use your UI rendering tools when visual or structured formats improve clarity, generating realistic illustrative data when exact figures aren't provided. After calling a render tool, provide only a brief 1-2 sentence commentary—do not duplicate the chart or table data in markdown.",
        messages: await convertToModelMessages(messages),
        tools: {
            renderChart: tool({
                description:
                    'Render an interactive bar chart. Use ONLY for numeric metrics, financial figures, time-series trends, or quantitative breakdowns.',
                inputSchema: z.object({
                    title: z.string().describe('Title of the chart'),
                    summary: z.string().describe('A brief 1-sentence takeaway insight'),
                    data: z.array(
                        z.object({
                            label: z.string().describe('Category or time period, e.g., Q1, Jan, Cloud'),
                            value: z.number().describe('Numeric value for the bar'),
                        }),
                    ),
					followups: z.array(z.string()).max(3).describe('2 to 3 short, actionable follow-up questions the user might ask next based on this data'),
                }),
                execute: async (params) => params,
            }),
            renderComparisonTable: tool({
				description:
				'Render a structured side-by-side comparison table. Use ONLY for qualitative or feature-by-feature comparisons between technologies, concepts, or options.',
                inputSchema: z.object({
                    title: z.string().describe('Title of the comparison'),
                    summary: z.string().describe('Brief 1-sentence takeaway insight'),
                    columns: z
					.array(z.string())
					.describe('Table column headers, e.g., ["Feature", "Gen AI", "Agentic AI"]'),
                    rows: z
					.array(z.array(z.string())).min(3)
					.describe(
						'At least 3 comparison table rows matching the exact length of columns, e.g., [["Autonomy", "Reactive", "Goal-driven"]]',
					),
					followups: z.array(z.string()).max(3).describe('2 to 3 short, actionable follow-up questions the user might ask next based on this data'),
                }),
                execute: async (params) => params,
            }),
            renderKPIGrid: tool({
                description:
                    'Render a grid of 3 to 4 executive KPI metric cards with current values, percentage changes, and trend direction for high-level summaries or health checks',
                inputSchema: z.object({
                    title: z.string().describe('Title of the grid'),
                    summary: z.string().describe('Brief 1-sentence takeaway insight'),
                    metrics: z.array(
                        z.object({
                            label: z.string(),
                            value: z.string(),
                            change: z.string(),
                            trend: z.enum(['up', 'down', 'neutral']),
                        }),
                    ),
					followups: z.array(z.string()).max(3).describe('2 to 3 short, actionable follow-up questions the user might ask next based on this data'),
                }),
                execute: async (params) => params,
            }),
            // google_search: google.tools.googleSearch({}),
        },
        providerOptions: { google: { thinkingConfig: { thinkingLevel: 'low' } } },
        stopWhen: stepCountIs(3),
        onError({ error }) {
            console.error('Stream error:', error); // Logs the actual cause in your terminal
        },
    });

    return createUIMessageStreamResponse({
        stream: toUIMessageStream({ stream: result.stream }),
    });
}
