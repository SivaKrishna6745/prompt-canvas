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
}

export interface ComparisonTableProps {
    title: string;
    summary: string;
    columns: string[];
    rows: string[][];
}

export interface KPIGridProps {
    title: string;
    summary: string;
    metrics: Metric[];
}
