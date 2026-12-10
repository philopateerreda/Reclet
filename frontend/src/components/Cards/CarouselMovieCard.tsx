import { Link } from "react-router-dom";

import {
    PickRandomResponse,
    PickRecommendationResponse,
} from "../../types/WatchlistTypes";
import { RecommendationResponse } from "../../types/RecommendationsTypes";

interface CarouselMovieCardProps {
    recommendation:
        | RecommendationResponse
        | PickRandomResponse
        | PickRecommendationResponse;
}

const CarouselMovieCard = ({ recommendation }: CarouselMovieCardProps) => {
    const hasRating = "predicted_rating" in recommendation;

    return (
        <div className="group h-fit w-44 mx-auto flex flex-col rounded-xl overflow-hidden bg-[#1C1917] border border-[#302B26] transition-all duration-200 hover:-translate-y-1 hover:border-[#E05A47]/80">
            <Link
                to={`https://letterboxd.com${recommendation.url}`}
                target="_blank"
                rel="noreferrer"
                className="h-full flex flex-col"
            >
                <div className="relative w-full aspect-[2/3] overflow-hidden bg-[#221E1B]">
                    {recommendation.poster ? (
                        <img
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                            src={recommendation.poster}
                            alt={recommendation.title}
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-full h-full p-4 flex flex-col items-center justify-center text-center gap-2 bg-[#211D1A]">
                            <p className="font-editorial text-base text-[#F3EDE4] line-clamp-4 leading-snug">
                                {recommendation.title}
                            </p>
                        </div>
                    )}
                    {hasRating && (
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#141210]/88 backdrop-blur-sm border border-[#3D3630] text-[11px] font-mono-num font-semibold text-[#E6B35A]">
                            {recommendation.predicted_rating}★
                        </div>
                    )}
                </div>

                <div className="p-2.5 border-t border-[#2A2521] flex flex-col gap-0.5">
                    <h3 className="text-xs font-medium text-[#F3EDE4] group-hover:text-[#E05A47] transition-colors line-clamp-1">
                        {recommendation.title}
                    </h3>
                    <div className="flex items-center justify-between text-[10px] font-mono-num text-[#786E64]">
                        <span>{recommendation.release_year || "—"}</span>
                        {recommendation.runtime ? (
                            <span>{recommendation.runtime}m</span>
                        ) : null}
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default CarouselMovieCard;
