import { useState } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";

import { GenreAverage, GenreStatsResponse } from "../../types/StatisticsTypes";

interface GenreStatsTableProps {
    statistics: GenreStatsResponse;
}

type DataType = GenreAverage & { genre: string };

const GenreStatsTable = ({ statistics }: GenreStatsTableProps) => {
    const toTitleCase = (s: string) => {
        if (s === "tv_movie") {
            return "TV Movie";
        } else {
            return s
                .split("_")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");
        }
    };

    const [order, setOrder] = useState<"asc" | "desc">("asc");
    const [orderBy, setOrderBy] = useState<keyof GenreAverage | "genre">(
        "genre"
    );

    const initialData = Object.entries(statistics)
        .filter(
            ([, stats]) =>
                !isNaN(stats.mean_rating_differential) &&
                !isNaN(stats.mean_user_rating)
        )
        .map(([genre, stats]) => ({
            genre,
            ...stats,
        }));
    const [data, setData] = useState<DataType[]>(initialData);

    const missingGenres = Object.entries(statistics)
        .filter(
            ([, stats]) =>
                isNaN(stats.mean_rating_differential) &&
                isNaN(stats.mean_user_rating)
        )
        .map(([genre]) => genre);

    const handleRequestSort = (property: keyof GenreAverage | "genre") => {
        let isAsc = orderBy === property && order === "asc";
        setOrder(isAsc ? "desc" : "asc");
        setOrderBy(property);
        if (property === "genre") {
            isAsc = !isAsc;
        }
        const sortedData = [...data].sort((a, b) => {
            if (a[property] < b[property]) {
                return isAsc ? -1 : 1;
            }
            if (a[property] > b[property]) {
                return isAsc ? 1 : -1;
            }
            return 0;
        });
        setData(sortedData);
    };

    return (
        <div className="flex flex-col">
            <TableContainer
                sx={{
                    width: "100%",
                    maxHeight: 420,
                    margin: "auto",
                    borderRadius: "14px",
                }}
                component={Paper}
                elevation={0}
            >
                <Table
                    sx={{ width: "100%" }}
                    stickyHeader
                    aria-label="genre stats table"
                >
                    <TableHead>
                        <TableRow>
                            <TableCell
                                sortDirection={
                                    orderBy === "genre" ? order : false
                                }
                            >
                                <TableSortLabel
                                    active={orderBy === "genre"}
                                    direction={
                                        orderBy === "genre" ? order : "asc"
                                    }
                                    onClick={() => handleRequestSort("genre")}
                                >
                                    Genre
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={
                                    orderBy === "mean_user_rating"
                                        ? order
                                        : false
                                }
                                align="right"
                            >
                                <TableSortLabel
                                    active={orderBy === "mean_user_rating"}
                                    direction={
                                        orderBy === "mean_user_rating"
                                            ? order
                                            : "asc"
                                    }
                                    onClick={() =>
                                        handleRequestSort("mean_user_rating")
                                    }
                                >
                                    Mean Rating
                                </TableSortLabel>
                            </TableCell>
                            <TableCell
                                sortDirection={
                                    orderBy === "mean_rating_differential"
                                        ? order
                                        : false
                                }
                                align="right"
                            >
                                <TableSortLabel
                                    active={
                                        orderBy === "mean_rating_differential"
                                    }
                                    direction={
                                        orderBy === "mean_rating_differential"
                                            ? order
                                            : "asc"
                                    }
                                    onClick={() =>
                                        handleRequestSort(
                                            "mean_rating_differential"
                                        )
                                    }
                                >
                                    vs. Community
                                </TableSortLabel>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map(
                            ({
                                genre,
                                mean_user_rating,
                                mean_rating_differential,
                            }) => (
                                <TableRow
                                    key={genre}
                                    sx={{
                                        "&:hover": {
                                            backgroundColor: "#231F1C",
                                        },
                                        "&:last-child td, &:last-child th": {
                                            borderBottom: 0,
                                        },
                                    }}
                                >
                                    <TableCell
                                        component="th"
                                        scope="row"
                                        sx={{
                                            color: "#F3EDE4",
                                            fontWeight: 500,
                                        }}
                                    >
                                        {toTitleCase(genre)}
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        className="font-mono-num"
                                        sx={{
                                            color: "#E6B35A",
                                            fontWeight: 500,
                                        }}
                                    >
                                        {mean_user_rating}
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        className="font-mono-num"
                                        sx={{
                                            color:
                                                mean_rating_differential > 0
                                                    ? "#5BC489"
                                                    : mean_rating_differential <
                                                      0
                                                    ? "#E05A47"
                                                    : "#ABA093",
                                        }}
                                    >
                                        {mean_rating_differential > 0
                                            ? `+${mean_rating_differential}`
                                            : mean_rating_differential}
                                    </TableCell>
                                </TableRow>
                            )
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            {missingGenres.length > 0 && (
                <aside className="mt-3 text-center text-xs text-[#786E64]">
                    Unrated genres:{" "}
                    {missingGenres.map(toTitleCase).join(", ")}.
                </aside>
            )}
        </div>
    );
};

export default GenreStatsTable;
