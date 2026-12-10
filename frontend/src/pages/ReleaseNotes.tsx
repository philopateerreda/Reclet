import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import { enqueueSnackbar } from "notistack";

import LinearIndeterminate from "../components/LinearIndeterminate";
import PageTitle from "../components/Layout/PageTitle";
import ReleaseNotesSection from "../components/ReleaseNotesSection";

import { ReleaseNote } from "../types/ReleaseNotesTypes";

const backend = import.meta.env.VITE_BACKEND_URL;

const creatorLinks = [
    {
        label: "Reclet Repo",
        href: "https://github.com/philopateerreda/Reclet",
    },
    {
        label: "GitHub Portfolio",
        href: "https://github.com/philopateerreda",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/philopateer-reda-054881202/",
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/filopateer.reda",
    },
    {
        label: "Letterboxd",
        href: "https://letterboxd.com/philopateerR/",
    },
    {
        label: "Email",
        href: "mailto:philopateerredak@gmail.com",
    },
];

const ReleaseNotes = () => {
    const [notes, setNotes] = useState<ReleaseNote[]>();
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchNotes = async () => {
            setLoading(true);
            try {
                const notesResponse = await axios.get(
                    `${backend}/api/get-release-notes`,
                );
                setNotes(notesResponse.data.data);
            } catch (error: unknown) {
                if (
                    axios.isAxiosError(error) &&
                    error.response?.data?.message
                ) {
                    console.error(error.response.data.message);
                    enqueueSnackbar(error.response.data.message, {
                        variant: "error",
                    });
                } else {
                    console.error(error);
                    enqueueSnackbar("Internal server error", {
                        variant: "error",
                    });
                }
            }
            setLoading(false);
        };
        fetchNotes();
    }, []);

    const recletNotes = notes?.filter((n) => n.release.startsWith("v2.")) ?? [];
    const originalNotes =
        notes?.filter((n) => !n.release.startsWith("v2.")) ?? [];

    return (
        <div className="w-full">
            <Helmet>
                <title>Reclet — Release Notes</title>
            </Helmet>

            <PageTitle
                kicker="07 · Changelog"
                title="Release Notes"
                subtitle="A chronological log of Reclet v2.0 upgrades alongside the original versions by Victor Verma."
            />

            {loading && (
                <div className="max-w-md mx-auto my-16 flex flex-col items-center gap-4">
                    <p className="text-xs font-mono-num uppercase tracking-[0.14em] text-[#ABA093]">
                        Loading changelog...
                    </p>
                    <div className="w-full">
                        <LinearIndeterminate />
                    </div>
                </div>
            )}

            {!loading && notes && (
                <div className="max-w-3xl flex flex-col">
                    {recletNotes.map((note, index) => (
                        <ReleaseNotesSection
                            key={`reclet-${index}`}
                            release={note.release}
                            date={note.date}
                            author={note.author}
                            notes={note.notes}
                            footer={
                                <div className="flex flex-col gap-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-[11px] font-mono-num uppercase tracking-[0.14em] text-[#E6B35A]">
                                            Maintained by Philopateer Reda
                                        </span>
                                        <span className="text-xs text-[#786E64]">
                                            philopateerredak@gmail.com
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {creatorLinks.map((item) => (
                                            <a
                                                key={item.label}
                                                href={item.href}
                                                target={
                                                    item.href.startsWith(
                                                        "mailto:",
                                                    )
                                                        ? undefined
                                                        : "_blank"
                                                }
                                                rel={
                                                    item.href.startsWith(
                                                        "mailto:",
                                                    )
                                                        ? undefined
                                                        : "noreferrer"
                                                }
                                                className="px-3 py-1.5 rounded-lg border border-[#302B26] bg-[#141210] text-xs font-medium text-[#ABA093] hover:text-[#F3EDE4] hover:border-[#E05A47]/70 transition-colors"
                                            >
                                                {item.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            }
                        />
                    ))}

                    {originalNotes.length > 0 && (
                        <>
                            <div className="my-8 flex flex-col gap-3">
                                <div className="flex items-center gap-4">
                                    <div className="h-px flex-1 bg-[#36302B]" />
                                    <span className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#E6B35A] text-center">
                                        Original Project by Victor Verma (v1.0.2
                                        – v1.5.3)
                                    </span>
                                    <div className="h-px flex-1 bg-[#36302B]" />
                                </div>
                                <div className="px-4 py-3 rounded-xl bg-[#181513] border border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
                                    <p className="text-xs text-[#ABA093]">
                                        Reclet builds upon the original
                                        Letterboxd Movie Recommendations project
                                        created by{" "}
                                        <span className="text-[#F3EDE4] font-medium">
                                            Victor Verma
                                        </span>
                                        .
                                    </p>
                                    <a
                                        href="https://github.com/victorverma3/Letterboxd-Movie-Recommendations"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs font-mono-num text-[#E05A47] hover:text-[#EB6F5D] underline underline-offset-4 transition-colors shrink-0"
                                    >
                                        Original GitHub Repository ↗
                                    </a>
                                </div>
                            </div>

                            {originalNotes.map((note, index) => (
                                <ReleaseNotesSection
                                    key={`orig-${index}`}
                                    release={note.release}
                                    date={note.date}
                                    author="Victor Verma"
                                    notes={note.notes}
                                />
                            ))}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default ReleaseNotes;
