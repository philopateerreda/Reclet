import { Link } from "react-router-dom";

const Error = () => {
    return (
        <div className="w-full py-20 flex items-center justify-center">
            <div className="max-w-lg w-full bg-[#1C1917] border border-[#302B26] rounded-2xl p-8 sm:p-10 text-center flex flex-col items-center gap-4">
                <span className="text-[11px] font-mono-num uppercase tracking-[0.2em] text-[#E05A47]">
                    Reel Missing · 404
                </span>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#F3EDE4]">
                    Scene Not Found
                </h1>
                <p className="text-sm text-[#ABA093] leading-relaxed">
                    The page you&apos;re looking for isn&apos;t in the archive.
                    Head back to the curator to start a fresh screening.
                </p>
                <Link
                    to="/"
                    className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#E05A47] text-[#141210] hover:bg-[#EE6C59] transition-colors"
                >
                    Return to Curator
                </Link>
            </div>
        </div>
    );
};

export default Error;
