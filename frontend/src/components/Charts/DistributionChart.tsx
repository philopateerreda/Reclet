import {
    Bar,
    CartesianGrid,
    ComposedChart,
    Label,
    Legend,
    Line,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { useEffect, useState } from "react";

import { Distribution } from "../../types/ComponentTypes";
import { DistributionResponse } from "../../types/StatisticsTypes";

import useIsScreenSm from "../../hooks/useIsScreenSm";

const createHistogramData = (data: DistributionResponse, numBins: number) => {
    const minVal = 0.5;
    const maxVal = 5;
    const binSize = (maxVal - minVal) / numBins;
    const totalCount = data["user_rating_values"].length;

    const bins = Array.from({ length: numBins }, (_, i) => ({
        id: `bin-${i}`,
        bin: `${(minVal + i * binSize).toFixed(1)}–${(
            minVal +
            (i + 1) * binSize
        ).toFixed(1)}`,
        user_rating_count: 0,
        letterboxd_rating_count: 0,
    }));

    data["user_rating_values"].forEach((value: number) => {
        const index = Math.min(
            Math.floor((value - minVal) / binSize),
            numBins - 1
        );
        bins[index]["user_rating_count"]++;
    });

    data["letterboxd_rating_values"].forEach((value: number) => {
        const index = Math.min(
            Math.floor((value - minVal) / binSize),
            numBins - 1
        );
        bins[index]["letterboxd_rating_count"]++;
    });

    bins.forEach((value: Distribution) => {
        value["user_rating_count"] = value["user_rating_count"] / totalCount;
        value["letterboxd_rating_count"] =
            value["letterboxd_rating_count"] / totalCount;
    });

    return bins;
};

interface DistributionChartProps {
    data: DistributionResponse;
}

const DistributionChart = ({ data }: DistributionChartProps) => {
    const isScreenSm = useIsScreenSm();
    const [chartData, setChartData] = useState<Distribution[]>([]);

    useEffect(() => {
        setChartData(createHistogramData(data, 10));
    }, [data]);

    return (
        <ResponsiveContainer width="100%" aspect={1.45}>
            <ComposedChart
                data={chartData}
                barGap={-10}
                margin={{
                    top: 12,
                    right: 20,
                    left: 16,
                    bottom: isScreenSm ? 72 : 60,
                }}
            >
                <CartesianGrid
                    stroke="#2C2722"
                    strokeDasharray="3 3"
                    vertical={false}
                />
                <XAxis
                    dataKey="bin"
                    angle={-55}
                    textAnchor="end"
                    interval={0}
                    stroke="#3A332D"
                    tick={{ fontSize: isScreenSm ? 11 : 9, fill: "#ABA093" }}
                >
                    <Label
                        value="Rating Range"
                        offset={isScreenSm ? -52 : -44}
                        position="insideBottom"
                        fill="#786E64"
                        fontSize={11}
                    />
                </XAxis>
                <YAxis
                    stroke="#3A332D"
                    tick={{ fontSize: isScreenSm ? 11 : 10, fill: "#ABA093" }}
                >
                    <Label
                        value="Density"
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
                    itemStyle={{ color: "#F3EDE4" }}
                    labelStyle={{ color: "#ABA093", marginBottom: "4px" }}
                />
                <Legend
                    verticalAlign="top"
                    layout="horizontal"
                    align="center"
                    wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
                />
                <Bar
                    dataKey="user_rating_count"
                    fill="#E05A47"
                    fillOpacity={0.85}
                    radius={[4, 4, 0, 0]}
                    name="Your Ratings"
                />
                <Line
                    type="monotone"
                    dataKey="letterboxd_rating_count"
                    stroke="#E6B35A"
                    strokeWidth={2.2}
                    dot={false}
                    name="Letterboxd Avg"
                />
            </ComposedChart>
        </ResponsiveContainer>
    );
};

export default DistributionChart;
