import { useState } from "react";
import { IconButton } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

interface AdvancedFilterHeaderTextProps {
    title: string;
    definition: string;
}

const AdvancedFilterHeaderText = ({
    title,
    definition,
}: AdvancedFilterHeaderTextProps) => {
    const [showDefinition, setShowDefinition] = useState(false);
    return (
        <>
            <div className="flex items-center justify-between mb-1.5">
                <h6 className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                    {title}
                </h6>
                <IconButton
                    size="small"
                    onClick={() => setShowDefinition(!showDefinition)}
                    sx={{
                        padding: "2px",
                        color: showDefinition ? "#E05A47" : "#786E64",
                        "&:hover": { color: "#E05A47" },
                    }}
                >
                    <InfoOutlinedIcon sx={{ fontSize: 15 }} />
                </IconButton>
            </div>
            {showDefinition && (
                <p className="mb-2.5 p-2.5 text-xs leading-relaxed rounded-lg bg-[#221E1B] border border-[#302B26] text-[#ABA093]">
                    {definition}
                </p>
            )}
        </>
    );
};

export default AdvancedFilterHeaderText;
