import { Link } from "react-router-dom";

import { PolarizingWatch } from "../../types/CompatibilityTypes";

interface PolarizingWatchCardProps {
    watch: PolarizingWatch;
    username_1: string;
    username_2: string;
}

const PolarizingWatchCard = ({
    watch,
    username_1,
    username_2,
}: PolarizingWatchCardProps) => {
    const fallbackTitle = watch.url
        .replace(/^\/film\/|\/$/g, "")
        .replace(/-/g, " ");

    return (
        <div className="group w-full flex flex-col rounded-xl overflow-hidden bg-[#1C1917] border border-[#302B26] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E05A47]/70">
            <Link
                to={`https://letterboxd.com${watch.url}`}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col"
            >
                {watch.poster ? (
                    <div className="w-full aspect-[2/3] overflow-hidden bg-[#221E1B]">
                        <img
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                            src={watch.poster}
                            alt={fallbackTitle}
                            loading="lazy"
                        />
                    </div>
                ) : (
                    <div className="w-full aspect-[2/3] p-2.5 bg-[#211D1A] flex items-center justify-center text-center">
                        <p className="font-editorial text-xs text-[#F3EDE4] capitalize break-words">
                            {fallbackTitle}
                        </p>
                    </div>
                )}
            </Link>
            <div className="px-2.5 py-2 border-t border-[#2A2521] bg-[#181513] flex flex-col gap-1">
                <div className="flex items-center justify-between gap-1 text-[11px]">
                    <span className="truncate text-[#ABA093]">{username_1}</span>
                    <span className="font-mono-num font-semibold text-[#E05A47] shrink-0">
                        {watch.user_rating_user_1}★
                    </span>
                </div>
                <div className="flex items-center justify-between gap-1 text-[11px]">
                    <span className="truncate text-[#ABA093]">{username_2}</span>
                    <span className="font-mono-num font-semibold text-[#5BC489] shrink-0">
                        {watch.user_rating_user_2}★
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PolarizingWatchCard;
