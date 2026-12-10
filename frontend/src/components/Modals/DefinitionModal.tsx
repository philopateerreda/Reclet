import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import IconButton from "@mui/material/IconButton";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";

interface DefinitionModalProps {
    title: string;
    definition: string;
}

const DefinitionModal = ({ title, definition }: DefinitionModalProps) => {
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

    return (
        <div className="w-fit inline-flex items-center">
            <IconButton
                size="small"
                onClick={handleOpen}
                sx={{
                    padding: "2px",
                    color: "#786E64",
                    "&:hover": { color: "#E05A47" },
                }}
            >
                <InfoOutlinedIcon sx={{ fontSize: 15 }} />
            </IconButton>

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
                <Box sx={style} className="flex flex-col gap-3">
                    <Typography
                        id="modal-modal-title"
                        variant="h6"
                        component="h2"
                        sx={{ color: "#E6B35A", fontSize: "1.05rem" }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        id="modal-modal-description"
                        sx={{
                            color: "#D9D0C5",
                            fontSize: "0.875rem",
                            lineHeight: 1.65,
                        }}
                    >
                        {definition}
                    </Typography>
                </Box>
            </Modal>
        </div>
    );
};

export default DefinitionModal;
