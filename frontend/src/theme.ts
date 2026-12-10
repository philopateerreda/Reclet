import { createTheme } from "@mui/material/styles";

const kinographTheme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#E05A47",
            light: "#EB6F5D",
            dark: "#C24635",
            contrastText: "#F3EDE4",
        },
        secondary: {
            main: "#E6B35A",
            contrastText: "#141210",
        },
        background: {
            default: "#141210",
            paper: "#1C1917",
        },
        text: {
            primary: "#F3EDE4",
            secondary: "#ABA093",
            disabled: "#5C544C",
        },
        divider: "#302B26",
        error: {
            main: "#E05A47",
        },
        info: {
            main: "#E6B35A",
        },
        success: {
            main: "#5BC489",
        },
    },
    typography: {
        fontFamily:
            '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        h6: {
            fontWeight: 600,
            letterSpacing: "-0.01em",
        },
        button: {
            textTransform: "none",
            fontWeight: 500,
        },
    },
    shape: {
        borderRadius: 10,
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    backgroundColor: "#1C1917",
                    border: "1px solid #302B26",
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottom: "1px solid #2A2521",
                    color: "#EAE2D7",
                    fontSize: "0.875rem",
                    padding: "12px 16px",
                },
                head: {
                    backgroundColor: "#211E1B",
                    color: "#ABA093",
                    fontWeight: 600,
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    borderBottom: "1px solid #352F29",
                },
            },
        },
        MuiTableSortLabel: {
            styleOverrides: {
                root: {
                    color: "#ABA093",
                    "&:hover": {
                        color: "#F3EDE4",
                    },
                    "&.Mui-active": {
                        color: "#E05A47",
                        "& .MuiTableSortLabel-icon": {
                            color: "#E05A47",
                        },
                    },
                },
            },
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    backgroundColor: "#25211E",
                    color: "#F3EDE4",
                    border: "1px solid #3D3630",
                    fontSize: "0.75rem",
                    padding: "6px 10px",
                },
            },
        },
        MuiLinearProgress: {
            styleOverrides: {
                root: {
                    backgroundColor: "#292420",
                    borderRadius: 9999,
                    height: 3,
                },
                bar: {
                    backgroundColor: "#E05A47",
                    borderRadius: 9999,
                },
            },
        },
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    color: "#6B6259",
                    "&.Mui-checked": {
                        color: "#E05A47",
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                text: {
                    color: "#ABA093",
                    "&:hover": {
                        color: "#E05A47",
                        backgroundColor: "rgba(224, 90, 71, 0.08)",
                    },
                },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    fontSize: "0.8125rem",
                    padding: "4px 14px",
                },
                standardError: {
                    backgroundColor: "#221614",
                    color: "#F0B9B0",
                    border: "1px solid #4E2722",
                    "& .MuiAlert-icon": {
                        color: "#E05A47",
                    },
                },
                standardInfo: {
                    backgroundColor: "#1F1B15",
                    color: "#F0D8A8",
                    border: "1px solid #453822",
                },
            },
        },
    },
});

export default kinographTheme;
