'use client';

import { UIMessage, useChat } from '@ai-sdk/react';
import React, { useEffect, useRef, useState } from 'react';
import ChartCard from './components/ChartCard';
import {
	ChartCardProps,
	ComparisonTableProps,
	KPIGridProps,
} from './types/tools';
import { Check, Copy, SendHorizonal, TriangleAlert } from 'lucide-react';
import { UIDataTypes } from 'ai';
import Markdown from 'react-markdown';
import Header from './components/Header';
import ComparisonTable from './components/ComparisonTable';
import KPIGrid from './components/KPIGrid';
import FollowUpChips from './components/FollowUpChips';

type myUIMessage = UIMessage<
	unknown,
	UIDataTypes,
	{
		renderChart: { input: ChartCardProps; output: ChartCardProps };
		renderComparisonTable: {
			input: ComparisonTableProps;
			output: ComparisonTableProps;
		};
		renderKPIGrid: { input: KPIGridProps; output: KPIGridProps };
	}
>;

const defaultPrompts = [
	{ id: 1, text: 'Compare Q1 to Q4 cloud spend' },
	{ id: 2, text: 'Monthly frontend engineering budget breakdown' },
	{ id: 3, text: 'User signups growth Jan-Jun' },
];

export default function Home() {
	const { messages, sendMessage, status, setMessages, stop, error, regenerate } =
		useChat<myUIMessage>();
	const isLoading = status === 'submitted' || status === 'streaming';
	const [inputMsg, setInputMsg] = useState('');
	const bottomRef = useRef<HTMLDivElement>(null);
	const [copiedId, setCopiedId] = useState<string | null>(null);
	const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages]);

	const handleSubmit = (e: React.SubmitEvent) => {
		e.preventDefault();

		if (!inputMsg.trim() || status !== 'ready') return;

		sendMessage({ text: inputMsg });
		setInputMsg('');
	};

	const handleNewChat = () => {
		stop();
		setMessages([]);
		setInputMsg('');
	};

	const handleCopy = (id: string, text: string) => {
		setCopiedId(id);
		navigator.clipboard.writeText(text);

		if (copyTimeoutRef.current) {
			clearTimeout(copyTimeoutRef.current);
		}

		copyTimeoutRef.current = setTimeout(() => {
			setCopiedId(null);
		}, 1000);
	}

	return (
		<div className="flex">
			{/* header */}
			<Header onNewChat={handleNewChat} />

			{/* main */}
			<div className="max-w-4xl w-full mx-auto min-h-screen flex flex-col justify-between p-6">
				{/* messages */}
				{messages.length === 0 ? (
					<div className="flex flex-col gap-8">
						<h2 className="text-3xl tracking-wider text-center font-semibold">
							Welcome to Prompt Canvas AI
						</h2>
						<div className="flex flex-col lg:flex-row gap-4 flex-wrap justify-center">
							{defaultPrompts.map((prompt) => (
								<div
									key={prompt.id}
									className="bg-gray-800/70 px-5 py-2 rounded-full cursor-pointer md:whitespace-nowrap"
									onClick={() => sendMessage({ text: prompt.text })}
								>
									{prompt.text}
								</div>
							))}
						</div>
					</div>
				) : (
					<div className="flex flex-col gap-4 flex-1 overflow-y-auto mb-6">
						{messages.map((message, msgIndex) => {
							const lastToolIndex = message.parts.findLastIndex(p => p.type.startsWith('tool-'));
							const isDoneStreaming = msgIndex < messages.length - 1 || status === 'ready';
							let followUps: string[] | undefined = [];

							const hasSuccessfulOrPendingTool = message.parts.some((p) =>
								p.type.startsWith('tool-') && 'state' in p &&(p.state === 'output-available' || p.state === 'input-streaming' || p.state === 'input-available')
							);

							return <React.Fragment key={`${message.id}-${msgIndex}`}>{message.parts.map((part, index) => {

								switch (part.type) {
									case 'text':
										return (
											<div key={`${message.id}-${index}-${index}`}>
												{message.role === 'user' ? (
													<div className="group ml-auto flex items-center gap-2 w-fit">
														{copiedId ? (
															<Check
																aria-label="Copied Prompt"
																className="opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
															/>
														) : (
															<Copy
																aria-label="Copy Prompt"
																className="opacity-0 cursor-pointer focus-visible:opacity-100 group-hover:opacity-100"
																onClick={() => handleCopy(message.id, part.text)}
															/>
														)}
														<div className="ml-auto max-w-md bg-blue-600 text-white rounded-br-sm px-4 py-3 p-2 rounded-2xl w-fit">
															{part.text}
														</div>
													</div>
												) : (
													<div className="mr-auto max-w-2xl bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-sm px-4 py-3 rounded-2xl w-fit">
														<Markdown
															components={{
																h3: ({ children }) => (
																	<h3 className="mb-2 text-lg font-semibold text-white leading-relaxed">
																		{children}
																	</h3>
																),
																h4: ({ children }) => (
																	<h4 className="mb-1 text-md font-semibold text-white leading-relaxed">
																		{children}
																	</h4>
																),
																p: ({ children }) => (
																	<p className="text-white mb-1 leading-relaxed">
																		{children}
																	</p>
																),
																ul: ({ children }) => (
																	<ul className="list-disc pl-5 space-y-1">
																		{children}
																	</ul>
																),
																li: ({ children }) => (
																	<li className="text-white leading-relaxed">
																		{children}
																	</li>
																),
																strong: ({ children }) => (
																	<strong className="font-bold text-white leading-relaxed">
																		{children}
																	</strong>
																),
																hr: () => <hr className="my-2" />,
															}}
														>
															{part.text}
														</Markdown>
													</div>
												)}
											</div>
										);
									case 'tool-renderChart':
										switch (part.state) {
											case 'input-streaming':
											case 'input-available':
												return (
													<div
														key={`${message.id}-${index}-${index}`}
														className="animate-pulse bg-slate-900 border border-slate-800 rounded-2xl h-72 w-full"
													></div>
												);
											case 'output-available':
												followUps = index === lastToolIndex ? part.output.followups : [];
												return (
													<div key={`${message.id}-${index}-${index}`}>
														<ChartCard
															title={part.output.title}
															summary={part.output.summary}
															data={part.output.data}
														/>
													</div>
												);
											case 'output-error':
												if (isDoneStreaming && hasSuccessfulOrPendingTool) return null;
												return (
													<div
														key={`${message.id}-${index}-${index}`}
														className="text-red-500 text-sm p-2"
													>
														Some error occurred, please try later
													</div>
												);
										}
									case 'tool-renderComparisonTable':
										switch (part.state) {
											case 'input-streaming':
											case 'input-available':
												return (
													<div
														key={`${message.id}-${index}-${index}`}
														className="animate-pulse bg-slate-900 border border-slate-800 rounded-2xl h-72 w-full"
													></div>
												);
											case 'output-available':
												followUps = index === lastToolIndex ? part.output.followups : [];
												return (
													<div key={`${message.id}-${index}-${index}`}>
														<ComparisonTable
															title={part.output.title}
															summary={part.output.summary}
															columns={part.output.columns}
															rows={part.output.rows}
														/>
													</div>
												);
											case 'output-error':
												if (isDoneStreaming && hasSuccessfulOrPendingTool) return null;
												return (
													<div
														key={`${message.id}-${index}-${index}`}
														className="text-red-500 text-sm p-2"
													>
														Some error occurred, please try later
													</div>
												);
										}
									case 'tool-renderKPIGrid':
										switch (part.state) {
											case 'input-streaming':
											case 'input-available':
												return (
													<div
														key={`${message.id}-${index}-${index}`}
														className="animate-pulse bg-slate-900 border border-slate-800 rounded-2xl h-72 w-full"
													></div>
												);
											case 'output-available':
												followUps = index === lastToolIndex ? part.output.followups : [];
												return (
													<div key={`${message.id}-${index}-${index}`}>
														<KPIGrid
															title={part.output.title}
															summary={part.output.summary}
															metrics={part.output.metrics}
														/>
													</div>
												);
											case 'output-error':
												if (isDoneStreaming && hasSuccessfulOrPendingTool) return null;
												return (
													<div
														key={`${message.id}-${index}-${index}`}
														className="text-red-500 text-sm p-2"
													>
														Some error occurred, please try later
													</div>
												);
										}
								}
							})}
							{isDoneStreaming && followUps.length  > 0 && <FollowUpChips followUps={followUps} onSelect={(prompt) => sendMessage({text: prompt})} />}
 							</React.Fragment>
						})}
						{status === 'submitted' && (
							<div className="text-blue-400 text-md text-center">
								Thinking...
							</div>
						)}
						<div ref={bottomRef}></div>
					</div>
				)}

				{/* error */}
				{error && (
					<div
						role="alert"
						className="mx-auto my-6 w-full max-w-3xl rounded-2xl border border-red-400/20 bg-zinc-900/90 px-4 py-3.5"
					>
						<div className="flex items-start gap-3">
							<div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
								<TriangleAlert className="size-4" aria-hidden="true" />
							</div>

							<div className="min-w-0 flex-1">
								<p className="text-sm font-medium text-zinc-100">
									Couldn&apos;t generate a response
								</p>
								<p className="mt-0.5 text-sm leading-relaxed text-zinc-400 wrap-break-word">
									{error.message ||
										'Something interrupted this turn. Try again.'}
								</p>

								{(error.name || error.message) && (
									<details className="mt-2 group">
										<summary className="cursor-pointer select-none text-xs text-zinc-500 hover:text-zinc-300">
											Technical details
										</summary>
										<pre className="mt-1.5 overflow-x-auto rounded-lg bg-zinc-950/80 px-3 py-2 font-mono text-xs text-red-300/90">
											{`${error.name || 'Error'}: ${error.message || 'Unknown error'}`}
										</pre>
									</details>
								)}
							</div>
							<button
								type="button"
								disabled={isLoading}
								onClick={() => regenerate()}
								className="bg-blue-600/20 border border-blue-600/50 px-5 py-2 rounded-md cursor-pointer hover:bg-blue-700/40 disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{isLoading ? 'Retrying...' : 'Retry'}
							</button>
						</div>
					</div>
				)}

				{/* form */}
				<form
					onSubmit={handleSubmit}
					className="flex gap-2 md:gap-4 justify-center items-center w-full"
				>
					<div className="relative w-full group">
						<input
							placeholder="Ask me anything..."
							value={inputMsg}
							onChange={(e) => setInputMsg(e.target.value)}
							className="w-full bg-zinc-900/90 backdrop-blur-md border border-zinc-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-full pl-6 pr-14 py-4 text-zinc-100 placeholder:text-zinc-400 shadow-lg outline-none transition-all duration-200"
						/>
						<button
							type="submit"
							disabled={status !== 'ready' || !inputMsg.trim()}
							className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-2.5 rounded-full flex items-center justify-center transition-all duration-200 ${
								status !== 'ready' || !inputMsg.trim()
									? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
									: 'bg-blue-600 text-white hover:bg-blue-500 active:scale-95 shadow-md shadow-blue-500/25 cursor-pointer'
							}`}
						>
							<SendHorizonal size={18} />
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
