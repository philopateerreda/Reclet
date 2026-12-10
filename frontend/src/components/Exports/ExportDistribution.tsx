import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { useSnackbar } from "notistack";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";

import DistributionChart from "../Charts/DistributionChart";
import LinearIndeterminate from "../LinearIndeterminate";

import { sleep } from "../../Utils";

import { DistributionResponse } from "../../types/StatisticsTypes";

const isMobile = /Mobi|Android/i.test(navigator.userAgent);

interface ExportDistributionProps {
    distribution: DistributionResponse;
    currentUser: string;
    generatedDatetime: string;
}

const ExportDistribution = ({
    distribution,
    currentUser,
    generatedDatetime,
}: ExportDistributionProps) => {
    const { enqueueSnackbar } = useSnackbar();

    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);

    const [modalWidth, setModalWidth] = useState(
        window.innerWidth > 600 ? 400 : 300
    );
    useEffect(() => {
        const handleResize = () => {
            setModalWidth(window.innerWidth > 600 ? 400 : 300);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);
    const style = {
        position: "absolute" as const,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: modalWidth,
        bgcolor: "#1C1917",
        border: "1px solid #3D3630",
        borderRadius: "14px",
        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.72)",
        p: 4,
        outline: "none",
    };

    const distributionRef = useRef<HTMLDivElement | null>(null);
    const [renderExport, setRenderExport] = useState<boolean>(false);

    const handleDownloadDistribution = async () => {
        setRenderExport(true);
        requestAnimationFrame(async () => {
            if (!distributionRef.current) {
                setRenderExport(false);
                enqueueSnackbar("Distribution ref does not exist", {
                    variant: "info",
                });
                return;
            }
            setOpen(true);
            await sleep(1750);
            setOpen(false);

            try {
                const dataUrl = await toPng(distributionRef.current, {
                    cacheBust: true,
                    backgroundColor: "#141210",
                });

                if (isMobile) {
                    const res = await fetch(dataUrl);
                    const blob = await res.blob();
                    const file = new File(
                        [blob],
                        "letterboxd_distribution.png",
                        {
                            type: "image/png",
                        }
                    );

                    const canShareFile = navigator.canShare?.({
                        files: [file],
                    });

                    if (canShareFile) {
                        await navigator.share({
                            files: [file],
                            title: "Rating Distribution",
                        });
                    } else {
                        const link = document.createElement("a");
                        link.href = dataUrl;
                        link.download = "letterboxd_distribution.png";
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
                    link.download = "letterboxd_distribution.png";
                    link.click();
                }
            } catch (err) {
                console.error("Failed to export distribution:", err);
                enqueueSnackbar("Failed to export distribution", {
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
                        ref={distributionRef}
                        className="p-6 bg-[#141210] text-[#F3EDE4]"
                        style={{
                            width: "640px",
                            minWidth: "640px",
                            maxWidth: "640px",
                        }}
                    >
                        <div className="mx-auto" id="distribution-chart">
                            <h3 className="font-editorial text-xl text-[#F3EDE4] mb-2">
                                {`@${currentUser}'s Rating Distribution`}
                            </h3>
                            <DistributionChart data={distribution} />
                        </div>

                        <div className="mt-3 pt-3 border-t border-[#302B26] flex justify-between text-xs text-[#786E64] font-mono-num">
                            <span>RECLET · Letterboxd Curator</span>
                            <span>{generatedDatetime}</span>
                        </div>
                    </div>
                </div>
            )}

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                slotProps={{
                    backdrop: {
                        sx: {
                            backgroundColor: "rgba(10, 9, 8, 0.75)",
                            backdropFilter: "blur(6px)",
                        },
                    },
                }}
            >
                <Box sx={style}>
                    <p className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093] text-center mb-4">
                        Rendering chart export...
                    </p>
                    <LinearIndeterminate />
                </Box>
            </Modal>

            <button
                type="button"
                onClick={handleDownloadDistribution}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-[#302B26] bg-[#221E1B] text-[#ABA093] hover:border-[#E05A47]/70 hover:text-[#F3EDE4] transition-colors cursor-pointer"
            >
                Share Chart PNG
            </button>
        </>
    );
};

export default ExportDistribution;
