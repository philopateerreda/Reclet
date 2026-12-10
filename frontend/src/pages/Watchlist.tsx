import { Helmet } from "react-helmet-async";

import PageTitle from "../components/Layout/PageTitle";
import Picks from "../components/Picks";

const Watchlist = () => {
    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Watchlist Roulette</title>
            </Helmet>

            <PageTitle
                kicker="02 · Watchlist Roulette"
                title="Tonight's Watchlist"
                subtitle="End decision fatigue. Draw random picks or taste-ranked recommendations straight from one or more Letterboxd watchlists."
            />

            <Picks />
        </div>
    );
};

export default Watchlist;
