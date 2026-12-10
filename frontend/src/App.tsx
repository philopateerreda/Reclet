import { Routes, Route } from "react-router-dom";
import { SnackbarProvider } from "notistack";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import Error from "./pages/Error";
import Layout from "./Layout";
import FAQ from "./pages/FAQ";
import Home from "./pages/Home";
import Metrics from "./pages/Metrics";
import ReleaseNotes from "./pages/ReleaseNotes";
import Compatibility from "./pages/Compatibility";
import Statistics from "./pages/Statistics";
import Update from "./pages/Update";
import Watchlist from "./pages/Watchlist";

import CardViewProvider from "./contexts/CardViewContext";
import MovieFilterProvider from "./contexts/MovieFilterContext";
import RecommendationProvider from "./contexts/RecommendationContext";
import kinographTheme from "./theme";

function App() {
    return (
        <ThemeProvider theme={kinographTheme}>
            <CssBaseline />
            <div className="min-h-screen bg-[#141210] text-[#F3EDE4]">
                <HelmetProvider>
                    <SnackbarProvider
                        maxSnack={3}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                        }}
                    >
                        <MovieFilterProvider>
                            <CardViewProvider>
                                <RecommendationProvider>
                                    <Routes>
                                        <Route path="/" element={<Layout />}>
                                            <Route index element={<Home />} />
                                            <Route
                                                path="/statistics"
                                                element={<Statistics />}
                                            />
                                            <Route
                                                path="/watchlist-picker"
                                                element={<Watchlist />}
                                            />
                                            <Route
                                                path="/compatibility"
                                                element={<Compatibility />}
                                            />
                                            <Route
                                                path="/frequently-asked-questions"
                                                element={<FAQ />}
                                            />
                                            <Route
                                                path="/metrics"
                                                element={<Metrics />}
                                            />
                                            <Route
                                                path="/release-notes"
                                                element={<ReleaseNotes />}
                                            />
                                            <Route
                                                path="/update"
                                                element={<Update />}
                                            />
                                            <Route
                                                path="*"
                                                element={<Error />}
                                            />
                                        </Route>
                                    </Routes>
                                </RecommendationProvider>
                            </CardViewProvider>
                        </MovieFilterProvider>
                    </SnackbarProvider>
                </HelmetProvider>
            </div>
        </ThemeProvider>
    );
}

export default App;
