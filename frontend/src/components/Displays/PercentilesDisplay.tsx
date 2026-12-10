import { PercentilesResponse } from "../../types/StatisticsTypes";

interface PercentileDisplayProps {
    percentiles: PercentilesResponse;
}

const PercentilesDisplay = ({ percentiles }: PercentileDisplayProps) => {
    const percentileItems = [
        {
            label: "Avg User Rating",
            statistic: "average user rating",
            value: percentiles["user_rating_percentile"],
        },
        {
            label: "Community Rating",
            statistic: "average Letterboxd rating",
            value: percentiles["letterboxd_rating_percentile"],
        },
        {
            label: "Rating Differential",
            statistic: "average rating differential",
            value: percentiles["rating_differential_percentile"],
        },
        {
            label: "Catalog Popularity",
            statistic: "average rating count",
            value: percentiles["letterboxd_rating_count_percentile"],
        },
    ];

    const getStyleRatingText = (percentile: number) => {
        if (percentile > 80) return "Fanatic";
        if (percentile > 60) return "Enthusiast";
        if (percentile > 40) return "Fair";
        if (percentile > 20) return "Critic";
        return "Hater";
    };

    const getStyleDefinitionText = (percentile: number) => {
        if (percentile > 80)
            return "You tend to love movies significantly more than the average viewer.";
        if (percentile > 60)
            return "You tend to rate most films higher than the Letterboxd consensus.";
        if (percentile > 40)
            return "Your ratings stay closely aligned with the Letterboxd average.";
        if (percentile > 20)
            return "You hold a sharper critical bar than most Letterboxd viewers.";
        return "You are a fierce critic, rating well below the community average.";
    };

    const getObscurityRatingText = (percentile: number) => {
        if (percentile > 80) return "Mainstream";
        if (percentile > 60) return "Popular";
        if (percentile > 40) return "Balanced";
        if (percentile > 25) return "Niche";
        if (percentile > 10) return "Cult";
        return "Obscure";
    };

    const getObscurityDefinitionText = (percentile: number) => {
        if (percentile > 80)
            return "Your diary gravitates toward widely seen marquee releases.";
        if (percentile > 60)
            return "You mostly watch well-known, popular favorites across cinema.";
        if (percentile > 40)
            return "You balance popular releases with deeper catalog cuts.";
        if (percentile > 25)
            return "You routinely seek out films many casual viewers haven't seen.";
        if (percentile > 10)
            return "You gravitate toward cult classics and uncommon deep cuts.";
        return "You live in the deep archives, watching genuinely obscure cinema.";
    };

    const superlativeItems = [
        {
            kicker: "Archetype 01",
            superlative: "Rating Temperament",
            value: getStyleRatingText(
                percentiles["rating_differential_percentile"]
            ),
            definition: getStyleDefinitionText(
                percentiles["rating_differential_percentile"]
            ),
            accent: "text-[#E05A47]",
        },
        {
            kicker: "Archetype 02",
            superlative: "Discovery Depth",
            value: getObscurityRatingText(
                percentiles["letterboxd_rating_count_percentile"]
            ),
            definition: getObscurityDefinitionText(
                percentiles["letterboxd_rating_count_percentile"]
            ),
            accent: "text-[#E6B35A]",
        },
    ];

    return (
        <div className="w-full flex flex-col gap-6">
            {/* Editorial Archetype Hero Pair */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {superlativeItems.map((item) => (
                    <div
                        key={item.superlative}
                        className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col justify-between gap-3"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                                {item.kicker}
                            </span>
                            <span className="text-[11px] font-medium text-[#ABA093]">
                                {item.superlative}
                            </span>
                        </div>
                        <p
                            className={`font-editorial text-5xl tracking-tight leading-none ${item.accent}`}
                        >
                            {item.value}
                        </p>
                        <p className="text-sm leading-relaxed text-[#ABA093]">
                            {item.definition}
                        </p>
                    </div>
                ))}
            </div>

            {/* 4-Column Percentile Progress Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {percentileItems.map((item) => (
                    <div
                        key={item.label}
                        className="p-4 rounded-xl bg-[#1C1917] border border-[#302B26] flex flex-col justify-between gap-3"
                    >
                        <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[11px] font-mono-num uppercase tracking-[0.08em] text-[#ABA093]">
                                {item.label}
                            </span>
                            <span className="font-mono-num text-lg font-semibold text-[#F3EDE4]">
                                {item.value}%
                            </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#2A2521] overflow-hidden">
                            <div
                                className="h-full rounded-full bg-[#E05A47]"
                                style={{
                                    width: `${Math.min(
                                        100,
                                        Math.max(0, Number(item.value))
                                    )}%`,
                                }}
                            />
                        </div>
                        <p className="text-[11px] leading-relaxed text-[#786E64]">
                            Higher than{" "}
                            <span className="text-[#F3EDE4] font-medium">
                                {item.value}%
                            </span>{" "}
                            of Letterboxd profiles.
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PercentilesDisplay;
