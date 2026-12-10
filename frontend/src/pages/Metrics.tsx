import { useEffect, useState } from "react";
import axios from "axios";
import { useSnackbar } from "notistack";
import { Helmet } from "react-helmet-async";

import LinearIndeterminate from "../components/LinearIndeterminate";
import PageTitle from "../components/Layout/PageTitle";
import UsersChart from "../components/Charts/UsersChart";
import UsesChart from "../components/Charts/UsesChart";

import { Metric } from "../types/MetricsTypes";

const backend = import.meta.env.VITE_BACKEND_URL;

const Metrics = () => {
    const { enqueueSnackbar } = useSnackbar();
    const [metrics, setMetrics] = useState<Metric[]>();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchMetrics = async () => {
            setLoading(true);
            try {
                const metricsResponse = await axios.get(
                    `${backend}/api/get-application-metrics`,
                );
                setMetrics(metricsResponse.data.data);
            } catch (error: unknown) {
                if (
                    axios.isAxiosError(error) &&
                    error.response?.data?.message
                ) {
                    console.error(error.response.data.message);
                    enqueueSnackbar(error.response.data.message, {
                        variant: "error",
                    });
                } else {
                    console.error(error);
                    enqueueSnackbar("Internal server error", {
                        variant: "error",
                    });
                }
            }
            setLoading(false);
        };
        fetchMetrics();
    }, [enqueueSnackbar]);

    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Site Metrics</title>
            </Helmet>

            <PageTitle
                kicker="06 · Archive Telemetry"
                title="Site Metrics"
                subtitle="Growth of unique Letterboxd profiles and cumulative curation runs over time."
            />

            <p className="max-w-3xl text-sm sm:text-base text-[#ABA093] leading-relaxed mb-8">
                I originally created this website as a passion project, and I am
                pleasantly surprised to see it gaining popularity. Thank you to
                everyone using this site, and be sure to share it with your
                friends and family who use Letterboxd. I am always open to
                feature suggestions and feedback, which can be sent through the
                form linked at the bottom of the page.
            </p>

            {loading && (
                <div className="max-w-md mx-auto my-16 flex flex-col items-center gap-4">
                    <p className="text-xs font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                        Loading telemetry...
                    </p>
                    <div className="w-full">
                        <LinearIndeterminate />
                    </div>
                </div>
            )}

            {!loading && metrics && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-[#1C1917] border border-[#302B26] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                        <div>
                            <span className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                                Audience
                            </span>
                            <h3 className="font-editorial text-xl text-[#F3EDE4]">
                                Total Users Over Time
                            </h3>
                        </div>
                        <UsersChart data={metrics} />
                    </div>

                    <div className="bg-[#1C1917] border border-[#302B26] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                        <div>
                            <span className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                                Activity
                            </span>
                            <h3 className="font-editorial text-xl text-[#F3EDE4]">
                                Total Uses Over Time
                            </h3>
                        </div>
                        <UsesChart
                            data={metrics.filter((item) => item.total_uses)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Metrics;
