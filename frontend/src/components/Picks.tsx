import { useContext, useState } from "react";
import axios from "axios";
import { FieldErrors, useForm } from "react-hook-form";
import { enqueueSnackbar } from "notistack";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import Tooltip from "@mui/material/Tooltip";

import CarouselRecDisplay from "./Displays/CarouselRecDisplay";
import CustomCheckbox from "./Selection/CustomCheckbox";
import ExportLetterboxdCSV from "./Exports/ExportLetterboxdCSV";
import ExportRecs from "./Exports/ExportRecs";
import LinearIndeterminate from "./LinearIndeterminate";
import PickInstructions from "./Modals/PickInstructions";
import RecDisplay from "./Displays/RecDisplay";

import useIsScreenXl from "../hooks/useIsScreenXl";

import { validateMultipleUsernames } from "../Utils";

import {
    PickFormValues,
    PickState,
    PickType,
    PickQuery,
} from "../types/WatchlistTypes";

import { CardViewContext } from "../contexts/CardViewContext";

const backend = import.meta.env.VITE_BACKEND_URL;

const isQueryEqual = (
    previousQuery: PickQuery,
    currentQuery: PickQuery,
): boolean => {
    if (currentQuery.pickType === "random") {
        return false;
    }
    if (previousQuery.usernames.length !== currentQuery.usernames.length) {
        return false;
    }
    for (let i = 0; i < previousQuery.usernames.length; i++) {
        if (previousQuery.usernames[i] !== currentQuery.usernames[i]) {
            return false;
        }
    }
    if (previousQuery.overlap != currentQuery.overlap) {
        return false;
    }
    if (previousQuery.pickType != currentQuery.pickType) {
        return false;
    }

    return true;
};

interface getPicksProps {
    usernames: string[];
    overlap: "y" | "n";
    pickType: PickType;
}

const Picks = () => {
    const isScreenXl = useIsScreenXl();

    const cardViewContext = useContext(CardViewContext);
    if (!cardViewContext) {
        throw new Error(
            "Recommendations must be used within a CardViewProvider",
        );
    }
    const [cardViewState, cardViewDispatch] = cardViewContext;

    const [generatedDatetime, setGeneratedDatetime] = useState<string>("");

    const [gettingPicks, setGettingPicks] = useState(false);
    const [overlap, setOverlap] = useState<boolean>(true);

    const [previousQuery, setPreviousQuery] = useState<PickQuery>({
        usernames: [],
        overlap: "y",
        pickType: "random",
    });

    const [pickState, setPickState] = useState<PickState>({
        type: "random",
        data: null,
    });

    const form = useForm<PickFormValues>({
        defaultValues: {
            userList: "",
        },
    });
    const { register, handleSubmit, watch } = form;

    const watchUserList = watch("userList");
    const hasInput = watchUserList.trim() !== "";

    const getPicks = async (data: getPicksProps) => {
        const currentQuery = {
            usernames: data.usernames,
            overlap: data.overlap,
            pickType: data.pickType,
        };

        if (isQueryEqual(previousQuery, currentQuery)) {
            enqueueSnackbar("Identical user query", {
                variant: "info",
            });
            return;
        }

        setGettingPicks(true);
        setPickState((prev) => ({
            ...prev,
            data: null,
        }));
        try {
            const response = await axios.post(
                `${backend}/api/get-watchlist-picks`,
                { currentQuery },
            );
            setPickState((prev) => ({
                ...prev,
                data: response.data.data,
            }));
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
        setGettingPicks(false);
    };

    const onSubmit = (formData: PickFormValues) => {
        const usernameValidation = validateMultipleUsernames(formData.userList);
        if (usernameValidation.status === "error") {
            enqueueSnackbar(usernameValidation.message, {
                variant: "error",
            });
            return;
        }

        const data: getPicksProps = {
            ...formData,
            usernames: usernameValidation.usernames,
            overlap: overlap === true ? "y" : "n",
            pickType: pickState.type,
        };

        getPicks(data);
    };

    const onError = (errors: FieldErrors<PickFormValues>) => {
        console.log("form errors", errors);
    };

    return (
        <div className="w-full flex flex-col gap-8">
            {/* Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                    type="button"
                    onClick={() =>
                        setPickState({ type: "random", data: null })
                    }
                    className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col gap-1 ${
                        pickState.type === "random"
                            ? "bg-[#1F1B18] border-[#E05A47] text-[#F3EDE4]"
                            : "bg-[#1A1715] border-[#2C2722] text-[#ABA093] hover:border-[#463F38]"
                    }`}
                >
                    <span
                        className={`text-[10px] font-mono-num uppercase tracking-[0.14em] ${
                            pickState.type === "random"
                                ? "text-[#E05A47]"
                                : "text-[#786E64]"
                        }`}
                    >
                        01 · Roulette
                    </span>
                    <span className="font-editorial text-xl">
                        Surprise Me (Random)
                    </span>
                    <span className="text-xs text-[#786E64]">
                        Shuffle your watchlist and pick a film at random
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() =>
                        setPickState({ type: "recommendation", data: null })
                    }
                    className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col gap-1 ${
                        pickState.type === "recommendation"
                            ? "bg-[#1F1B18] border-[#E05A47] text-[#F3EDE4]"
                            : "bg-[#1A1715] border-[#2C2722] text-[#ABA093] hover:border-[#463F38]"
                    }`}
                >
                    <span
                        className={`text-[10px] font-mono-num uppercase tracking-[0.14em] ${
                            pickState.type === "recommendation"
                                ? "text-[#E05A47]"
                                : "text-[#786E64]"
                        }`}
                    >
                        02 · Ranked
                    </span>
                    <span className="font-editorial text-xl">
                        Ranked for Your Taste
                    </span>
                    <span className="text-xs text-[#786E64]">
                        Score your watchlist by predicted enjoyment
                    </span>
                </button>
            </div>

            {/* Command Workbench */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col gap-5">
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
                            placeholder="Letterboxd username(s) — comma-separated for shared watchlists"
                            {...register("userList")}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={!hasInput || gettingPicks}
                        className={`px-7 py-3 text-sm font-semibold rounded-xl transition-all shrink-0 ${
                            hasInput && !gettingPicks
                                ? "bg-[#E05A47] hover:bg-[#EB6F5D] text-[#F3EDE4] cursor-pointer"
                                : "bg-[#282420] text-[#6B6259] border border-[#302B26] cursor-not-allowed"
                        }`}
                    >
                        {gettingPicks
                            ? "Pulling Reel..."
                            : "Pick from Watchlist"}
                    </button>
                </form>

                {watchUserList.includes(",") && (
                    <div className="px-4 py-2.5 rounded-lg bg-[#161412] border border-[#2C2722] flex items-center justify-between">
                        <span className="text-xs text-[#ABA093]">
                            Group watch detected — restrict to films present on
                            every user&apos;s watchlist?
                        </span>
                        <CustomCheckbox
                            label="Overlap only"
                            labelPlacement="start"
                            checked={overlap}
                            setChecked={setOverlap}
                        />
                    </div>
                )}

                {gettingPicks && (
                    <div className="flex flex-col gap-2 py-2">
                        <p className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                            {watchUserList.split(",").length > 1
                                ? "Cross-referencing watchlists..."
                                : "Scanning watchlist..."}
                        </p>
                        <LinearIndeterminate />
                    </div>
                )}

                <PickInstructions pickType={pickState.type} />
            </div>

            {/* Results Gallery */}
            {!gettingPicks && pickState.data?.length && (
                <section className="flex flex-col gap-4">
                    <div className="px-4 py-3 rounded-xl bg-[#1C1917] border border-[#302B26] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <h2 className="font-editorial text-xl text-[#F3EDE4]">
                                Watchlist Selection
                            </h2>
                            <span className="px-2 py-0.5 rounded-md bg-[#25211E] border border-[#302B26] text-[11px] font-mono-num text-[#E6B35A]">
                                {pickState.data.length} films
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <ExportLetterboxdCSV
                                data={pickState.data}
                                filename={`${
                                    pickState.type === "random"
                                        ? "letterboxd_watchlist_picks_random.csv"
                                        : "letterboxd_watchlist_picks_recommendations.csv"
                                }`}
                            />
                            {pickState.type === "recommendation" && (
                                <ExportRecs
                                    recommendations={pickState.data}
                                    userList={watchUserList}
                                    generatedDatetime={generatedDatetime}
                                    filename="letterboxd_watchlist_picks_recommendations.png"
                                    title="Letterboxd Watchlist Recommendations"
                                />
                            )}

                            {isScreenXl && (
                                <div className="ml-1 flex items-center gap-0.5 p-0.5 rounded-lg bg-[#141210] border border-[#302B26]">
                                    <Tooltip title="Poster Wall">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                cardViewDispatch({
                                                    type: "setView",
                                                    payload: { view: "grid" },
                                                })
                                            }
                                            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                                cardViewState.view === "grid"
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
                        <CarouselRecDisplay recommendations={pickState.data} />
                    ) : (
                        <RecDisplay recommendations={pickState.data} />
                    )}
                </section>
            )}
        </div>
    );
};

export default Picks;
