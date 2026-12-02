
import React from 'react';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';

function DashboardChart({
                            data = [],
                            dataKey = 'value',
                            xKey = 'name',
                            title
                        }) {
    if (!data.length) {
        return (
            <div className="empty-chart-state">
                <p className="text-muted mb-0">
                    No chart data available.
                </p>
            </div>
        );
    }

    return (
        <div className="dashboard-chart">
            {title && <h6 className="mb-3">{title}</h6>}

            <ResponsiveContainer width="100%" height={320}>
                <BarChart
                    data={data}
                    margin={{
                        top: 10,
                        right: 20,
                        left: 0,
                        bottom: 10
                    }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                    />

                    <XAxis
                        dataKey={xKey}
                        tick={{ fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        allowDecimals={false}
                        tick={{ fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <Tooltip />

                    <Legend />

                    <Bar
                        dataKey={dataKey}
                        name="Quantity"
                        fill="#4169e1"
                        radius={[6, 6, 0, 0]}
                        barSize={45}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default DashboardChart;
