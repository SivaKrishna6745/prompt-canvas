import React from 'react';
import { KPIGridProps, Trend } from '../types/tools';
import { type LucideIcon, TrendingDown, TrendingUp, Minus } from 'lucide-react';

const trendConfig: Record<Trend, { badgeClass: string; Icon: LucideIcon }> = {
    up: { badgeClass: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30', Icon: TrendingUp },
    down: { badgeClass: 'bg-rose-500/15 text-rose-400 border border-rose-500/30', Icon: TrendingDown },
    neutral: { badgeClass: 'bg-slate-500/15 text-slate-300 border border-slate-500/30', Icon: Minus },
};

const KPIGrid = ({ title, summary, metrics }: KPIGridProps) => {
    return (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="text-lg font-semibold text-white">{title}</div>
            <div className="text-sm text-slate-400 mt-1 mb-4">{summary}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {metrics.map((metric, index) => {
                    const { badgeClass, Icon } = trendConfig[metric.trend];

                    return (
                        <div key={index} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
                            <div className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                                {metric.label}
                            </div>
                            <div className="text-2xl font-bold text-white my-1">{metric.value}</div>
                            <div
                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}
                            >
                                <span>{metric.change}</span>
                                <Icon className="w-3.5 h-3.5" />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default KPIGrid;
