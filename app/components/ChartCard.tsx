'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCardProps } from '../types/tools';

const ChartCard = ({ title, summary, data }: ChartCardProps) => {
    return (
        <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-6 shadow-xl">
            <div className="text-lg font-semibold text-white">{title}</div>
            <div className="text-sm text-slate-400 mt-1 mb-4">{summary}</div>
            <div className="h-72 w-full">
                <ResponsiveContainer height="100%" width="100%">
                    <BarChart data={data}>
                        <CartesianGrid />
                        <XAxis dataKey="label" />
                        <YAxis width="auto" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                        />
                        <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ChartCard;
