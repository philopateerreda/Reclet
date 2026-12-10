import { useContext, useState } from "react";
import TuneIcon from "@mui/icons-material/Tune";
import { AnimatePresence, motion } from "framer-motion";

import DefinitionModal from "./Modals/DefinitionModal";
import FilterToggleButton from "./Buttons/FilterToggleButton";

import { MovieFilterContext } from "../contexts/MovieFilterContext";
import {
    ContentType,
    GenreType,
    PopularityType,
} from "../types/ContextTypes";

const filterPresetOptions = [
    { label: "All Films", value: "none", hint: "Unrestricted catalog" },
    { label: "Classic Cinema", value: "classic_cinema", hint: "≤ 1980 · Acclaimed" },
    { label: "Hidden Gems", value: "hidden_gems", hint: "Low-mid popularity" },
    { label: "Horror Night", value: "horror_night", hint: "1980+ · Horror" },
    { label: "Date Night", value: "date_night", hint: "1990+ · Rom-Com" },
    { label: "Epic Films", value: "epic_films", hint: "150m+ · Grand scale" },
    { label: "Animania", value: "animania", hint: "Animated features & TV" },
    { label: "Family Night", value: "family_night", hint: "1980+ · Family" },
    { label: "Educational", value: "educational", hint: "Docs & History" },
];

const genreOptions: GenreType[] = [
    { label: "Action", value: "action" },
    { label: "Adventure", value: "adventure" },
    { label: "Animation", value: "animation" },
    { label: "Comedy", value: "comedy" },
    { label: "Crime", value: "crime" },
    { label: "Documentary", value: "documentary" },
    { label: "Drama", value: "drama" },
    { label: "Family", value: "family" },
    { label: "Fantasy", value: "fantasy" },
    { label: "History", value: "history" },
    { label: "Horror", value: "horror" },
    { label: "Music", value: "music" },
    { label: "Mystery", value: "mystery" },
    { label: "Romance", value: "romance" },
    { label: "Science Fiction", value: "science_fiction" },
    { label: "TV Movie", value: "tv_movie" },
    { label: "Thriller", value: "thriller" },
    { label: "War", value: "war" },
    { label: "Western", value: "western" },
];

const contentTypeOptions: ContentType[] = [
    { label: "Movie", value: "movie" },
    { label: "TV", value: "tv" },
];

const popularityOptions: {
    label: string;
    value: PopularityType["value"];
    meta: string;
}[] = [
    { label: "High", value: "high", meta: "100k+" },
    { label: "Medium", value: "medium", meta: "25k–100k" },
    { label: "Low", value: "low", meta: "< 25k" },
];

const currentYear = new Date().getFullYear().toString();

const eraQuickPicks = [
    { label: "Any Era", min: "1920", max: currentYear },
    { label: "Classic ≤ 79", min: "1920", max: "1979" },
    { label: "80s – 90s", min: "1980", max: "1999" },
    { label: "2000s – 10s", min: "2000", max: "2019" },
    { label: "Recent 2020+", min: "2020", max: currentYear },
];

const runtimeQuickPicks = [
    { label: "Any", min: "0", max: "1200" },
    { label: "Short ≤ 90m", min: "0", max: "90" },
    { label: "Feature 90–140m", min: "90", max: "140" },
    { label: "Epic 140m+", min: "140", max: "1200" },
];

const filterDefinitions = {
    "Filter Preset":
        "Applies curated filter combinations for common film-watching moods and scenarios. Selecting a preset updates the inline fine-tuning controls below.",
    Genres: "Click genres to include or exclude them. Animation, documentary, and horror are only recommended when explicitly selected.",
    "Content Types":
        "Filter between feature films and TV entries as indexed by TMDB.",
    "Release Year":
        "Includes films released within the specified year range (inclusive).",
    Runtime:
        "Includes films with a runtime in minutes within the specified range (inclusive).",
    Popularity:
        "Based on Letterboxd rating counts: Low (<25k), Medium (25k–100k), High (>100k).",
};

interface FiltersProps {
    allowRewatches: boolean;
}

const Filters = ({ allowRewatches }: FiltersProps) => {
    const context = useContext(MovieFilterContext);
    if (!context) {
        throw new Error(
            "Movie filters must be used within a MovieFilterProvider"
        );
    }
    const [state, dispatch] = context;
    const [fineTuneOpen, setFineTuneOpen] = useState(false);

    const presetHandler = (presetValue: string) => {
        switch (presetValue) {
            case "animania":
                dispatch({ type: "setAnimaniaPreset" });
                break;
            case "classic_cinema":
                dispatch({ type: "setClassicCinemaPreset" });
                break;
            case "date_night":
                dispatch({ type: "setDateNightPreset" });
                break;
            case "educational":
                dispatch({ type: "setEducationalPreset" });
                break;
            case "epic_films":
                dispatch({ type: "setEpicFilmsPreset" });
                break;
            case "family_night":
                dispatch({ type: "setFamilyNightPreset" });
                break;
            case "hidden_gems":
                dispatch({ type: "setHiddenGemsPreset" });
                break;
            case "horror_night":
                dispatch({ type: "setHorrorNightPreset" });
                break;
            case "none":
                dispatch({ type: "reset" });
                break;
            default:
                break;
        }
    };

    const toggleGenre = (genre: GenreType) => {
        const exists = state.genres.some((g) => g.value === genre.value);
        const updated = exists
            ? state.genres.filter((g) => g.value !== genre.value)
            : [...state.genres, genre];
        dispatch({ type: "setGenres", payload: { genres: updated } });
    };

    const toggleContentType = (ct: ContentType) => {
        const exists = state.contentTypes.some((c) => c.value === ct.value);
        const updated = exists
            ? state.contentTypes.filter((c) => c.value !== ct.value)
            : [...state.contentTypes, ct];
        dispatch({
            type: "setContentTypes",
            payload: { contentTypes: updated },
        });
    };

    const togglePopularity = (pop: PopularityType) => {
        const exists = state.popularity.some((p) => p.value === pop.value);
        const updated = exists
            ? state.popularity.filter((p) => p.value !== pop.value)
            : [...state.popularity, pop];
        dispatch({ type: "setPopularity", payload: { popularity: updated } });
    };

    return (
        <div className="w-full flex flex-col gap-5">
            {/* Curated Mood Presets Shelf */}
            <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                            Curated Moods
                        </span>
                        <DefinitionModal
                            title="Curated Moods"
                            definition={filterDefinitions["Filter Preset"]}
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => dispatch({ type: "reset" })}
                        className="text-[11px] font-mono-num uppercase tracking-[0.1em] text-[#786E64] hover:text-[#E05A47] transition-colors cursor-pointer"
                    >
                        Reset All
                    </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                    {filterPresetOptions.map((preset) => {
                        const active = state.filterPreset.value === preset.value;
                        return (
                            <button
                                key={preset.value}
                                type="button"
                                onClick={() => {
                                    dispatch({
                                        type: "setFilterPreset",
                                        payload: {
                                            filterPreset: {
                                                label: preset.label,
                                                value: preset.value,
                                            },
                                        },
                                    });
                                    presetHandler(preset.value);
                                }}
                                className={`text-left px-3 py-2.5 rounded-lg border transition-all duration-150 cursor-pointer flex flex-col gap-0.5 ${
                                    active
                                        ? "bg-[#E05A47]/15 border-[#E05A47] text-[#F3EDE4]"
                                        : "bg-[#221E1B] border-[#302B26] text-[#ABA093] hover:border-[#4A423A] hover:text-[#F3EDE4]"
                                }`}
                            >
                                <span className="text-xs font-semibold leading-tight">
                                    {preset.label}
                                </span>
                                <span
                                    className={`text-[10px] font-mono-num ${
                                        active
                                            ? "text-[#F0B9B0]"
                                            : "text-[#786E64]"
                                    }`}
                                >
                                    {preset.hint}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Screening Preferences + Inline Fine-Tune Bar */}
            <div className="pt-4 border-t border-[#2C2722] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                    <FilterToggleButton
                        text="Highly Rated"
                        isActive={state.highlyRated}
                        onClick={() =>
                            dispatch({
                                type: "setHighlyRated",
                                payload: { highlyRated: !state.highlyRated },
                            })
                        }
                    />
                    <FilterToggleButton
                        text="Include Watchlist"
                        isActive={state.includeWatchlist}
                        onClick={() =>
                            dispatch({
                                type: "setIncludeWatchlist",
                                payload: {
                                    includeWatchlist: !state.includeWatchlist,
                                },
                            })
                        }
                    />
                    {allowRewatches && (
                        <FilterToggleButton
                            text="Allow Rewatches"
                            isActive={state.allowRewatches}
                            onClick={() =>
                                dispatch({
                                    type: "setAllowRewatches",
                                    payload: {
                                        allowRewatches: !state.allowRewatches,
                                    },
                                })
                            }
                        />
                    )}
                </div>

                {/* Inline Expandable Fine-Tune Button */}
                <button
                    type="button"
                    onClick={() => setFineTuneOpen(!fineTuneOpen)}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
                        fineTuneOpen
                            ? "bg-[#2C2621] border-[#E6B35A]/60 text-[#E6B35A]"
                            : "bg-[#221E1B] border-[#302B26] text-[#F3EDE4] hover:border-[#4A423A]"
                    }`}
                >
                    <TuneIcon sx={{ fontSize: 15 }} />
                    <span>
                        {fineTuneOpen
                            ? "Hide Fine-Tuning"
                            : "Fine-Tune Filters"}
                    </span>
                    <span className="font-mono-num text-[10px] px-1.5 py-0.5 rounded bg-[#141210] text-[#ABA093]">
                        {state.genres.length}G · {state.minReleaseYear}–
                        {state.maxReleaseYear}
                    </span>
                </button>
            </div>

            {/* Inline Fine-Tuning Studio (No Slide-Out Drawer!) */}
            <AnimatePresence initial={false}>
                {fineTuneOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="p-5 rounded-xl bg-[#161412] border border-[#2C2722] flex flex-col gap-6">
                            {/* 01 · Genres Chip Cloud */}
                            <div className="flex flex-col gap-2.5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                                            01 · Genres ({state.genres.length}/
                                            {genreOptions.length})
                                        </span>
                                        <DefinitionModal
                                            title="Genres"
                                            definition={
                                                filterDefinitions["Genres"]
                                            }
                                        />
                                    </div>
                                    <div className="flex items-center gap-3 text-[11px] font-mono-num">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                dispatch({
                                                    type: "setGenres",
                                                    payload: {
                                                        genres: genreOptions,
                                                    },
                                                })
                                            }
                                            className="text-[#ABA093] hover:text-[#F3EDE4] cursor-pointer"
                                        >
                                            All
                                        </button>
                                        <span className="text-[#3D3630]">/</span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                dispatch({
                                                    type: "setGenres",
                                                    payload: { genres: [] },
                                                })
                                            }
                                            className="text-[#ABA093] hover:text-[#E05A47] cursor-pointer"
                                        >
                                            None
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    {genreOptions.map((genre) => {
                                        const selected = state.genres.some(
                                            (g) => g.value === genre.value
                                        );
                                        return (
                                            <button
                                                key={genre.value}
                                                type="button"
                                                onClick={() =>
                                                    toggleGenre(genre)
                                                }
                                                className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                                                    selected
                                                        ? "bg-[#E05A47]/15 border-[#E05A47]/60 text-[#F3EDE4]"
                                                        : "bg-[#1E1B18] border-[#2C2722] text-[#786E64] hover:text-[#ABA093] hover:border-[#3D3630]"
                                                }`}
                                            >
                                                {genre.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 02 · Era & Runtime Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#26221E]">
                                {/* Release Year */}
                                <div className="flex flex-col gap-2.5">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                                            02 · Release Year
                                        </span>
                                        <DefinitionModal
                                            title="Release Year"
                                            definition={
                                                filterDefinitions[
                                                    "Release Year"
                                                ]
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {eraQuickPicks.map((pick) => {
                                            const active =
                                                state.minReleaseYear ===
                                                    pick.min &&
                                                state.maxReleaseYear ===
                                                    pick.max;
                                            return (
                                                <button
                                                    key={pick.label}
                                                    type="button"
                                                    onClick={() => {
                                                        dispatch({
                                                            type: "setMinReleaseYear",
                                                            payload: {
                                                                minReleaseYear:
                                                                    pick.min,
                                                            },
                                                        });
                                                        dispatch({
                                                            type: "setMaxReleaseYear",
                                                            payload: {
                                                                maxReleaseYear:
                                                                    pick.max,
                                                            },
                                                        });
                                                    }}
                                                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono-num border transition-colors cursor-pointer ${
                                                        active
                                                            ? "bg-[#E6B35A]/15 border-[#E6B35A]/60 text-[#E6B35A]"
                                                            : "bg-[#1E1B18] border-[#2C2722] text-[#ABA093] hover:border-[#3D3630]"
                                                    }`}
                                                >
                                                    {pick.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                        <input
                                            className="w-24 px-3 py-1.5 text-center text-xs font-mono-num rounded-lg bg-[#221E1B] border border-[#302B26] text-[#F3EDE4] focus:outline-none focus:border-[#E05A47]"
                                            type="text"
                                            aria-label="Minimum release year"
                                            value={state.minReleaseYear}
                                            onChange={(e) =>
                                                dispatch({
                                                    type: "setMinReleaseYear",
                                                    payload: {
                                                        minReleaseYear:
                                                            e.target.value,
                                                    },
                                                })
                                            }
                                        />
                                        <span className="text-xs font-mono-num text-[#786E64]">
                                            —
                                        </span>
                                        <input
                                            className="w-24 px-3 py-1.5 text-center text-xs font-mono-num rounded-lg bg-[#221E1B] border border-[#302B26] text-[#F3EDE4] focus:outline-none focus:border-[#E05A47]"
                                            type="text"
                                            aria-label="Maximum release year"
                                            value={state.maxReleaseYear}
                                            onChange={(e) =>
                                                dispatch({
                                                    type: "setMaxReleaseYear",
                                                    payload: {
                                                        maxReleaseYear:
                                                            e.target.value,
                                                    },
                                                })
                                            }
                                        />
                                    </div>
                                </div>

                                {/* Runtime */}
                                <div className="flex flex-col gap-2.5">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                                            03 · Runtime (min)
                                        </span>
                                        <DefinitionModal
                                            title="Runtime"
                                            definition={
                                                filterDefinitions["Runtime"]
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {runtimeQuickPicks.map((pick) => {
                                            const active =
                                                state.minRuntime === pick.min &&
                                                state.maxRuntime === pick.max;
                                            return (
                                                <button
                                                    key={pick.label}
                                                    type="button"
                                                    onClick={() => {
                                                        dispatch({
                                                            type: "setMinRuntime",
                                                            payload: {
                                                                minRuntime:
                                                                    pick.min,
                                                            },
                                                        });
                                                        dispatch({
                                                            type: "setMaxRuntime",
                                                            payload: {
                                                                maxRuntime:
                                                                    pick.max,
                                                            },
                                                        });
                                                    }}
                                                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono-num border transition-colors cursor-pointer ${
                                                        active
                                                            ? "bg-[#E6B35A]/15 border-[#E6B35A]/60 text-[#E6B35A]"
                                                            : "bg-[#1E1B18] border-[#2C2722] text-[#ABA093] hover:border-[#3D3630]"
                                                    }`}
                                                >
                                                    {pick.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                        <input
                                            className="w-24 px-3 py-1.5 text-center text-xs font-mono-num rounded-lg bg-[#221E1B] border border-[#302B26] text-[#F3EDE4] focus:outline-none focus:border-[#E05A47]"
                                            type="text"
                                            aria-label="Minimum runtime"
                                            value={state.minRuntime}
                                            onChange={(e) =>
                                                dispatch({
                                                    type: "setMinRuntime",
                                                    payload: {
                                                        minRuntime:
                                                            e.target.value,
                                                    },
                                                })
                                            }
                                        />
                                        <span className="text-xs font-mono-num text-[#786E64]">
                                            —
                                        </span>
                                        <input
                                            className="w-24 px-3 py-1.5 text-center text-xs font-mono-num rounded-lg bg-[#221E1B] border border-[#302B26] text-[#F3EDE4] focus:outline-none focus:border-[#E05A47]"
                                            type="text"
                                            aria-label="Maximum runtime"
                                            value={state.maxRuntime}
                                            onChange={(e) =>
                                                dispatch({
                                                    type: "setMaxRuntime",
                                                    payload: {
                                                        maxRuntime:
                                                            e.target.value,
                                                    },
                                                })
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* 04 · Popularity & Format Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#26221E]">
                                {/* Popularity */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                                            04 · Popularity
                                        </span>
                                        <DefinitionModal
                                            title="Popularity"
                                            definition={
                                                filterDefinitions["Popularity"]
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {popularityOptions.map((pop) => {
                                            const selected =
                                                state.popularity.some(
                                                    (p) => p.value === pop.value
                                                );
                                            return (
                                                <button
                                                    key={pop.value}
                                                    type="button"
                                                    onClick={() =>
                                                        togglePopularity({
                                                            label: pop.label,
                                                            value: pop.value,
                                                        })
                                                    }
                                                    className={`px-3 py-1.5 rounded-lg text-xs border transition-colors flex items-center gap-1.5 cursor-pointer ${
                                                        selected
                                                            ? "bg-[#5BC489]/15 border-[#5BC489]/60 text-[#F3EDE4]"
                                                            : "bg-[#1E1B18] border-[#2C2722] text-[#786E64] hover:text-[#ABA093]"
                                                    }`}
                                                >
                                                    <span className="font-medium">
                                                        {pop.label}
                                                    </span>
                                                    <span className="font-mono-num text-[10px] opacity-75">
                                                        {pop.meta}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Content Type */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                                            05 · Format
                                        </span>
                                        <DefinitionModal
                                            title="Content Types"
                                            definition={
                                                filterDefinitions[
                                                    "Content Types"
                                                ]
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {contentTypeOptions.map((ct) => {
                                            const selected =
                                                state.contentTypes.some(
                                                    (c) => c.value === ct.value
                                                );
                                            return (
                                                <button
                                                    key={ct.value}
                                                    type="button"
                                                    onClick={() =>
                                                        toggleContentType(ct)
                                                    }
                                                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                                                        selected
                                                            ? "bg-[#5BC489]/15 border-[#5BC489]/60 text-[#F3EDE4]"
                                                            : "bg-[#1E1B18] border-[#2C2722] text-[#786E64] hover:text-[#ABA093]"
                                                    }`}
                                                >
                                                    {ct.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Filters;
