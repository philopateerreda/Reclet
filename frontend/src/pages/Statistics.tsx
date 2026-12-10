import { useState } from "react";
import axios from "axios";
import { useForm, FieldErrors } from "react-hook-form";
import { useSnackbar } from "notistack";
import { Helmet } from "react-helmet-async";

import CycleText from "../components/Text/CycleText";
import DefinitionsModal from "../components/Modals/DefinitionsModal";
import DistributionChart from "../components/Charts/DistributionChart";
import ErasDisplay from "../components/Displays/ErasDisplay";
import ExportDistribution from "../components/Exports/ExportDistribution";
import ExportStatistics from "../components/Exports/ExportStatistics";
import GenreStatsTable from "../components/Tables/GenreStatsTable";
import LinearIndeterminate from "../components/LinearIndeterminate";
import PageTitle from "../components/Layout/PageTitle";
import PercentilesDisplay from "../components/Displays/PercentilesDisplay";
import StatsTable from "../components/Tables/StatsTable";

import { validateSingleUsername } from "../Utils";

import {
    StatisticsFormValues,
    StatisticsResponse,
} from "../types/StatisticsTypes";

const backend = import.meta.env.VITE_BACKEND_URL;

const categoryDefinitions = [
    {
        term: "Mean User Rating",
        definition:
            ": The average rating the user gives to a movie on Letterboxd.",
    },
    {
        term: "Mean Letterboxd Rating",
        definition:
            ": The average Letterboxd community rating of movies that the user has rated.",
    },
    {
        term: "Mean Rating Differential",
        definition:
            ": The average difference between the user's rating and the Letterboxd community rating on a movie.",
    },
    {
        term: "Mean Letterboxd Rating Count",
        definition:
            ": The average number of Letterboxd community ratings across the movies the user has rated.",
    },
];

const additionalStatsDefinitions = [
    {
        term: "Genre",
        definition: ": The genre of the movie.",
    },
    {
        term: "Mean User Rating",
        definition:
            ": The average rating the user gives to a movie of that genre on Letterboxd.",
    },
    {
        term: "Mean Rating Diff",
        definition:
            ": The average difference between the user's rating and the Letterboxd community rating on a movie of that genre.",
    },
];

const eraDefinitions = [
    {
        term: "Silent Era",
        definition: ": Movies released between 1880 and 1925.",
    },
    {
        term: "Sound Era",
        definition: ": Movies released between 1925 and 1965.",
    },
    {
        term: "Color Era",
        definition: ": Movies released between 1965 and 2000.",
    },
    {
        term: "Modern Era",
        definition: ": Movies released in the year 2000 or later.",
    },
];

const Statistics = () => {
    const { enqueueSnackbar } = useSnackbar();
    const [currentUser, setCurrentUser] = useState("");
    const [statistics, setStatistics] = useState<null | StatisticsResponse>(
        null,
    );
    const [gettingStatistics, setGettingStatistics] = useState(false);
    const [generatedDatetime, setGeneratedDatetime] = useState<string>("");

    const getStatistics = async (username: string) => {
        if (username === currentUser) {
            enqueueSnackbar("Identical user query", {
                variant: "info",
            });
            return;
        }

        setGettingStatistics(true);
        setStatistics(null);
        try {
            const statisticsResponse = await axios.post(
                `${backend}/api/get-statistics`,
                { username: username },
            );
            setStatistics(statisticsResponse.data.data);
            setGeneratedDatetime(new Date().toLocaleString());
            setCurrentUser(username);
        } catch (error: unknown) {
            if (axios.isAxiosError(error) && error.response?.data?.message) {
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
        setGettingStatistics(false);
    };

    const form = useForm<StatisticsFormValues>({
        defaultValues: {
            username: "",
        },
    });
    const { register, handleSubmit, formState } = form;
    const { errors, isDirty, isValid } = formState;

    const onSubmit = (data: StatisticsFormValues) => {
        const usernameValidation = validateSingleUsername(data.username);
        if (usernameValidation.status === "error") {
            enqueueSnackbar(usernameValidation.message, {
                variant: "error",
            });
            return;
        }

        getStatistics(usernameValidation.username);
    };

    const onError = (errors: FieldErrors<StatisticsFormValues>) => {
        console.log("form errors", errors);
    };

    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Cinephile Dossier & Statistics</title>
            </Helmet>

            <PageTitle
                kicker="03 · Cinephile Dossier"
                title="Profile Statistics"
                subtitle="Inspect your rating habits, cinema era affinities, genre biases, and how your taste stacks up against the Letterboxd community."
            />

            {/* Command Bar */}
            <div className="bg-[#1C1917] border border-[#302B26] rounded-2xl p-5 sm:p-6">
                <form
                    className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
                    onSubmit={handleSubmit(onSubmit, onError)}
                    noValidate
                >
                    <div className="flex-1 flex flex-col gap-1.5">
                        <label
                            className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]"
                            htmlFor="username"
                        >
                            Letterboxd Username
                        </label>
                        <div className="relative flex items-center">
                            <span className="absolute left-3.5 text-sm font-mono-num text-[#786E64] select-none">
                                @
                            </span>
                            <input
                                className="w-full pl-8 pr-4 py-3 text-sm rounded-xl bg-[#25211E] border border-[#302B26] text-[#F3EDE4] placeholder-[#786E64] focus:outline-none focus:border-[#E05A47] transition-colors"
                                type="text"
                                id="username"
                                placeholder="e.g. martin_scorsese"
                                disabled={gettingStatistics}
                                {...register("username", {
                                    required: {
                                        value: true,
                                        message: "Username is required",
                                    },
                                    validate: {
                                        notEmpty: (fieldValue) => {
                                            return (
                                                fieldValue.trim() !== "" ||
                                                "Username cannot be empty"
                                            );
                                        },
                                        notDefault: (fieldValue) => {
                                            return (
                                                fieldValue !==
                                                    "Enter Letterboxd Username" ||
                                                "Must enter username"
                                            );
                                        },
                                    },
                                })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={gettingStatistics || !isDirty || !isValid}
                        className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#E05A47] text-[#141210] hover:bg-[#EE6C59] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                    >
                        {gettingStatistics ? "Analyzing..." : "Open Dossier"}
                    </button>
                </form>

                {errors.username?.message && (
                    <p className="mt-2.5 text-xs text-[#E05A47]">
                        {errors.username.message}
                    </p>
                )}

                {!statistics && !gettingStatistics && (
                    <div className="hidden md:block mt-5 pt-4 border-t border-[#2A2521]">
                        <CycleText
                            texts={[
                                "How does your profile compare to other Letterboxd users?",
                                "What are your highest and lowest rated genres?",
                                "What is the distribution of your Letterboxd ratings?",
                            ]}
                            cycleTime={4000}
                        />
                    </div>
                )}
            </div>

            {/* Loading State */}
            {gettingStatistics && (
                <div className="max-w-md mx-auto my-16 flex flex-col items-center gap-4">
                    <p className="text-xs font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                        Compiling cinephile dossier...
                    </p>
                    <div className="w-full">
                        <LinearIndeterminate />
                    </div>
                </div>
            )}

            {/* Dossier Content */}
            {!gettingStatistics && statistics && (
                <div className="mt-10 flex flex-col gap-10">
                    {/* Profile Header Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#2A2521]">
                        <div className="flex flex-col gap-1">
                            <span className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                                Active Profile
                            </span>
                            <div className="flex items-baseline gap-3">
                                <h2 className="font-editorial text-2xl sm:text-3xl text-[#F3EDE4]">
                                    @{currentUser}
                                </h2>
                                <span className="text-xs font-mono-num text-[#786E64]">
                                    {generatedDatetime}
                                </span>
                            </div>
                        </div>

                        <ExportStatistics
                            simpleStats={statistics.simple_stats}
                            percentiles={statistics.percentiles}
                            currentUser={currentUser}
                            generatedDatetime={generatedDatetime}
                        />
                    </div>

                    {/* Hero Archetypes & Percentile Gauges */}
                    <section>
                        <PercentilesDisplay
                            percentiles={statistics.percentiles}
                        />
                    </section>

                    {/* Core Metrics Table */}
                    <section className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#ABA093]">
                                Rating Telemetry
                            </h3>
                            <DefinitionsModal
                                title={"Category Definitions"}
                                definitions={categoryDefinitions}
                            />
                        </div>
                        <StatsTable statistics={statistics.simple_stats} />
                    </section>

                    {/* Era Filmstrip */}
                    <section className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#ABA093]">
                                Cinema Eras
                            </h3>
                            <DefinitionsModal
                                title={"Era Definitions"}
                                definitions={eraDefinitions}
                            />
                        </div>
                        <ErasDisplay
                            era_averages={statistics.simple_stats.era_averages}
                        />
                    </section>

                    {/* 2-Column Analytical Split: Genre Breakdown + Rating Distribution */}
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-6 flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#ABA093]">
                                    Genre Affinity
                                </h3>
                                <DefinitionsModal
                                    title={"Genre Stats Definitions"}
                                    definitions={additionalStatsDefinitions}
                                />
                            </div>
                            <GenreStatsTable
                                statistics={
                                    statistics.simple_stats["genre_averages"]
                                }
                            />
                        </div>

                        <div className="lg:col-span-6 bg-[#1C1917] border border-[#302B26] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <span className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                                        Distribution Curve
                                    </span>
                                    <h3 className="font-editorial text-xl text-[#F3EDE4]">
                                        @{currentUser}&apos;s Ratings
                                    </h3>
                                </div>
                                <ExportDistribution
                                    distribution={statistics.distribution}
                                    currentUser={currentUser}
                                    generatedDatetime={generatedDatetime}
                                />
                            </div>
                            <div id="distribution-chart" className="w-full">
                                <DistributionChart
                                    data={statistics.distribution}
                                />
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
};

export default Statistics;
