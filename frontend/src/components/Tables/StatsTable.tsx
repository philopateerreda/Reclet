import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import { SimpleStatsResponse } from "../../types/StatisticsTypes";

interface StatsTableProps {
    statistics: SimpleStatsResponse;
}

const StatsTable = ({ statistics }: StatsTableProps) => {
    const rows = [
        {
            category: "User Rating",
            mean: statistics.user_rating.mean,
            std: statistics.user_rating.std,
        },
        {
            category: "Letterboxd Rating",
            mean: statistics.letterboxd_rating.mean,
            std: statistics.letterboxd_rating.std,
        },
        {
            category: "Rating Differential",
            mean: statistics.rating_differential.mean,
            std: "—",
        },
        {
            category: "Letterboxd Rating Count",
            mean: statistics.letterboxd_rating_count.mean.toLocaleString(),
            std: "—",
        },
    ];

    return (
        <TableContainer
            sx={{
                width: "100%",
                margin: "auto",
                borderRadius: "14px",
                overflow: "hidden",
            }}
            component={Paper}
            elevation={0}
        >
            <Table sx={{ width: "100%" }} stickyHeader aria-label="stats table">
                <TableHead>
                    <TableRow>
                        <TableCell>Metric</TableCell>
                        <TableCell align="right">Mean</TableCell>
                        <TableCell align="right">Std. Dev.</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow
                            key={row.category}
                            sx={{
                                "&:hover": { backgroundColor: "#231F1C" },
                                "&:last-child td, &:last-child th": {
                                    borderBottom: 0,
                                },
                            }}
                        >
                            <TableCell
                                component="th"
                                scope="row"
                                sx={{ color: "#F3EDE4", fontWeight: 500 }}
                            >
                                {row.category}
                            </TableCell>
                            <TableCell
                                align="right"
                                className="font-mono-num"
                                sx={{ color: "#E6B35A", fontWeight: 600 }}
                            >
                                {row.mean}
                            </TableCell>
                            <TableCell
                                align="right"
                                className="font-mono-num"
                                sx={{ color: "#ABA093" }}
                            >
                                {row.std}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default StatsTable;
