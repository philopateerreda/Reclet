import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Label,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

import useIsScreenSm from "../../hooks/useIsScreenSm";

const COLORS = ["#E05A47", "#5BC489"];

interface ErasLineChartProps {
    data: Record<string, Record<number, number>>;
}

const ErasLineChart = ({ data }: ErasLineChartProps) => {
    const isScreenSm = useIsScreenSm();
    const users = Object.keys(data);

    const allEras = Array.from(
        new Set(users.flatMap((u) => Object.keys(data[u])))
    )
        .map(Number)
        .sort((a, b) => a - b);

    const chartData = allEras.map((era) => {
        const entry: Record<string, string | number | null> = {
            era: `${era}s`,
        };
        users.forEach((u) => {
            entry[u] = data[u][era] ?? null;
        });
        return entry;
    });

    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <h3 className="font-editorial text-xl text-[#F3EDE4]">
                    Era Trajectory
                </h3>
                <span className="text-[10px] font-mono-num uppercase tracking-[0.12em] text-[#786E64]">
                    Avg rating / decade
                </span>
            </div>
            <ResponsiveContainer width="100%" aspect={1.5}>
                <LineChart
                    data={chartData}
                    margin={{ top: 8, right: 16, left: 4, bottom: 8 }}
                >
                    <CartesianGrid stroke="#2C2722" strokeDasharray="3 3" />
                    <XAxis
                        dataKey="era"
                        type="category"
                        stroke="#3A332D"
                        tick={{
                            fontSize: isScreenSm ? 11 : 10,
                            fill: "#ABA093",
                        }}
                        domain={["dataMin", "dataMax"]}
                    />
                    <YAxis
                        domain={[0, 5]}
                        stroke="#3A332D"
                        tick={{
                            fontSize: isScreenSm ? 11 : 10,
                            fill: "#ABA093",
                        }}
                    >
                        <Label
                            value="Rating"
                            position="insideLeft"
                            offset={10}
                            angle={-90}
                            style={{
                                textAnchor: "middle",
                                fontSize: 11,
                                fill: "#786E64",
                            }}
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
                        labelStyle={{ color: "#ABA093", marginBottom: "4px" }}
                    />
                    <Legend
                        wrapperStyle={{
                            fontSize: isScreenSm ? 12 : 11,
                            paddingTop: "8px",
                        }}
                    />
                    {users.map((user, i) => (
                        <Line
                            key={user}
                            type="monotone"
                            dataKey={user}
                            stroke={COLORS[i % COLORS.length]}
                            strokeWidth={2.2}
                            dot={{
                                r: 3,
                                strokeWidth: 0,
                                fill: COLORS[i % COLORS.length],
                            }}
                            activeDot={{ r: 5 }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ErasLineChart;
