type Data = {
    label: string;
    value: number;
};

export interface ChartCardProps {
    title: string;
    summary: string;
    data: Data[];
}
