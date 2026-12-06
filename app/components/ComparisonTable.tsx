import React from 'react';
import { ComparisonTableProps } from '../types/tools';

const ComparisonTable = ({ title, summary, columns, rows }: ComparisonTableProps) => {
    return (
        <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-6 shadow-xl">
            <div className="text-lg font-semibold text-white">{title}</div>
            <div className="text-sm text-slate-400 mt-1 mb-4">{summary}</div>
            <div className="overflow-x-auto rounded-lg border border-slate-700">
                <table className="w-full border-collapse">
                    <thead className="bg-slate-800/80 text-left text-xs font-semibold uppercase tracking-wider text-slate-300 px-4 py-3">
                        <tr>
                            {columns.map((col, index) => (
                                <th key={index} className="px-4 py-2 text-slate-200">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, idx) => (
                            <tr key={idx} className="border-t border-slate-800 hover:bg-slate-800/40">
                                {row.map((cell, index) => (
                                    <td
                                        key={index}
                                        className={`px-4 py-3 text-sm ${index === 0 ? 'font-medium text-white' : 'text-slate-200'}`}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ComparisonTable;
