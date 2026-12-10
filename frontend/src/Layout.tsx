import { Outlet } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import Footer from "./components/Layout/Footer";
import Header from "./components/Layout/Header";
import LetterboxdAlert from "./components/Alerts/LetterboxdAlert";

function Layout() {
    return (
        <div className="relative flex flex-col min-h-screen bg-[#141210] text-[#F3EDE4]">
            {/* Tactile 35mm film grain atmosphere */}
            <div
                aria-hidden="true"
                className="kino-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.025]"
            />

            <div className="relative z-[2] flex flex-col min-h-screen">
                <Header />
                <main className="grow w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
                    <Outlet />
                </main>
                <LetterboxdAlert />
                <Footer />
                <Analytics />
            </div>
        </div>
    );
}

export default Layout;
