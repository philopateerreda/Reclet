import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { useSnackbar } from "notistack";
import IosShareIcon from "@mui/icons-material/IosShare";
import { Tooltip } from "@mui/material";

import { RecommendationResponse } from "../../types/RecommendationsTypes";
import { PickRecommendationResponse } from "../../types/WatchlistTypes";

const isMobile = /Mobi|Android/i.test(navigator.userAgent);

interface ExportRecsProps {
    recommendations: RecommendationResponse[] | PickRecommendationResponse[];
    userList: string;
    generatedDatetime: string;
    filename: string;
    title: string;
}

const ExportRecs = ({
    recommendations,
    userList,
    generatedDatetime,
    filename,
    title,
}: ExportRecsProps) => {
    const { enqueueSnackbar } = useSnackbar();
    const [renderExport, setRenderExport] = useState<boolean>(false);
    const exportRef = useRef<HTMLDivElement | null>(null);

    const handleExport = async () => {
        setRenderExport(true);
        requestAnimationFrame(async () => {
            if (!exportRef.current) {
                setRenderExport(false);
                enqueueSnackbar("Export ref does not exist", {
                    variant: "info",
                });
                return;
            }

            try {
                const dataUrl = await toPng(exportRef.current, {
                    cacheBust: true,
                    backgroundColor: "#141210",
                    width: 1000,
                });

                if (isMobile) {
                    const res = await fetch(dataUrl);
                    const blob = await res.blob();
                    const file = new File([blob], filename, {
                        type: "image/png",
                    });

                    const canShareFile = navigator.canShare?.({
                        files: [file],
                    });

                    if (canShareFile) {
                        await navigator.share({
                            files: [file],
                            title: title,
                        });
                    } else {
                        const link = document.createElement("a");
                        link.href = dataUrl;
                        link.download = filename;
                        link.click();
                        enqueueSnackbar(
                            "Image downloaded instead (sharing not supported).",
                            {
                                variant: "info",
                            }
                        );
                    }
                } else {
                    const link = document.createElement("a");
                    link.href = dataUrl;
                    link.download = filename;
                    link.click();
                }
            } catch (err) {
                console.error("Failed to export recommendations:", err);
                enqueueSnackbar("Failed to export recommendations", {
                    variant: "error",
                });
            }
            setRenderExport(false);
        });
    };

    return (
        <>
            {renderExport && (
                <div
                    className="absolute pointer-events-none"
                    style={{
                        top: "-99999px",
                        left: "-99999px",
                    }}
                >
                    <div
                        ref={exportRef}
                        className="p-8 bg-[#141210] text-[#F3EDE4]"
                        style={{
                            width: "1000px",
                            minWidth: "1000px",
                            maxWidth: "1000px",
                        }}
                    >
                        <div className="mb-5 pb-3 border-b border-[#302B26] flex justify-between items-baseline">
                            <h1 className="font-editorial text-2xl text-[#F3EDE4]">
                                {title}
                            </h1>
                            <h1 className="text-sm font-mono-num text-[#E05A47]">
                                {userList}
                            </h1>
                        </div>

                        <div className="grid grid-cols-3 gap-x-8 text-xs text-[#D9D0C5]">
                            <div className="space-y-1.5">
                                {recommendations
                                    .slice(0, 32)
                                    .map((rec, index) => (
                                        <p key={index}>
                                            <span className="text-[#786E64] font-mono-num">
                                                {index + 1}.
                                            </span>{" "}
                                            {rec.title} ({rec.release_year}) —{" "}
                                            <span className="text-[#E6B35A] font-mono-num">
                                                {rec.predicted_rating}★
                                            </span>
                                        </p>
                                    ))}
                            </div>
                            <div className="space-y-1.5">
                                {recommendations
                                    .slice(32, 64)
                                    .map((rec, index) => (
                                        <p key={index + 32}>
                                            <span className="text-[#786E64] font-mono-num">
                                                {index + 33}.
                                            </span>{" "}
                                            {rec.title} ({rec.release_year}) —{" "}
                                            <span className="text-[#E6B35A] font-mono-num">
                                                {rec.predicted_rating}★
                                            </span>
                                        </p>
                                    ))}
                            </div>
                            <div className="space-y-1.5">
                                {recommendations.slice(64).map((rec, index) => (
                                    <p key={index + 64}>
                                        <span className="text-[#786E64] font-mono-num">
                                            {index + 65}.
                                        </span>{" "}
                                        {rec.title} ({rec.release_year}) —{" "}
                                        <span className="text-[#E6B35A] font-mono-num">
                                            {rec.predicted_rating}★
                                        </span>
                                    </p>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-[#302B26] flex justify-between text-xs text-[#786E64] font-mono-num">
                            <span>RECLET · Letterboxd Curator</span>
                            <span>{generatedDatetime}</span>
                        </div>
                    </div>
                </div>
            )}
            <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#302B26] bg-[#221E1B] text-xs font-medium text-[#ABA093] hover:text-[#F3EDE4] hover:border-[#463F38] transition-colors cursor-pointer"
            >
                <Tooltip title="Share PNG Card">
                    <IosShareIcon sx={{ fontSize: 15 }} />
                </Tooltip>
                <span className="hidden sm:inline">Share</span>
            </button>
        </>
    );
};

export default ExportRecs;
