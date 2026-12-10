import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import { PickResponseBrief } from "../../types/WatchlistTypes";

interface PickTableProps {
    picks: PickResponseBrief[];
    width: number;
}

const PickTable = ({ picks, width }: PickTableProps) => {
    return (
        <TableContainer
            sx={{ width: width, maxHeight: 325, borderRadius: "14px" }}
            component={Paper}
            elevation={0}
        >
            <Table sx={{ width: "100%" }} stickyHeader aria-label="picks table">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ textAlign: "center" }}>
                            Title
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {picks.map((row) => (
                        <TableRow
                            key={row.url}
                            sx={{
                                "&:hover": { backgroundColor: "#231F1C" },
                                "&:last-child td, &:last-child th": {
                                    borderBottom: 0,
                                },
                            }}
                        >
                            <TableCell
                                sx={{ textAlign: "center" }}
                                component="th"
                                scope="row"
                            >
                                <a
                                    className="text-[#F3EDE4] hover:text-[#E05A47] hover:underline underline-offset-4 transition-colors duration-150"
                                    href={row.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {row.title}
                                </a>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default PickTable;
