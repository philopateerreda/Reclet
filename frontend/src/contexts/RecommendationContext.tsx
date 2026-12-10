import { createContext, useCallback, useState } from "react";

import {
    FilterType,
    RecommendationFilterQuery,
    RecommendationPredictionQuery,
    RecommendationQuery,
    RecommendationResponse,
} from "../types/RecommendationsTypes";

const INITIAL_PREVIOUS_QUERY: RecommendationQuery = {
    usernames: [],
    genres: [],
    content_types: [],
    min_release_year: -1,
    max_release_year: -1,
    min_runtime: -1,
    max_runtime: -1,
    popularity: [],
    highly_rated: false,
    include_watchlist: true,
    allow_rewatches: false,
    model_type: "",
};

const INITIAL_PREVIOUS_FILTER_QUERY: RecommendationFilterQuery = {
    username: "",
    description: "",
};

const INITIAL_PREVIOUS_PREDICTION_QUERY: RecommendationPredictionQuery = {
    username: "",
    prediction_list: [""],
};

export interface RecommendationContextValue {
    userList: string;
    setUserList: React.Dispatch<React.SetStateAction<string>>;
    filterType: FilterType;
    setFilterType: React.Dispatch<React.SetStateAction<FilterType>>;
    loadedZipUsername: string | null;
    setLoadedZipUsername: React.Dispatch<React.SetStateAction<string | null>>;
    generatedDatetime: string;
    setGeneratedDatetime: React.Dispatch<React.SetStateAction<string>>;
    previousQuery: RecommendationQuery;
    setPreviousQuery: React.Dispatch<React.SetStateAction<RecommendationQuery>>;
    previousFilterQuery: RecommendationFilterQuery;
    setPreviousFilterQuery: React.Dispatch<
        React.SetStateAction<RecommendationFilterQuery>
    >;
    previousPredictionQuery: RecommendationPredictionQuery;
    setPreviousPredictionQuery: React.Dispatch<
        React.SetStateAction<RecommendationPredictionQuery>
    >;
    recommendations: null | RecommendationResponse[];
    setRecommendations: React.Dispatch<
        React.SetStateAction<null | RecommendationResponse[]>
    >;
    filterRecommendations: null | RecommendationResponse[];
    setFilterRecommendations: React.Dispatch<
        React.SetStateAction<null | RecommendationResponse[]>
    >;
    predictionRecommendations: null | RecommendationResponse[];
    setPredictionRecommendations: React.Dispatch<
        React.SetStateAction<null | RecommendationResponse[]>
    >;
    resetPreviousQueries: () => void;
}

export const RecommendationContext = createContext<
    RecommendationContextValue | undefined
>(undefined);

interface RecommendationProviderProps {
    children: React.ReactNode;
}

const RecommendationProvider = ({ children }: RecommendationProviderProps) => {
    const [userList, setUserList] = useState<string>("");
    const [filterType, setFilterType] = useState<FilterType>("manual");
    const [loadedZipUsername, setLoadedZipUsername] = useState<string | null>(
        null,
    );
    const [generatedDatetime, setGeneratedDatetime] = useState<string>("");
    const [previousQuery, setPreviousQuery] = useState<RecommendationQuery>(
        INITIAL_PREVIOUS_QUERY,
    );
    const [previousFilterQuery, setPreviousFilterQuery] =
        useState<RecommendationFilterQuery>(INITIAL_PREVIOUS_FILTER_QUERY);
    const [previousPredictionQuery, setPreviousPredictionQuery] =
        useState<RecommendationPredictionQuery>(
            INITIAL_PREVIOUS_PREDICTION_QUERY,
        );
    const [recommendations, setRecommendations] = useState<
        null | RecommendationResponse[]
    >(null);
    const [filterRecommendations, setFilterRecommendations] = useState<
        null | RecommendationResponse[]
    >(null);
    const [predictionRecommendations, setPredictionRecommendations] = useState<
        null | RecommendationResponse[]
    >(null);

    const resetPreviousQueries = useCallback(() => {
        setPreviousQuery(INITIAL_PREVIOUS_QUERY);
        setPreviousFilterQuery(INITIAL_PREVIOUS_FILTER_QUERY);
        setPreviousPredictionQuery(INITIAL_PREVIOUS_PREDICTION_QUERY);
    }, []);

    return (
        <RecommendationContext.Provider
            value={{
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
            }}
        >
            {children}
        </RecommendationContext.Provider>
    );
};

export default RecommendationProvider;
