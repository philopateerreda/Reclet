import { Helmet } from "react-helmet-async";

import PageTitle from "../components/Layout/PageTitle";

const Update = () => {
    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Archive Update</title>
            </Helmet>

            <PageTitle
                kicker="Archive Notice"
                title="One Final Update"
                subtitle="A note from the creator on the history and future of the project."
            />

            <article className="max-w-3xl bg-[#1C1917] border border-[#302B26] rounded-2xl p-6 sm:p-9 flex flex-col gap-5">
                <div className="pb-4 border-b border-[#2A2521] flex items-center justify-between">
                    <h2 className="font-editorial text-2xl text-[#F3EDE4]">
                        January 22, 2026
                    </h2>
                    <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                        Creator Letter
                    </span>
                </div>

                <p className="text-sm sm:text-base text-[#D7CEC2] leading-relaxed">
                    Unfortunately, this website has been shut down indefinitely.
                    In December 2025, Letterboxd updated their{" "}
                    <a
                        className="text-[#E05A47] underline underline-offset-4 hover:text-[#EE6C59] transition-colors"
                        href="https://letterboxd.com/legal/terms-of-use/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        terms of service
                    </a>{" "}
                    and prohibited any automated data collection from their
                    website (section 6.11). Previously, they had no specific
                    policy, so I was able to leverage the gray area to gather
                    movie data and user ratings with plausible deniability.
                    Under this new provision, however, Letterboxd would be
                    empowered to take legal action against my site if it
                    remained operational. As a film fan, I love Letterboxd, and
                    I totally understand and respect their decision to protect
                    their content.
                </p>

                <p className="text-sm sm:text-base text-[#D7CEC2] leading-relaxed">
                    For those who don&apos;t know, this website was a passion
                    project that I initially started in my sophomore year of
                    college to help my roommate and I decide which movie to
                    watch next. Nearly 3 years later, it&apos;s staggering to
                    see that this website was used{" "}
                    <strong className="font-mono-num text-[#E6B35A]">
                        57,901
                    </strong>{" "}
                    times by{" "}
                    <strong className="font-mono-num text-[#E6B35A]">
                        13,447
                    </strong>{" "}
                    unique users across{" "}
                    <strong className="font-mono-num text-[#E6B35A]">
                        139
                    </strong>{" "}
                    countries. Whether you&apos;re one of the 47 people
                    who&apos;ve used my site over 100 times, or someone who used
                    it just once, I&apos;m so grateful for all of the support.
                </p>

                <p className="text-sm sm:text-base text-[#D7CEC2] leading-relaxed">
                    I want to take a moment to share what I had envisioned for
                    the future of this site. I&apos;m going to graduate school
                    this fall to pursue an M.S. in Computer Science, and I plan
                    to complete a thesis that explores how modern natural
                    language processing techniques can be used to improve
                    recommender systems. My goal was to eventually integrate my
                    research into this site and create an improved
                    recommendation model that better understood the user&apos;s
                    film preferences by incorporating their Letterboxd reviews
                    alongside their ratings.
                </p>

                <p className="text-sm sm:text-base text-[#D7CEC2] leading-relaxed">
                    Again, I&apos;d like to thank everyone who helped make my
                    passion project into a reality. If anyone has any questions,
                    is interested in learning more about my experience building
                    this website, or even just wants to talk, feel free to
                    connect with me on LinkedIn. Many of you already have!
                </p>

                <p className="pt-3 border-t border-[#2A2521] text-sm text-[#ABA093] leading-relaxed">
                    Sincerely,
                    <br />
                    <span className="font-editorial text-lg text-[#F3EDE4]">
                        Victor Verma
                    </span>
                </p>
            </article>
        </div>
    );
};

export default Update;
