import MovieCard from "../Cards/MovieCard";

import { RecommendationResponse } from "../../types/RecommendationsTypes";

interface PredictDisplayProps {
    predictions: RecommendationResponse[];
}

const PredictDisplay = ({ predictions }: PredictDisplayProps) => {
    return (
        <section className="flex flex-col gap-4">
            <div className="px-4 py-3 rounded-xl bg-[#1C1917] border border-[#302B26] flex items-center justify-between">
                <h2 className="font-editorial text-xl text-[#F3EDE4]">
                    Predicted Ratings
                </h2>
                <span className="px-2 py-0.5 rounded-md bg-[#25211E] border border-[#302B26] text-[11px] font-mono-num text-[#E6B35A]">
                    {predictions.length} films
                </span>
            </div>
            <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {predictions.map((rec) => (
                    <MovieCard key={rec.url} recommendation={rec} />
                ))}
            </div>
        </section>
    );
};

export default PredictDisplay;
