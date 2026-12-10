import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import { enqueueSnackbar } from "notistack";

import FAQSection from "../components/FAQSection";
import LinearIndeterminate from "../components/LinearIndeterminate";
import PageTitle from "../components/Layout/PageTitle";

import { QA } from "../types/FAQTypes";

const backend = import.meta.env.VITE_BACKEND_URL;

const sections = [
    { title: "General", section: "general" },
    { title: "Recommendations", section: "recommendations" },
    { title: "Statistics", section: "statistics" },
    { title: "Watchlist Picker", section: "watchlist" },
    { title: "Compatibility", section: "compatibility" },
];

const FrequentlyAskedQuestions = () => {
    const [FAQ, setFAQ] = useState<QA[]>([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const fetchFAQ = async () => {
            setLoading(true);
            try {
                const FAQResponse = await axios.get(
                    `${backend}/api/get-frequently-asked-questions`,
                );
                setFAQ(FAQResponse.data.data);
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
        fetchFAQ();
    }, []);

    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Frequently Asked Questions</title>
            </Helmet>

            <PageTitle
                kicker="05 · Reference"
                title="Frequently Asked Questions"
                subtitle="How the recommendation engine, rating predictions, watchlist roulette, and taste compatibility scores work under the hood."
            />

            {loading && (
                <div className="max-w-md mx-auto my-16 flex flex-col items-center gap-4">
                    <p className="text-xs font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                        Loading reference guide...
                    </p>
                    <div className="w-full">
                        <LinearIndeterminate />
                    </div>
                </div>
            )}

            {!loading && FAQ && (
                <div className="max-w-3xl flex flex-col gap-10">
                    {sections.map((section, index) => {
                        const filtered = FAQ.filter(
                            (item) => item.section === section.section,
                        );
                        if (filtered.length === 0) return null;
                        return (
                            <FAQSection
                                key={index}
                                title={section.title}
                                items={filtered}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default FrequentlyAskedQuestions;
