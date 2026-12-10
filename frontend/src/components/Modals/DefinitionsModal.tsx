import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";

import { Definition } from "../../types/ComponentTypes";

interface DefinitionsModalProps {
    title: string;
    definitions: Definition[];
}

const DefinitionsModal = ({ title, definitions }: DefinitionsModalProps) => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [modalWidth, setModalWidth] = useState(
        window.innerWidth > 600 ? 480 : 320
    );
    useEffect(() => {
        const handleResize = () => {
            setModalWidth(window.innerWidth > 600 ? 480 : 320);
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
        <div className="w-full mx-auto mt-2.5 flex justify-end">
            <Button
                size="small"
                onClick={handleOpen}
                sx={{
                    fontSize: "0.72rem",
                    letterSpacing: "0.06em",
                    color: "#786E64",
                    "&:hover": {
                        color: "#E05A47",
                        backgroundColor: "rgba(224, 90, 71, 0.08)",
                    },
                }}
            >
                {title} →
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
                <Box sx={style} className="flex flex-col gap-3.5">
                    <Typography
                        id="modal-modal-title"
                        variant="h6"
                        component="h2"
                        sx={{
                            color: "#F3EDE4",
                            fontSize: "1.05rem",
                            paddingBottom: "8px",
                            borderBottom: "1px solid #302B26",
                        }}
                    >
                        {title}
                    </Typography>
                    <div className="flex flex-col gap-3">
                        {definitions.map((definition) => (
                            <p
                                key={definition.term}
                                className="text-sm leading-relaxed text-[#ABA093]"
                            >
                                <span className="font-medium text-[#E6B35A]">
                                    {definition.term}
                                </span>
                                {definition.definition}
                            </p>
                        ))}
                    </div>
                </Box>
            </Modal>
        </div>
    );
};

export default DefinitionsModal;
