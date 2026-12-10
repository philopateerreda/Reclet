import { FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";

import emaillogo from "../../images/emaillogo.png";
import githublogo from "../../images/githublogo.png";
import letterboxdlogo from "../../images/letterboxdlogo.png";
import linkedinlogo from "../../images/linkedinlogo.png";
import recletLogo from "../../images/reclet-logo.png";

const logos = [
    {
        link: "https://letterboxd.com/philopateerR/",
        image: letterboxdlogo,
        alt: "Letterboxd",
    },
    {
        link: "mailto:philopateerredak@gmail.com",
        image: emaillogo,
        alt: "Email",
    },
    {
        link: "https://www.linkedin.com/in/philopateer-reda-054881202/",
        image: linkedinlogo,
        alt: "LinkedIn",
    },
    {
        link: "https://github.com/philopateerreda",
        image: githublogo,
        alt: "GitHub",
    },
    {
        link: "https://www.facebook.com/filopateer.reda",
        isFacebook: true,
        alt: "Facebook",
    },
];

const helpLinks = [
    {
        text: "Project Repository",
        link: "https://github.com/philopateerreda/Reclet",
    },
    {
        text: "Feedback & Bugs",
        link: "https://github.com/philopateerreda/Reclet/issues",
    },
    {
        text: "Email Philopateer",
        link: "mailto:philopateerredak@gmail.com",
    },
];

const Footer = () => {
    return (
        <footer className="mt-20 border-t border-[#2C2722] bg-[#181513]">
            <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {/* Colophon */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2.5">
                            <img
                                src={recletLogo}
                                alt="Reclet logo"
                                className="w-7 h-7 rounded-md object-cover border border-[#302B26]"
                            />
                            <span className="font-editorial text-2xl text-[#F3EDE4]">
                                Reclet
                            </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#ABA093] max-w-xs">
                            Built by{" "}
                            <a
                                className="text-[#F3EDE4] hover:text-[#E05A47] underline underline-offset-4 decoration-[#463F38] transition-colors"
                                href="https://github.com/philopateerreda"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Philopateer Reda
                            </a>
                            . Independent film discovery, profile analytics, and
                            taste matching for Letterboxd.
                        </p>
                        <div className="flex items-center gap-2.5 pt-1 text-[11px] font-mono-num text-[#786E64]">
                            <span>v2.0.0</span>
                            <span>·</span>
                            <Link
                                className="hover:text-[#F3EDE4] transition-colors"
                                to="/release-notes"
                            >
                                Notes
                            </Link>
                            <span>·</span>
                            <a
                                className="hover:text-[#F3EDE4] transition-colors"
                                href="https://github.com/philopateerreda/Reclet"
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>

                    {/* Connect */}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-[10px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                            Stay in Touch
                        </h3>
                        <div className="flex flex-wrap items-center gap-2">
                            {logos.map((logo, index) => (
                                <a
                                    key={index}
                                    href={logo.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    title={logo.alt}
                                    className="p-2 rounded-lg bg-[#221E1B] border border-[#302B26] hover:border-[#E05A47]/70 transition-colors"
                                >
                                    {logo.isFacebook ? (
                                        <FaFacebookF className="h-4 w-4 text-[#F3EDE4] opacity-85 hover:opacity-100 transition-opacity" />
                                    ) : (
                                        <img
                                            className="h-4 w-4 object-contain opacity-85 hover:opacity-100 transition-opacity"
                                            src={logo.image}
                                            alt={logo.alt}
                                        />
                                    )}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contribute */}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-[10px] font-mono-num uppercase tracking-[0.16em] text-[#786E64]">
                            Help Out
                        </h3>
                        <ul className="flex flex-col gap-1.5 text-sm">
                            {helpLinks.map((item, index) => (
                                <li key={index}>
                                    <a
                                        className="text-[#ABA093] hover:text-[#E05A47] transition-colors"
                                        href={item.link}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {item.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-6 border-t border-[#26221E] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#786E64]">
                    <p>
                        Uses publicly accessible film data. Not affiliated with
                        Letterboxd.
                    </p>
                    <span className="font-mono-num uppercase tracking-[0.14em]">
                        35MM EDITION
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
