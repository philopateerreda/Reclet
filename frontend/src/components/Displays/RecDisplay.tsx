import MovieCard from "../Cards/MovieCard";

import {
    PickRandomResponse,
    PickRecommendationResponse,
} from "../../types/WatchlistTypes";
import { RecommendationResponse } from "../../types/RecommendationsTypes";

interface RecDisplayProps {
    recommendations:
        | RecommendationResponse[]
        | PickRandomResponse[]
        | PickRecommendationResponse[];
}

const RecDisplay = ({ recommendations }: RecDisplayProps) => {
    return (
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {recommendations.map((rec) => (
                <MovieCard key={rec.url} recommendation={rec} />
            ))}
        </div>
    );
};

export default RecDisplay;
