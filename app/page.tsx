'use client';

import { UIMessage, useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import ChartCard from './components/ChartCard';
import { ChartCardProps } from './types/tools';
import { SendHorizonal } from 'lucide-react';
import { UIDataTypes } from 'ai';
import Markdown from 'react-markdown';
import Header from './components/Header';

type myUIMessage = UIMessage<unknown, UIDataTypes, { renderChart: { input: ChartCardProps; output: ChartCardProps } }>;

const defaultPrompts = [
    { id: 1, text: 'Compare Q1 to Q4 cloud spend' },
    { id: 2, text: 'Monthly frontend engineering budget breakdown' },
    { id: 3, text: 'User signups growth Jan-Jun' },
];

export default function Home() {
    const { messages, sendMessage, status, setMessages } = useChat<myUIMessage>();
    const [inputMsg, setInputMsg] = useState('');
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        if (!inputMsg.trim() || status !== 'ready') return;

        sendMessage({ text: inputMsg });
        setInputMsg('');
    };

    return (
        <div className="flex">
            {/* header */}
            <Header onNewChat={() => setMessages([])} />

            {/* main */}
            <div className="max-w-4xl mx-auto min-h-screen flex flex-col justify-between p-6">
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
                        {messages.map((message) =>
                            message.parts.map((part, index) => {
                                switch (part.type) {
                                    case 'text':
                                        return (
                                            <div key={`${message.id}-${index}`}>
                                                {message.role === 'user' ? (
                                                    <div className="ml-auto max-w-md bg-blue-600 text-white rounded-br-sm px-4 py-3 p-2 rounded-2xl w-fit">
                                                        {part.text}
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
                                                        key={`${message.id}-${index}`}
                                                        className="animate-pulse bg-slate-900 border border-slate-800 rounded-2xl h-72 w-full"
                                                    ></div>
                                                );
                                            case 'output-available':
                                                return (
                                                    <div key={`${message.id}-${index}`}>
                                                        <ChartCard
                                                            title={part.output.title}
                                                            summary={part.output.summary}
                                                            data={part.output.data}
                                                        />
                                                    </div>
                                                );
                                            case 'output-error':
                                                return (
                                                    <div
                                                        key={`${message.id}-${index}`}
                                                        className="text-red-500 text-sm p-2"
                                                    >
                                                        Some error occurred, please try later
                                                    </div>
                                                );
                                        }
                                }
                            }),
                        )}
                        {status === 'submitted' && <div className="text-blue-400 text-md text-center">Thinking...</div>}
                        <div ref={bottomRef}></div>
                    </div>
                )}
                {/* form */}
                <form onSubmit={handleSubmit} className="flex gap-2 md:gap-4 justify-center items-center">
                    <div className="relative w-full">
                        <input
                            placeholder="Ask me anything..."
                            value={inputMsg}
                            onChange={(e) => setInputMsg(e.target.value)}
                            className="border border-gray-200 rounded-full px-3 py-4 text-white resize-none outline-none w-full"
                        />
                        <button
                            type="submit"
                            className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 ${status === 'streaming' ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} bg-blue-500 rounded-full hover:bg-blue-500/80 duration-200 transition-all`}
                            disabled={status !== 'ready'}
                        >
                            <SendHorizonal size={20} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
