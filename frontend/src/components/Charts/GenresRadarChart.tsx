import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

import useIsScreenSm from "../../hooks/useIsScreenSm";

const COLORS = ["#E05A47", "#5BC489"];

interface GenresRadarChartProps {
    data: Record<string, Record<string, number>>;
}

const GenresRadarChart = ({ data }: GenresRadarChartProps) => {
    const isScreenSm = useIsScreenSm();
    const users = Object.keys(data);

    const allGenres = Array.from(
        new Set(users.flatMap((u) => Object.keys(data[u])))
    );

    const chartData = allGenres.map((genre) => {
        const entry: Record<string, string | number | null> = { genre };
        users.forEach((u) => {
            entry[u] = data[u][genre] ?? null;
        });
        return entry;
    });

    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <h3 className="font-editorial text-xl text-[#F3EDE4]">
                    Genre Overlap
                </h3>
                <span className="text-[10px] font-mono-num uppercase tracking-[0.12em] text-[#786E64]">
                    0–5★ scale
                </span>
            </div>
            <ResponsiveContainer width="100%" aspect={1.5}>
                <RadarChart data={chartData}>
                    <PolarGrid stroke="#302B26" />
                    <PolarAngleAxis
                        dataKey="genre"
                        tick={
                            isScreenSm
                                ? {
                                      fontSize: 11,
                                      fill: "#ABA093",
                                  }
                                : {
                                      fontSize: 8,
                                      fill: "#ABA093",
                                  }
                        }
                    />
                    <PolarRadiusAxis
                        domain={[0, 5]}
                        tickCount={6}
                        stroke="#302B26"
                        tick={{
                            fontSize: 10,
                            fill: "#786E64",
                        }}
                    />
                    {isScreenSm && (
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#1C1917",
                                border: "1px solid #3D3630",
                                borderRadius: "10px",
                                color: "#F3EDE4",
                                fontSize: "12px",
                            }}
                            labelStyle={{
                                color: "#ABA093",
                                marginBottom: "4px",
                            }}
                        />
                    )}
                    <Legend
                        wrapperStyle={{
                            fontSize: isScreenSm ? "12px" : "11px",
                        }}
                    />

                    {users.map((user, i) => (
                        <Radar
                            key={user}
                            name={user}
                            dataKey={user}
                            stroke={COLORS[i % COLORS.length]}
                            strokeWidth={2}
                            fill={COLORS[i % COLORS.length]}
                            fillOpacity={0.22}
                        />
                    ))}
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GenresRadarChart;
