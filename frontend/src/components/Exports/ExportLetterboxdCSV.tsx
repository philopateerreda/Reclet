import { CSVLink } from "react-csv";
import DownloadIcon from "@mui/icons-material/Download";
import { Tooltip } from "@mui/material";

import { RecommendationResponse } from "../../types/RecommendationsTypes";
import {
    PickRandomResponse,
    PickRecommendationResponse,
} from "../../types/WatchlistTypes";

interface ExportLetterboxdCSVProps {
    data:
        | RecommendationResponse[]
        | PickRandomResponse[]
        | PickRecommendationResponse;
    filename: string;
}

const ExportLetterboxdCSV = ({ data, filename }: ExportLetterboxdCSVProps) => {
    const formatCSV = (
        data:
            | RecommendationResponse[]
            | PickRandomResponse[]
            | PickRecommendationResponse
    ) => {
        const formattedData = [["url", "Title", "Year"]];

        const items = Array.isArray(data) ? data : [data];
        for (const item of items) {
            formattedData.push([
                "https://letterboxd.com" + item.url,
                item.title,
                item.release_year.toString(),
            ]);
        }

        return formattedData;
    };
    return (
        <div>
            <CSVLink
                data={formatCSV(data)}
                filename={filename}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#302B26] bg-[#221E1B] text-xs font-medium text-[#ABA093] hover:text-[#F3EDE4] hover:border-[#463F38] transition-colors"
            >
                <Tooltip title="Export Letterboxd CSV">
                    <DownloadIcon sx={{ fontSize: 16 }} />
                </Tooltip>
                <span className="hidden sm:inline">CSV</span>
            </CSVLink>
        </div>
    );
};

export default ExportLetterboxdCSV;
