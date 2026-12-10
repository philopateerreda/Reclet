import { useContext } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

import DefinitionModal from "./Modals/DefinitionModal";

import { MovieFilterContext } from "../contexts/MovieFilterContext";

const MoviePredict = () => {
    const context = useContext(MovieFilterContext);
    if (!context) {
        throw new Error(
            "Movie filters must be used within a MovieFilterProvider"
        );
    }
    const [state, dispatch] = context;

    const handleChange = (index: number, value: string) => {
        const newList = [...state.predictionList];
        newList[index] = value;
        dispatch({
            type: "setPredictionList",
            payload: { predictionList: newList },
        });
    };

    const handleAdd = () => {
        if (state.predictionList.length >= 10) return;
        dispatch({
            type: "setPredictionList",
            payload: { predictionList: [...state.predictionList, ""] },
        });
    };

    const handleRemove = (index: number) => {
        const newList = state.predictionList.filter((_, i) => i !== index);
        dispatch({
            type: "setPredictionList",
            payload: { predictionList: newList },
        });
    };

    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                    <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                        Letterboxd Film URLs ({state.predictionList.length}/10)
                    </span>
                    <DefinitionModal
                        title="Rating Prediction"
                        definition="Paste up to 10 Letterboxd film URLs to estimate what star rating you would give each movie based on your taste profile. Newly released films may not yet be indexed."
                    />
                </div>
                {state.predictionList.length < 10 && (
                    <button
                        type="button"
                        onClick={handleAdd}
                        className="px-2.5 py-1 rounded-md border border-[#302B26] bg-[#221E1B] text-xs font-medium text-[#E6B35A] hover:border-[#E6B35A]/60 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                        <AddIcon sx={{ fontSize: 14 }} />
                        <span>Add Film</span>
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {state.predictionList &&
                    state.predictionList.map((url, index) => (
                        <div key={index} className="relative flex items-center">
                            <span className="absolute left-3 text-[11px] font-mono-num text-[#786E64]">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <input
                                className="w-full pl-9 pr-9 py-2.5 text-sm rounded-lg bg-[#221E1B] border border-[#302B26] text-[#F3EDE4] placeholder:text-[#786E64] focus:outline-none focus:border-[#E05A47] transition-colors"
                                type="text"
                                placeholder="https://letterboxd.com/film/..."
                                value={url}
                                onChange={(e) =>
                                    handleChange(index, e.target.value)
                                }
                            />
                            {index > 0 && (
                                <button
                                    type="button"
                                    aria-label="Remove film URL"
                                    onClick={() => handleRemove(index)}
                                    className="absolute right-2 p-1 rounded-md text-[#786E64] hover:text-[#E05A47] hover:bg-[#2E2925] transition-colors cursor-pointer"
                                >
                                    <RemoveIcon sx={{ fontSize: 15 }} />
                                </button>
                            )}
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default MoviePredict;
