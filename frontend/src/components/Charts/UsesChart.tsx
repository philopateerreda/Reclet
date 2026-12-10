import {
    CartesianGrid,
    Line,
    LineChart,
    Label,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import { Metric } from "../../types/MetricsTypes";

interface UsersChartProps {
    data: Metric[];
}

const UsesChart = ({ data }: UsersChartProps) => {
    return (
        <ResponsiveContainer width="100%" aspect={1.8}>
            <LineChart
                data={data}
                margin={{ top: 12, right: 20, left: 20, bottom: 24 }}
            >
                <CartesianGrid stroke="#2C2722" strokeDasharray="3 3" />
                <XAxis
                    dataKey="date"
                    stroke="#3A332D"
                    tick={{ fontSize: 11, fill: "#ABA093" }}
                    tickFormatter={(date: string) =>
                        `${parseInt(date.split("-")[1], 10)}/${parseInt(
                            date.split("-")[2],
                            10
                        )}/${date.split("-")[0].slice(-2)}`
                    }
                    interval="preserveStartEnd"
                    minTickGap={50}
                >
                    <Label
                        value="Date"
                        offset={-10}
                        position="insideBottom"
                        fill="#786E64"
                        fontSize={11}
                    />
                </XAxis>
                <YAxis
                    stroke="#3A332D"
                    tick={{ fontSize: 11, fill: "#ABA093" }}
                    domain={[
                        (dataMin: number) => Math.floor(dataMin / 1000) * 1000,
                        (dataMax: number) => Math.ceil(dataMax / 1000) * 1000,
                    ]}
                >
                    <Label
                        value="Uses"
                        offset={4}
                        position="insideLeft"
                        angle={-90}
                        fill="#786E64"
                        fontSize={11}
                    />
                </YAxis>
                <Tooltip
                    contentStyle={{
                        backgroundColor: "#1C1917",
                        border: "1px solid #3D3630",
                        borderRadius: "10px",
                        color: "#F3EDE4",
                        fontSize: "12px",
                    }}
                    labelStyle={{ color: "#ABA093" }}
                />
                <Line
                    type="monotone"
                    dataKey="total_uses"
                    name="Total Uses"
                    stroke="#E6B35A"
                    strokeWidth={2.2}
                    dot={false}
                />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default UsesChart;
