import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { FieldErrors, useForm } from "react-hook-form";
import { enqueueSnackbar } from "notistack";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import { Tooltip } from "@mui/material";

import CarouselRecDisplay from "./Displays/CarouselRecDisplay";
import ExportLetterboxdCSV from "./Exports/ExportLetterboxdCSV";
import ExportRecs from "./Exports/ExportRecs";
import FilterDescription from "./FilterDescription";
import Filters from "./Filters";
import LinearIndeterminate from "./LinearIndeterminate";
import MoviePredict from "./MoviePredict";
import PredictDisplay from "./Displays/PredictDisplay";
import RecDisplay from "./Displays/RecDisplay";

import useIsScreenXl from "../hooks/useIsScreenXl";

import { validateMultipleUsernames, validateSingleUsername } from "../Utils";

import {
    FilterType,
    RecommendationFormValues,
    RecommendationFilterQuery,
    RecommendationPredictionQuery,
    RecommendationQuery,
} from "../types/RecommendationsTypes";

import { CardViewContext } from "../contexts/CardViewContext";
import { MovieFilterContext } from "../contexts/MovieFilterContext";
import { RecommendationContext } from "../contexts/RecommendationContext";

const backend = import.meta.env.VITE_BACKEND_URL;

const modeTabs: {
    id: FilterType;
    index: string;
    label: string;
    desc: string;
}[] = [
    {
        id: "manual",
        index: "01",
        label: "Curate Manually",
        desc: "Moods, genres, eras & runtime",
    },
    {
        id: "description",
        index: "02",
        label: "Describe a Vibe",
        desc: "Natural-language AI filter",
    },
    {
        id: "prediction",
        index: "03",
        label: "Predict Ratings",
        desc: "Estimate scores for specific films",
    },
];

const isQueryEqual = (
    previousQuery: RecommendationQuery,
    currentQuery: RecommendationQuery,
): boolean => {
    if (previousQuery.usernames.length !== currentQuery.usernames.length) {
        return false;
    }
    for (let i = 0; i < previousQuery.usernames.length; i++) {
        if (previousQuery.usernames[i] !== currentQuery.usernames[i]) {
            return false;
        }
    }
    if (previousQuery.genres.length !== currentQuery.genres.length) {
        return false;
    }
    for (let i = 0; i < previousQuery.genres.length; i++) {
        if (previousQuery.genres[i] !== currentQuery.genres[i]) {
            return false;
        }
    }
    if (
        previousQuery.content_types.length !== currentQuery.content_types.length
    ) {
        return false;
    }
    for (let i = 0; i < previousQuery.content_types.length; i++) {
        if (previousQuery.content_types[i] !== currentQuery.content_types[i]) {
            return false;
        }
    }
    if (previousQuery.min_release_year !== currentQuery.min_release_year) {
        return false;
    }
    if (previousQuery.max_release_year !== currentQuery.max_release_year) {
        return false;
    }
    if (previousQuery.min_runtime !== currentQuery.min_runtime) {
        return false;
    }
    if (previousQuery.max_runtime !== currentQuery.max_runtime) {
        return false;
    }
    if (previousQuery.popularity.length !== currentQuery.popularity.length) {
        return false;
    }
    for (let i = 0; i < previousQuery.popularity.length; i++) {
        if (previousQuery.popularity[i] !== currentQuery.popularity[i]) {
            return false;
        }
    }
    if (previousQuery.highly_rated !== currentQuery.highly_rated) {
        return false;
    }
    if (previousQuery.include_watchlist !== currentQuery.include_watchlist) {
        return false;
    }
    if (previousQuery.allow_rewatches !== currentQuery.allow_rewatches) {
        return false;
    }
    if (previousQuery.model_type !== currentQuery.model_type) {
        return false;
    }

    return true;
};

const isFilterQueryEqual = (
    previousFilterQuery: RecommendationFilterQuery,
    currentFilterQuery: RecommendationFilterQuery,
): boolean => {
    if (previousFilterQuery.username !== currentFilterQuery.username) {
        return false;
    }
    if (previousFilterQuery.description !== currentFilterQuery.description) {
        return false;
    }

    return true;
};

const isPredictionQueryEqual = (
    previousPredictionQuery: RecommendationPredictionQuery,
    currentPredictionQuery: RecommendationPredictionQuery,
): boolean => {
    if (previousPredictionQuery.username !== currentPredictionQuery.username) {
        return false;
    }
    if (
        previousPredictionQuery.prediction_list.length !==
        currentPredictionQuery.prediction_list.length
    ) {
        return false;
    }
    for (let i = 0; i < previousPredictionQuery.prediction_list.length; i++) {
        if (
            previousPredictionQuery.prediction_list[i] !==
            currentPredictionQuery.prediction_list[i]
        ) {
            return false;
        }
    }
    return true;
};

const Recommendation = () => {
    const isScreenXl = useIsScreenXl();

    const movieFilterContext = useContext(MovieFilterContext);
    if (!movieFilterContext) {
        throw new Error(
            "Movie filters must be used within a MovieFilterProvider",
        );
    }
    const [movieFilterState] = movieFilterContext;

    const cardViewContext = useContext(CardViewContext);
    if (!cardViewContext) {
        throw new Error(
            "Recommendations must be used within a CardViewProvider",
        );
    }
    const [cardViewState, cardViewDispatch] = cardViewContext;

    const recommendationContext = useContext(RecommendationContext);
    if (!recommendationContext) {
        throw new Error(
            "Recommendations must be used within a RecommendationProvider",
        );
    }
    const {
        userList,
        setUserList,
        filterType,
        setFilterType,
        loadedZipUsername,
        setLoadedZipUsername,
        generatedDatetime,
        setGeneratedDatetime,
        previousQuery,
        setPreviousQuery,
        previousFilterQuery,
        setPreviousFilterQuery,
        previousPredictionQuery,
        setPreviousPredictionQuery,
        recommendations,
        setRecommendations,
        filterRecommendations,
        setFilterRecommendations,
        predictionRecommendations,
        setPredictionRecommendations,
        resetPreviousQueries,
    } = recommendationContext;

    const [gettingRecs, setGettingRecs] = useState(false);
    const [uploadingZip, setUploadingZip] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const getRecommendations = async (usernames: string[]) => {
        if (movieFilterState.genres.length === 0) {
            enqueueSnackbar("Select at least one genre", { variant: "error" });
            return;
        }

        if (movieFilterState.contentTypes.length === 0) {
            enqueueSnackbar("Select at least one format (Movie or TV)", {
                variant: "error",
            });
            return;
        }

        if (
            isNaN(Number(movieFilterState.minReleaseYear)) ||
            movieFilterState.minReleaseYear.trim() === "" ||
            isNaN(Number(movieFilterState.maxReleaseYear)) ||
            movieFilterState.maxReleaseYear.trim() === ""
        ) {
            enqueueSnackbar("Min and max release year must be numbers", {
                variant: "error",
            });
            return;
        } else if (
            Number(movieFilterState.minReleaseYear) >
                new Date().getFullYear() ||
            Number(movieFilterState.maxReleaseYear) >
                new Date().getFullYear() ||
            Number(movieFilterState.minReleaseYear) < 1880 ||
            Number(movieFilterState.maxReleaseYear) < 1880
        ) {
            enqueueSnackbar(
                `Min and max release year must be between 1880 and ${new Date().getFullYear()} (inclusive)`,
                { variant: "error" },
            );
            return;
        } else if (
            Number(movieFilterState.minReleaseYear) >
            Number(movieFilterState.maxReleaseYear)
        ) {
            enqueueSnackbar(
                "Min release year cannot be after the max release year",
                { variant: "error" },
            );
            return;
        }

        if (
            isNaN(Number(movieFilterState.minRuntime)) ||
            movieFilterState.minRuntime.trim() === "" ||
            isNaN(Number(movieFilterState.maxRuntime)) ||
            movieFilterState.maxRuntime.trim() === ""
        ) {
            enqueueSnackbar("Min and max runtime must be numbers", {
                variant: "error",
            });
            return;
        } else if (
            Number(movieFilterState.minRuntime) > 2000 ||
            Number(movieFilterState.minRuntime) < 0
        ) {
            enqueueSnackbar(
                `Min runtime must be between 0 and 2000 (inclusive)`,
                { variant: "error" },
            );
            return;
        } else if (
            Number(movieFilterState.maxRuntime) > 2000 ||
            Number(movieFilterState.maxRuntime) < 5
        ) {
            enqueueSnackbar(
                `Max runtime must be between 5 and 2000 (inclusive)`,
                { variant: "error" },
            );
            return;
        } else if (
            Number(movieFilterState.minRuntime) >
            Number(movieFilterState.maxRuntime)
        ) {
            enqueueSnackbar(
                "Min runtime cannot be greater than the max runtime",
                {
                    variant: "error",
                },
            );
            return;
        }

        if (movieFilterState.popularity.length === 0) {
            enqueueSnackbar("Select at least one popularity tier", {
                variant: "error",
            });
            return;
        }

        const currentQuery = {
            usernames: usernames,
            genres: movieFilterState.genres.map((genre) => genre.value).sort(),
            content_types: movieFilterState.contentTypes
                .map((contentType) => contentType.value)
                .sort(),
            min_release_year: Number(movieFilterState.minReleaseYear),
            max_release_year: Number(movieFilterState.maxReleaseYear),
            min_runtime: Number(movieFilterState.minRuntime),
            max_runtime: Number(movieFilterState.maxRuntime),
            popularity: movieFilterState.popularity
                .map((popularity) => popularity.value)
                .sort(),
            highly_rated: movieFilterState.highlyRated,
            include_watchlist: movieFilterState.includeWatchlist,
            allow_rewatches: movieFilterState.allowRewatches,
            model_type: movieFilterState.modelType.value,
        };
        if (isQueryEqual(previousQuery, currentQuery)) {
            enqueueSnackbar("Identical user query", {
                variant: "info",
            });
            return;
        }

        setGettingRecs(true);
        setRecommendations(null);
        try {
            const response = await axios.post(
                `${backend}/api/get-recommendations`,
                { currentQuery },
            );
            setRecommendations(response.data.data);
            setPreviousQuery(currentQuery);
            setGeneratedDatetime(new Date().toLocaleString());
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
        setGettingRecs(false);
    };

    const getFilterRecommendations = async (username: string) => {
        if (movieFilterState.description.trim() === "") {
            enqueueSnackbar("Description cannot be empty", {
                variant: "error",
            });
            return;
        }

        const currentFilterQuery = {
            username: username,
            description: movieFilterState.description.trim(),
        };
        if (isFilterQueryEqual(previousFilterQuery, currentFilterQuery)) {
            enqueueSnackbar("Identical user query", {
                variant: "info",
            });
            return;
        }

        setGettingRecs(true);
        setFilterRecommendations(null);
        try {
            const response = await axios.post(
                `${backend}/api/get-natural-language-recommendations`,
                { currentFilterQuery },
            );
            setFilterRecommendations(response.data.data);
            setPreviousFilterQuery(currentFilterQuery);
            setGeneratedDatetime(new Date().toLocaleString());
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
        setGettingRecs(false);
    };

    const getPredictionRecommendations = async (username: string) => {
        if (
            movieFilterState.predictionList.length === 0 ||
            movieFilterState.predictionList.filter((item) => item.trim() !== "")
                .length === 0
        ) {
            enqueueSnackbar("At least one prediction URL is required", {
                variant: "error",
            });
            return;
        }

        const currentPredictionQuery = {
            username: username
                .replace("https://letterboxd.com/", "")
                .replace("/", ""),
            prediction_list: movieFilterState.predictionList
                .filter((item) => item.trim() !== "")
                .sort(),
        };
        if (
            isPredictionQueryEqual(
                previousPredictionQuery,
                currentPredictionQuery,
            )
        ) {
            enqueueSnackbar("Identical user query", {
                variant: "info",
            });
            return;
        }

        setGettingRecs(true);
        setPredictionRecommendations(null);
        try {
            const response = await axios.post(
                `${backend}/api/get-prediction-recommendations`,
                { currentPredictionQuery },
            );
            setPredictionRecommendations(response.data.data);
            setPreviousPredictionQuery(currentPredictionQuery);
            setGeneratedDatetime(new Date().toLocaleString());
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
        setGettingRecs(false);
    };

    const form = useForm<RecommendationFormValues>({
        defaultValues: {
            userList: userList,
        },
    });
    const { register, handleSubmit, watch, setValue } = form;
    const watchUserList = watch("userList");
    const hasInput = watchUserList.trim() !== "";
    const isZipActive = Boolean(
        loadedZipUsername &&
            watchUserList.trim().toLowerCase() ===
                loadedZipUsername.toLowerCase(),
    );

    useEffect(() => {
        if (watchUserList !== userList) {
            setUserList(watchUserList);
        }
    }, [watchUserList, userList, setUserList]);

    const handleZipUpload = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) {
            return;
        }
        if (!file.name.toLowerCase().endsWith(".zip")) {
            enqueueSnackbar("Please select a .zip export from Letterboxd", {
                variant: "error",
            });
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setUploadingZip(true);
        try {
            const response = await axios.post(
                `${backend}/api/upload-letterboxd-zip`,
                formData,
            );
            const { username, rated_matched } = response.data.data as {
                username: string;
                rated_matched: number;
            };

            setValue("userList", username, {
                shouldDirty: true,
                shouldValidate: true,
            });
            setUserList(username);
            setLoadedZipUsername(username);
            resetPreviousQueries();

            enqueueSnackbar(
                `Loaded ${username} (${rated_matched} matched ratings). Fine-tune filters if you like, then press Curate Films.`,
                { variant: "success" },
            );
        } catch (error: unknown) {
            if (axios.isAxiosError(error) && error.response?.data?.message) {
                console.error(error.response.data.message);
                enqueueSnackbar(error.response.data.message, {
                    variant: "error",
                });
            } else {
                console.error(error);
                enqueueSnackbar("Failed to upload Letterboxd zip", {
                    variant: "error",
                });
            }
        } finally {
            setUploadingZip(false);
        }
    };

    const onSubmit = (formData: RecommendationFormValues) => {
        if (filterType === "manual") {
            const usernameValidation = validateMultipleUsernames(
                formData.userList,
            );
            if (usernameValidation.status === "error") {
                enqueueSnackbar(usernameValidation.message, {
                    variant: "error",
                });
                return;
            }

            getRecommendations(usernameValidation.usernames);
        } else if (filterType === "description") {
            const usernameValidation = validateSingleUsername(
                formData.userList,
            );
            if (usernameValidation.status === "error") {
                enqueueSnackbar(usernameValidation.message, {
                    variant: "error",
                });
                return;
            }

            getFilterRecommendations(usernameValidation.username);
        } else if (filterType === "prediction") {
            const usernameValidation = validateSingleUsername(
                formData.userList,
            );
            if (usernameValidation.status === "error") {
                enqueueSnackbar(usernameValidation.message, {
                    variant: "error",
                });
                return;
            }

            getPredictionRecommendations(usernameValidation.username);
        }
    };

    const onError = (errors: FieldErrors<RecommendationFormValues>) => {
        console.log("Form errors", errors);
    };

    const activeRecs =
        filterType === "manual" ? recommendations : filterRecommendations;

    return (
        <div className="w-full flex flex-col gap-8">
            {/* Screening Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {modeTabs.map((tab) => {
                    const active = filterType === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setFilterType(tab.id)}
                            className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col gap-1 ${
                                active
                                    ? "bg-[#1F1B18] border-[#E05A47] text-[#F3EDE4]"
                                    : "bg-[#1A1715] border-[#2C2722] text-[#ABA093] hover:border-[#463F38] hover:text-[#F3EDE4]"
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span
                                    className={`text-[10px] font-mono-num tracking-[0.14em] ${
                                        active
                                            ? "text-[#E05A47]"
                                            : "text-[#786E64]"
                                    }`}
                                >
                                    MODE {tab.index}
                                </span>
                                {active && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#E05A47]" />
                                )}
                            </div>
                            <span className="font-editorial text-xl leading-snug">
                                {tab.label}
                            </span>
                            <span className="text-xs text-[#786E64]">
                                {tab.desc}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Unified Curatorial Workbench */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col gap-6">
                {/* Command Bar Up Front */}
                <form
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                    onSubmit={handleSubmit(onSubmit, onError)}
                    noValidate
                >
                    <div className="relative grow">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono-num text-[#786E64]">
                            @
                        </span>
                        <input
                            id="username"
                            className="w-full pl-8 pr-4 py-3 text-sm rounded-xl bg-[#25211E] border border-[#36302B] text-[#F3EDE4] placeholder:text-[#786E64] focus:outline-none focus:border-[#E05A47] transition-colors"
                            type="text"
                            placeholder={
                                filterType === "manual"
                                    ? "Letterboxd username(s) — comma-separated for group watch"
                                    : "Enter one Letterboxd username"
                            }
                            {...register("userList")}
                        />
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".zip,application/zip"
                        className="hidden"
                        onChange={handleZipUpload}
                    />

                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="submit"
                            disabled={!hasInput || gettingRecs || uploadingZip}
                            className={`px-7 py-3 text-sm font-semibold rounded-xl transition-all shrink-0 ${
                                hasInput && !gettingRecs && !uploadingZip
                                    ? "bg-[#E05A47] hover:bg-[#EB6F5D] text-[#F3EDE4] cursor-pointer"
                                    : "bg-[#282420] text-[#6B6259] border border-[#302B26] cursor-not-allowed"
                            }`}
                        >
                            {gettingRecs
                                ? "Projecting..."
                                : filterType === "prediction"
                                ? "Predict Ratings"
                                : "Curate Films"}
                        </button>

                        <Tooltip
                            title={
                                isZipActive && !uploadingZip
                                    ? `Loaded @${loadedZipUsername} (.zip) — fine-tune filters and press Curate Films, or click to load another .zip`
                                    : "Upload your Letterboxd export (.zip) to analyze & curate"
                            }
                        >
                            <span>
                                <button
                                    type="button"
                                    disabled={uploadingZip || gettingRecs}
                                    onClick={() => fileInputRef.current?.click()}
                                    className={`px-4 py-3 text-sm font-medium rounded-xl border transition-colors shrink-0 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                                        isZipActive && !uploadingZip
                                            ? "border-[#34D399]/70 bg-[#122B22] text-[#6EE7B7] hover:border-[#6EE7B7] hover:bg-[#16362B]"
                                            : "border-[#36302B] bg-[#25211E] text-[#F3EDE4] hover:border-[#E6B35A] hover:text-[#E6B35A]"
                                    }`}
                                >
                                    {isZipActive && !uploadingZip ? (
                                        <CheckCircleOutlineIcon
                                            sx={{ fontSize: 16 }}
                                        />
                                    ) : (
                                        <UploadFileIcon sx={{ fontSize: 16 }} />
                                    )}
                                    <span>
                                        {uploadingZip
                                            ? "Loading..."
                                            : isZipActive
                                            ? "Reel Loaded"
                                            : "Load Reel"}
                                    </span>
                                </button>
                            </span>
                        </Tooltip>
                    </div>
                </form>

                {(gettingRecs || uploadingZip) && (
                    <div className="flex flex-col gap-2 py-2">
                        <p className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                            {uploadingZip
                                ? "Unpacking Letterboxd archive..."
                                : filterType === "prediction"
                                ? "Estimating your star ratings..."
                                : "Scanning filmography & taste vectors..."}
                        </p>
                        <LinearIndeterminate />
                    </div>
                )}

                {/* Contextual Controls Studio */}
                {!gettingRecs && !uploadingZip && (
                    <div className="pt-2 border-t border-[#2C2722]">
                        {filterType === "manual" && (
                            <Filters
                                allowRewatches={
                                    watchUserList.includes(",") ? true : false
                                }
                            />
                        )}
                        {filterType === "description" && <FilterDescription />}
                        {filterType === "prediction" && <MoviePredict />}
                    </div>
                )}
            </div>

            {/* Full-Width Screening Results Gallery */}
            {!gettingRecs &&
                ((filterType === "manual" && recommendations?.length) ||
                    (filterType === "description" &&
                        filterRecommendations?.length)) && (
                    <section className="flex flex-col gap-4">
                        <div className="px-4 py-3 rounded-xl bg-[#1C1917] border border-[#302B26] flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <h2 className="font-editorial text-xl text-[#F3EDE4]">
                                    Tonight&apos;s Program
                                </h2>
                                <span className="px-2 py-0.5 rounded-md bg-[#25211E] border border-[#302B26] text-[11px] font-mono-num text-[#E6B35A]">
                                    {activeRecs!.length} films
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <ExportLetterboxdCSV
                                    data={activeRecs!}
                                    filename="letterboxd_recommendations.csv"
                                />
                                <ExportRecs
                                    recommendations={activeRecs!}
                                    userList={watchUserList}
                                    generatedDatetime={generatedDatetime}
                                    filename="letterboxd_recommendations.png"
                                    title="Reclet — Movie Recommendations"
                                />

                                {isScreenXl && (
                                    <div className="ml-1 flex items-center gap-0.5 p-0.5 rounded-lg bg-[#141210] border border-[#302B26]">
                                        <Tooltip title="Poster Wall">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    cardViewDispatch({
                                                        type: "setView",
                                                        payload: {
                                                            view: "grid",
                                                        },
                                                    })
                                                }
                                                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                                    cardViewState.view ===
                                                    "grid"
                                                        ? "bg-[#2C2621] text-[#E05A47]"
                                                        : "text-[#786E64] hover:text-[#F3EDE4]"
                                                }`}
                                            >
                                                <ViewModuleIcon
                                                    sx={{ fontSize: 18 }}
                                                />
                                            </button>
                                        </Tooltip>
                                        <Tooltip title="Carousel Reel">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    cardViewDispatch({
                                                        type: "setView",
                                                        payload: {
                                                            view: "carousel",
                                                        },
                                                    })
                                                }
                                                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                                    cardViewState.view ===
                                                    "carousel"
                                                        ? "bg-[#2C2621] text-[#E05A47]"
                                                        : "text-[#786E64] hover:text-[#F3EDE4]"
                                                }`}
                                            >
                                                <ViewColumnIcon
                                                    sx={{ fontSize: 18 }}
                                                />
                                            </button>
                                        </Tooltip>
                                    </div>
                                )}
                            </div>
                        </div>

                        {isScreenXl && cardViewState.view === "carousel" ? (
                            <CarouselRecDisplay recommendations={activeRecs!} />
                        ) : (
                            <RecDisplay recommendations={activeRecs!} />
                        )}
                    </section>
                )}

            {!gettingRecs &&
                filterType === "prediction" &&
                predictionRecommendations?.length && (
                    <PredictDisplay predictions={predictionRecommendations} />
                )}
        </div>
    );
};

export default Recommendation;
