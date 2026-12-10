import { Helmet } from "react-helmet-async";

import PageTitle from "../components/Layout/PageTitle";
import Recommendation from "../components/Recommendation";

const Home = () => {
    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Letterboxd Movie Recommendations</title>
            </Helmet>

            <PageTitle
                kicker="01 · Film Curator"
                title="What's on the screen tonight?"
                subtitle="Curated recommendations, natural-language discovery, and rating predictions built from your Letterboxd taste."
            />

            <Recommendation />
        </div>
    );
};

export default Home;
