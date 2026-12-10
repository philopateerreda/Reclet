import { useContext, useEffect, useRef } from "react";

import DefinitionModal from "./Modals/DefinitionModal";

import { MovieFilterContext } from "../contexts/MovieFilterContext";

const examplePrompts = [
    "Rainy-night neo-noir thriller from the 1990s",
    "Quiet, visually stunning Japanese drama under 2 hours",
    "Witty heist caper with a sharp ensemble cast",
    "Atmospheric sci-fi mystery with a slow burn",
];

const FilterDescription = () => {
    const context = useContext(MovieFilterContext);
    if (!context) {
        throw new Error(
            "Movie filters must be used within a MovieFilterProvider"
        );
    }
    const [state, dispatch] = context;

    const descriptionRef = useRef<HTMLTextAreaElement>(null);
    useEffect(() => {
        if (descriptionRef.current) {
            descriptionRef.current.style.height = "auto";
            descriptionRef.current.style.height = `${descriptionRef.current.scrollHeight}px`;
        }
    }, [state.description]);

    return (
        <div className="w-full flex flex-col gap-3">
            <div className="flex items-center gap-1">
                <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                    Describe the Mood or Vibe
                </span>
                <DefinitionModal
                    title="Natural Language Curation"
                    definition="Describe what you want to watch in plain language. Your prompt is interpreted by GPT-5 Nano to construct tailored filters matching your mood, era, and pacing."
                />
            </div>

            <textarea
                className="w-full resize-none px-4 py-3.5 text-sm leading-relaxed rounded-xl bg-[#221E1B] border border-[#302B26] text-[#F3EDE4] placeholder:text-[#786E64] focus:outline-none focus:border-[#E05A47] transition-colors"
                rows={2}
                ref={descriptionRef}
                id="description"
                name="description"
                placeholder="Tell the projectionist what you're in the mood for tonight..."
                value={state.description}
                onChange={(e) =>
                    dispatch({
                        type: "setDescription",
                        payload: {
                            description: e.target.value,
                        },
                    })
                }
            />

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono-num uppercase tracking-[0.12em] text-[#786E64]">
                    Try:
                </span>
                {examplePrompts.map((prompt) => (
                    <button
                        key={prompt}
                        type="button"
                        onClick={() =>
                            dispatch({
                                type: "setDescription",
                                payload: { description: prompt },
                            })
                        }
                        className="px-2.5 py-1 rounded-md text-xs bg-[#221E1B] border border-[#302B26] text-[#ABA093] hover:text-[#F3EDE4] hover:border-[#E6B35A]/60 transition-colors cursor-pointer"
                    >
                        {prompt}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FilterDescription;
