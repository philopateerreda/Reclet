import { useState } from "react";

import ErasLineChart from "../Charts/ErasLineChart";
import GenresRadarChart from "../Charts/GenresRadarChart";
import PolarizingWatchCard from "../Cards/PolarizingWatchCard";
import SharedFavoriteCard from "../Cards/SharedFavoriteCard";

import LightbulbIcon from "@mui/icons-material/Lightbulb";

import { CompatibilityResponse } from "../../types/CompatibilityTypes";

interface CompatibilityDisplayProps {
    compatibility: CompatibilityResponse;
}

const CompatibilityDisplay = ({ compatibility }: CompatibilityDisplayProps) => {
    const [showMethodology, setShowMethodology] = useState<boolean>(false);

    const scores = [
        {
            kicker: "01 · Overall",
            label: "Film Compatibility",
            score: compatibility.film_compatibility_score,
            desc: "Similarity between rating patterns across films with comparable traits.",
            barColor: "bg-[#E05A47]",
            textColor: "text-[#E05A47]",
        },
        {
            kicker: "02 · Taste Shape",
            label: "Genre Compatibility",
            score: compatibility.genre_compatibility_score,
            desc: "Overlapping area between both users' genre rating polygons.",
            barColor: "bg-[#E6B35A]",
            textColor: "text-[#E6B35A]",
        },
        {
            kicker: "03 · Time Period",
            label: "Era Compatibility",
            score: compatibility.era_compatibility_score,
            desc: "Alignment of average ratings across cinema release decades.",
            barColor: "bg-[#5BC489]",
            textColor: "text-[#5BC489]",
        },
    ];

    return (
        <div className="w-full flex flex-col gap-6">
            {/* Match Header Bar */}
            <div className="px-5 py-4 rounded-xl bg-[#1C1917] border border-[#302B26] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#E05A47]/15 border border-[#E05A47]/40 text-xs font-mono-num font-medium text-[#E05A47]">
                        @{compatibility.username_1}
                    </span>
                    <span className="font-editorial italic text-base text-[#786E64]">
                        vs
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#5BC489]/15 border border-[#5BC489]/40 text-xs font-mono-num font-medium text-[#5BC489]">
                        @{compatibility.username_2}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setShowMethodology(!showMethodology)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                        showMethodology
                            ? "bg-[#E6B35A]/15 border-[#E6B35A]/50 text-[#E6B35A]"
                            : "bg-[#221E1B] border-[#302B26] text-[#ABA093] hover:text-[#F3EDE4]"
                    }`}
                >
                    <LightbulbIcon sx={{ fontSize: 15 }} />
                    <span>
                        {showMethodology
                            ? "Hide Methodology"
                            : "How Scores Work"}
                    </span>
                </button>
            </div>

            {/* 3-Column Visual Scoreboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {scores.map((item) => (
                    <div
                        key={item.label}
                        className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col justify-between gap-4"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#786E64]">
                                {item.kicker}
                            </span>
                            <span className="text-xs font-medium text-[#ABA093]">
                                {item.label}
                            </span>
                        </div>

                        <div className="flex items-baseline gap-1.5">
                            <span
                                className={`font-mono-num text-5xl font-semibold leading-none ${item.textColor}`}
                            >
                                {item.score}
                            </span>
                            <span className="font-mono-num text-sm text-[#786E64]">
                                / 100
                            </span>
                        </div>

                        <div className="w-full h-1.5 rounded-full bg-[#2A2521] overflow-hidden">
                            <div
                                className={`h-full rounded-full ${item.barColor}`}
                                style={{
                                    width: `${Math.min(
                                        100,
                                        Math.max(0, Number(item.score))
                                    )}%`,
                                }}
                            />
                        </div>

                        {showMethodology && (
                            <p className="text-xs leading-relaxed text-[#ABA093] pt-2 border-t border-[#2A2521]">
                                {item.desc}
                            </p>
                        )}
                    </div>
                ))}
            </div>

            {/* 2-Column Analytical Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <section className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26]">
                    <GenresRadarChart data={compatibility.genre_preferences} />
                </section>
                <section className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26]">
                    <ErasLineChart data={compatibility.era_preferences} />
                </section>
            </div>

            {/* Shared Favorites Poster Wall */}
            <section className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#2C2722]">
                    <div>
                        <span className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                            Common Ground · 4.5★+
                        </span>
                        <h2 className="font-editorial text-2xl text-[#F3EDE4] mt-0.5">
                            Shared Favorites
                        </h2>
                    </div>
                    {compatibility.shared_favorites && (
                        <span className="px-2.5 py-0.5 rounded-md bg-[#25211E] border border-[#302B26] text-xs font-mono-num text-[#E6B35A]">
                            {compatibility.shared_favorites.length} films
                        </span>
                    )}
                </div>

                {compatibility.shared_favorites ? (
                    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3">
                        {compatibility.shared_favorites.map((favorite) => (
                            <SharedFavoriteCard
                                key={favorite.url}
                                favorite={favorite}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-[#786E64]">
                        No films rated 4.5★ or higher by both{" "}
                        <span className="text-[#E05A47]">
                            {compatibility.username_1}
                        </span>{" "}
                        and{" "}
                        <span className="text-[#5BC489]">
                            {compatibility.username_2}
                        </span>
                        .
                    </p>
                )}
            </section>

            {/* Polarizing Watches */}
            <section className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col gap-4">
                <div className="pb-3 border-b border-[#2C2722]">
                    <span className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#E05A47]">
                        Biggest Disagreements
                    </span>
                    <h2 className="font-editorial text-2xl text-[#F3EDE4] mt-0.5">
                        Polarizing Watches
                    </h2>
                </div>

                {compatibility.polarizing_watches ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3.5">
                        {compatibility.polarizing_watches.map((watch) => (
                            <PolarizingWatchCard
                                key={watch.url}
                                watch={watch}
                                username_1={compatibility.username_1}
                                username_2={compatibility.username_2}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-[#786E64]">
                        No films where ratings from{" "}
                        <span className="text-[#E05A47]">
                            {compatibility.username_1}
                        </span>{" "}
                        and{" "}
                        <span className="text-[#5BC489]">
                            {compatibility.username_2}
                        </span>{" "}
                        differed by 2 stars or more.
                    </p>
                )}
            </section>
        </div>
    );
};

export default CompatibilityDisplay;
