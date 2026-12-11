# Prompt Canvas - Conversational Generative UI Workspace

> An AI-powered Next.js workspace where natural-language prompts dynamically orchestrate and stream interactive React components (charts, comparison matrices, and KPI grids) instead of plain text.

[Live Demo](https://prompt-canvas-eta.vercel.app/) 🚀

### Screenshots

<p align="center">
	<img src="public/render_chart.png" alt="Render Chart" width="400" height="350">
	<img src="public/render_comparison_table.png" alt="Render Comparison Table" width="400" height="350">
	<img src="public/render_kpi_grid.png" alt="Render KPI Grid" width="400" height="350">
</p>

### Architecture Highlights

- **Dynamic Tool-Based UI Routing:** Uses Vercel AI SDK's `streamText` and strict `Zod` schemas to let Gemini autonomously choose between `<ChartCard/>`, `<ComparisonTable/>`, and `<KPIGrid/>` based on conversational intent—no hardcoded keyword triggers.
- **Multi-Step Execution & Stream Lifecycle:** Configured with `stepCountIs(3)` so Gemini renders structured visual widgets first and streams an executive takeaway summary second, paired with `AbortController (stop())` stream cancellation on "New Chat" to prevent stale chunks from leaking across sessions.
- **Two-Way Interactive Follow-Ups:** Generates contextual follow-up prompt chips at the end of completed assistant turns `(isDoneStreaming && lastToolIndex)` so users can drill deeper with a single click.
- **Responsive & Accessible UX:** Collapsible desktop sidebar, mobile-first layout, custom react-markdown styling, skeleton placeholders, and accessible `role="alert"` error boundaries.

### System Architecture

```mermaid
flowchart TD
    A[User Prompt] --> B["useChat()"]
    B --> C["/api/chat (streamText + Zod Tool Schemas)"]
    C --> D[Gemini Tool Selection]
    D --> E[Typed UIMessage Parts]
    E --> F[Dynamic React Widget Tree]
```

### Tech Stack

- Next.js
- React
- Typescript
- Tailwind CSS
- Vercel AI SDK (ai, @ai-sdk/google)
- Zod
- Recharts
- react-markdown
- Lucide icons

### Quickstart Steps

1. git clone https://github.com/SivaKrishna6745/prompt-canvas.git
2. npm install
3. create .env.local and add your Gemini API key as `GOOGLE_GENERATIVE_AI_API_KEY=your_key_here`
4. npm run dev
5. open http://localhost:3000

#### Demo prompts

| Prompt | Triggered UI Component |
| --- | --- |
| Give the usage trend of ReactJS and NextJS over the period of last 5 years | renderChart |
| Compare ReactJS vs NextJS | renderComparisonTable |
| Give me Q4 SaaS executive KPIs | renderKPIGrid |
