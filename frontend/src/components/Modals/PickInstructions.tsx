import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";

import { PickType } from "../../types/WatchlistTypes";

interface PickInstructionsProps {
    pickType: PickType;
}

const PickInstructions = ({ pickType }: PickInstructionsProps) => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [modalWidth, setModalWidth] = useState(
        window.innerWidth > 600 ? 440 : 320
    );
    useEffect(() => {
        const handleResize = () => {
            setModalWidth(window.innerWidth > 600 ? 440 : 320);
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
        p: 3.5,
        outline: "none",
    };

    const primaryText =
        pickType === "random"
            ? "Enter one or more Letterboxd usernames to pull random titles straight from their watchlists."
            : "Enter one or more Letterboxd usernames to rank their watchlist by predicted enjoyment.";

    const secondaryText =
        "Use comma-separated usernames for group movie nights, and toggle Overlap Only to stick to films on every person's watchlist.";

    return (
        <div className="w-full">
            <div className="hidden md:flex items-start justify-between gap-4 pt-3 border-t border-[#2C2722] text-xs leading-relaxed text-[#786E64]">
                <p>{primaryText}</p>
                <p className="text-right max-w-md">{secondaryText}</p>
            </div>
            <div className="md:hidden flex justify-center">
                <Button
                    size="small"
                    onClick={handleOpen}
                    sx={{
                        fontSize: "0.75rem",
                        color: "#ABA093",
                        "&:hover": { color: "#E05A47" },
                    }}
                >
                    How it works
                </Button>
                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                    slotProps={{
                        backdrop: {
                            sx: {
                                backgroundColor: "rgba(10, 9, 8, 0.75)",
                                backdropFilter: "blur(4px)",
                            },
                        },
                    }}
                >
                    <Box sx={style}>
                        <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#ABA093]">
                            <Typography
                                id="modal-modal-title"
                                variant="h6"
                                component="h2"
                                sx={{ color: "#E6B35A", fontSize: "1.05rem" }}
                            >
                                Watchlist Guide
                            </Typography>
                            <p>{primaryText}</p>
                            <p className="text-[#786E64]">{secondaryText}</p>
                        </div>
                    </Box>
                </Modal>
            </div>
        </div>
    );
};

export default PickInstructions;
