import { useEffect, useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import useIsScreenLg from "../../hooks/useIsScreenLg";
import useIsScrolled from "../../hooks/useIsScrolled";
import useScrollLock from "../../hooks/useScrollLock";
import recletLogo from "../../images/reclet-logo.png";

const navItems = [
    { text: "Curate", url: "/" },
    { text: "Dossier", url: "/statistics" },
    { text: "Watchlist", url: "/watchlist-picker" },
    { text: "Match", url: "/compatibility" },
    { text: "FAQ", url: "/frequently-asked-questions" },
    { text: "Metrics", url: "/metrics" },
];

const Header = () => {
    const isScreenLg = useIsScreenLg();
    const isScrolled = useIsScrolled();
    const location = useLocation();
    const [navDrawerOpen, setNavDrawerOpen] = useState(false);

    useEffect(() => {
        if (isScreenLg) {
            setNavDrawerOpen(false);
        }
    }, [isScreenLg]);

    useScrollLock(navDrawerOpen);

    const isActive = (url: string) =>
        url === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(url);

    return (
        <header
            className={`sticky top-0 z-[1500] h-16 border-b transition-colors duration-200 ${
                isScrolled
                    ? "bg-[#141210]/92 backdrop-blur-md border-[#302B26]"
                    : "bg-[#141210] border-[#24201C]"
            }`}
        >
            <div className="h-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
                {/* Brand Wordmark */}
                <Link
                    to="/"
                    className="flex items-center gap-3 group"
                    onClick={() => setNavDrawerOpen(false)}
                >
                    {/* Reclet Aperture Logo */}
                    <img
                        src={recletLogo}
                        alt="Reclet logo"
                        className="w-8 h-8 rounded-lg object-cover border border-[#3D3630] group-hover:border-[#E05A47] transition-colors"
                    />
                    <div className="flex flex-col leading-none">
                        <span className="font-editorial text-lg font-medium tracking-tight text-[#F3EDE4] group-hover:text-[#E05A47] transition-colors">
                            Reclet
                        </span>
                        <span className="text-[9px] font-mono-num uppercase tracking-[0.18em] text-[#786E64] mt-0.5">
                            Letterboxd Curator
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                {isScreenLg && (
                    <nav className="flex items-center gap-1 bg-[#1C1917] border border-[#2C2722] rounded-full p-1">
                        {navItems.map((item) => {
                            const active = isActive(item.url);
                            return (
                                <Link
                                    key={item.url}
                                    to={item.url}
                                    className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-150 ${
                                        active
                                            ? "bg-[#E05A47] text-[#F3EDE4]"
                                            : "text-[#ABA093] hover:text-[#F3EDE4]"
                                    }`}
                                >
                                    {item.text}
                                </Link>
                            );
                        })}
                    </nav>
                )}

                {/* Right Meta / Mobile Menu */}
                <div className="flex items-center gap-3">
                    {isScreenLg && (
                        <Link
                            to="/release-notes"
                            className="px-2.5 py-1 rounded-md border border-[#2C2722] bg-[#1C1917] text-[11px] font-mono-num text-[#786E64] hover:text-[#E6B35A] hover:border-[#463F38] transition-colors"
                        >
                            v2.0.0
                        </Link>
                    )}

                    {!isScreenLg && (
                        <button
                            type="button"
                            aria-label={
                                navDrawerOpen ? "Close menu" : "Open menu"
                            }
                            className="p-2 rounded-lg border border-[#2C2722] bg-[#1C1917] text-[#ABA093] hover:text-[#F3EDE4] transition-colors"
                            onClick={() => setNavDrawerOpen(!navDrawerOpen)}
                        >
                            {navDrawerOpen ? (
                                <AiOutlineClose size={20} />
                            ) : (
                                <AiOutlineMenu size={20} />
                            )}
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {!isScreenLg && navDrawerOpen && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "calc(100vh - 4rem)", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeInOut" }}
                        className="overflow-hidden bg-[#141210] border-b border-[#302B26]"
                    >
                        <div className="flex flex-col divide-y divide-[#24201C] px-6 py-4">
                            {navItems.map((item, idx) => {
                                const active = isActive(item.url);
                                return (
                                    <Link
                                        key={item.url}
                                        to={item.url}
                                        className={`py-4 flex items-center justify-between transition-colors ${
                                            active
                                                ? "text-[#E05A47]"
                                                : "text-[#ABA093] hover:text-[#F3EDE4]"
                                        }`}
                                        onClick={() => setNavDrawerOpen(false)}
                                    >
                                        <span className="flex items-baseline gap-3">
                                            <span className="text-[11px] font-mono-num text-[#786E64]">
                                                0{idx + 1}
                                            </span>
                                            <span className="font-editorial text-2xl">
                                                {item.text}
                                            </span>
                                        </span>
                                        {active && (
                                            <span className="w-2 h-2 rounded-full bg-[#E05A47]" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
