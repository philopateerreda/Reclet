import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { useSnackbar } from "notistack";

import ErasDisplay from "../Displays/ErasDisplay";
import PercentilesDisplay from "../Displays/PercentilesDisplay";
import StatsTable from "../Tables/StatsTable";

import {
    PercentilesResponse,
    SimpleStatsResponse,
} from "../../types/StatisticsTypes";

const isMobile = /Mobi|Android/i.test(navigator.userAgent);

interface ExportStatisticsProps {
    simpleStats: SimpleStatsResponse;
    percentiles: PercentilesResponse;
    currentUser: string;
    generatedDatetime: string;
}

const ExportStatistics = ({
    simpleStats,
    percentiles,
    currentUser,
    generatedDatetime,
}: ExportStatisticsProps) => {
    const { enqueueSnackbar } = useSnackbar();

    const statisticsRef = useRef<HTMLDivElement | null>(null);
    const [renderExport, setRenderExport] = useState<boolean>(false);

    const handleShareStatistics = async () => {
        setRenderExport(true);
        requestAnimationFrame(async () => {
            if (!statisticsRef.current) {
                setRenderExport(false);
                enqueueSnackbar("Statistics ref does not exist", {
                    variant: "info",
                });
                return;
            }

            try {
                const dataUrl = await toPng(statisticsRef.current, {
                    cacheBust: true,
                    backgroundColor: "#141210",
                });

                if (isMobile) {
                    const res = await fetch(dataUrl);
                    const blob = await res.blob();
                    const file = new File([blob], "letterboxd_statistics.png", {
                        type: "image/png",
                    });

                    const canShareFile = navigator.canShare?.({
                        files: [file],
                    });

                    if (canShareFile) {
                        await navigator.share({
                            files: [file],
                            title: "Letterboxd Statistics",
                        });
                    } else {
                        const link = document.createElement("a");
                        link.href = dataUrl;
                        link.download = "letterboxd_statistics.png";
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
                    link.download = "letterboxd_statistics.png";
                    link.click();
                }
            } catch (err) {
                console.error("Failed to export statistics:", err);
                enqueueSnackbar("Failed to export statistics", {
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
                        ref={statisticsRef}
                        className="p-8 bg-[#141210] text-[#F3EDE4] flex flex-col gap-6"
                        style={{
                            width: "920px",
                            minWidth: "920px",
                            maxWidth: "920px",
                        }}
                    >
                        <div className="pb-3 border-b border-[#302B26] flex justify-between items-baseline">
                            <h1 className="font-editorial text-2xl text-[#F3EDE4]">
                                Cinephile Dossier
                            </h1>
                            <h1 className="text-sm font-mono-num text-[#E05A47]">
                                @{currentUser}
                            </h1>
                        </div>

                        <PercentilesDisplay percentiles={percentiles} />

                        <StatsTable statistics={simpleStats} />

                        <ErasDisplay era_averages={simpleStats.era_averages} />

                        <div className="pt-3 border-t border-[#302B26] flex justify-between text-xs text-[#786E64] font-mono-num">
                            <span>RECLET · Letterboxd Curator</span>
                            <span>{generatedDatetime}</span>
                        </div>
                    </div>
                </div>
            )}

            <button
                type="button"
                onClick={handleShareStatistics}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-[#302B26] bg-[#221E1B] text-[#F3EDE4] hover:border-[#E05A47]/70 hover:text-[#E05A47] transition-colors cursor-pointer"
            >
                Share Dossier PNG
            </button>
        </>
    );
};

export default ExportStatistics;
