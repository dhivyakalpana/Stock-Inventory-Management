import React from 'react';
import './ReportChart.css';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';

function ReportChart({
                         title,
                         data = [],
                         type = 'bar',
                         dataKey = 'value',
                         nameKey = 'name'
                     }) {
    const chartColors = [
        '#4169e1',
        '#16a34a',
        '#f59e0b',
        '#ef4444',
        '#8b5cf6',
        '#06b6d4'
    ];

    if (!data.length) {
        return (
            <div className="report-chart-card">
                <h5>{title}</h5>
                <div className="empty-chart-state">
                    <p className="text-muted mb-0">
                        No chart data available.
                    </p>
                </div>
            </div>
        );
    }

    const renderChart = () => {
        switch (type) {
            case 'line':
                return (
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey={nameKey} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey={dataKey}
                            stroke="#4169e1"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                        />
                    </LineChart>
                );

            case 'pie':
                return (
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey={dataKey}
                            nameKey={nameKey}
                            cx="50%"
                            cy="50%"
                            outerRadius={110}
                            label
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`${entry[nameKey] ?? 'item'}-${index}`}
                                    fill={chartColors[index % chartColors.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                );

            default:
                return (
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey={nameKey} />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                            dataKey={dataKey}
                            fill="#4169e1"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                );
        }
    };

    return (
        <div className="report-chart-card">
            <h5>{title}</h5>

            <ResponsiveContainer width="100%" height={320}>
                {renderChart()}
            </ResponsiveContainer>
        </div>
    );
}

export default ReportChart;
