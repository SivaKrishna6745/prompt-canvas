type Data = {
    label: string;
    value: number;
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
