import { ReactNode } from "react";

interface ReleaseNotesSectionProps {
    release: string;
    date: string;
    author?: string;
    notes: string[];
    footer?: ReactNode;
}

const ReleaseNotesSection = (props: ReleaseNotesSectionProps) => {
    return (
        <article className="relative pl-6 sm:pl-8 pb-8 border-l border-[#302B26] last:pb-0">
            <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#E05A47] ring-4 ring-[#141210]"
            />
            <div className="p-6 rounded-2xl bg-[#1C1917] border border-[#302B26] flex flex-col gap-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#2C2722]">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                        <h2 className="font-editorial text-2xl text-[#F3EDE4]">
                            {props.release}
                        </h2>
                        {props.author && (
                            <span className="px-2 py-0.5 rounded-md bg-[#25211E] border border-[#302B26] text-[11px] font-mono-num text-[#ABA093]">
                                by {props.author}
                            </span>
                        )}
                    </div>
                    <span className="text-xs font-mono-num text-[#E6B35A]">
                        {props.date}
                    </span>
                </div>
                <ul className="pl-5 list-disc space-y-2 marker:text-[#E05A47]">
                    {props.notes.map((bullet, index) => (
                        <li
                            key={index}
                            className="text-sm leading-relaxed text-[#ABA093]"
                        >
                            {bullet}
                        </li>
                    ))}
                </ul>
                {props.footer && (
                    <div className="pt-4 mt-1 border-t border-[#2C2722]">
                        {props.footer}
                    </div>
                )}
            </div>
        </article>
    );
};

export default ReleaseNotesSection;
