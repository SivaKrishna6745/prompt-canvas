import { Sparkles } from 'lucide-react';
import React from 'react';

interface FollowUpChipsProps {
	followUps: string[];
	onSelect: (prompt: string) => void;
}

const FollowUpChips = ({ followUps, onSelect }: FollowUpChipsProps) => {
	if (!followUps?.length) return null;

	return (
		<div className="border-t border-slate-800/80 pt-4 mt-5">
			<div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
			Explore further
			<Sparkles className="w-3.5 h-3.5 text-blue-400"/>
			</div>
			<div className="flex flex-wrap gap-2 mt-2.5">
				{followUps.map((followUpPill, index) => (
					<button
					key={index}
					type="button"
						onClick={() => onSelect(followUpPill)}
						className="bg-slate-800/80 hover:bg-blue-600/20 hover:border-blue-500/50 border border-slate-700/70 text-xs text-slate-300 hover:text-blue-200 px-3 py-1.5 rounded-full transition cursor-pointer"
					>
						{followUpPill}
					</button>
				))}
			</div>
		</div>
	);
};

export default FollowUpChips;
