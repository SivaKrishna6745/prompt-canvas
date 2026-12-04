'use client';

import { UIMessage, useChat } from '@ai-sdk/react';
import { useState } from 'react';
import ChartCard from './components/ChartCard';
import { ChartCardProps } from './types/tools';
import { SendHorizonal } from 'lucide-react';
import { UIDataTypes } from 'ai';

type myUIMessage = UIMessage<unknown, UIDataTypes, { renderChart: { input: ChartCardProps; output: ChartCardProps } }>;

const defaultPrompts = [
    { id: 1, text: 'Compare Q1 to Q4 cloud spend' },
    { id: 2, text: 'Monthly frontend engineering budget breakdown' },
    { id: 3, text: 'User signups growth Jan-Jun' },
];

export default function Home() {
    const { messages, sendMessage, status } = useChat<myUIMessage>();
    const [inputMsg, setInputMsg] = useState('');

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        if (!inputMsg.trim() || status !== 'ready') return;

        sendMessage({ text: inputMsg });
        setInputMsg('');
    };

    return (
        <div className="max-w-3xl mx-auto min-h-screen flex flex-col justify-between p-6">
            {/* messages */}

            {messages.length === 0 ? (
                <div className="flex flex-col gap-8">
                    <h2 className="text-2xl text-center font-semibold">Welcome to AI assistant</h2>
                    <div className="flex gap-4 flex-wrap">
                        {defaultPrompts.map((prompt) => (
                            <div
                                key={prompt.id}
                                className="bg-gray-800/70 px-5 py-2 rounded-full cursor-pointer whitespace-nowrap"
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
                                        <div
                                            key={`${message.id}-${index}`}
                                            className={`${message.role === 'user' ? 'ml-auto max-w-md bg-blue-600 text-white rounded-2xl rounded-br-sm px-4 py-3' : 'mr-auto max-w-2xl bg-slate-900 border border-slate-800 text-slate-200 rounded-2xl rounded-bl-sm px-4 py-3'} p-2 rounded-lg w-fit`}
                                        >
                                            {part.text}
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
                </div>
            )}

            {/* form */}
            <form onSubmit={handleSubmit} className="flex gap-4 justify-center items-center">
                <input
                    placeholder="Ask me anything..."
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    className="border border-gray-200 rounded-full px-3 py-2 text-white resize-none outline-none w-xl"
                />
                <button
                    type="submit"
                    className={`${status === 'streaming' ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} px-5 py-2 bg-blue-500 rounded-full hover:bg-blue-500/80 active:scale-98`}
                    disabled={status !== 'ready'}
                >
                    <SendHorizonal />
                </button>
            </form>
        </div>
    );
}
