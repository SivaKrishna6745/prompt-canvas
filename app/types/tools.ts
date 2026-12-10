type Data = {
    label: string;
    value: number;
};

export type Trend = 'up' | 'down' | 'neutral';

type Metric = {
    label: string;
    value: string;
    change: string;
    trend: Trend;
};

export interface ChartCardProps {
    title: string;
    summary: string;
    data: Data[];
	followups?: string[];
}

export interface ComparisonTableProps {
	title: string;
    summary: string;
    columns: string[];
    rows: string[][];
	followups?: string[];
}

export interface KPIGridProps {
	title: string;
    summary: string;
    metrics: Metric[];
	followups?: string[];
}
