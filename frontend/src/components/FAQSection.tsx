import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

import { QA } from "../types/FAQTypes";

interface FAQSectionProps {
    title: string;
    items: QA[];
}

const FAQSection = ({ title, items }: FAQSectionProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    if (!items.length) return null;

    return (
        <section className="w-full flex flex-col gap-3">
            <h2 className="text-[11px] font-mono-num uppercase tracking-[0.16em] text-[#E05A47] pb-2 border-b border-[#2C2722]">
                {title}
            </h2>
            <div className="flex flex-col divide-y divide-[#2A2521] rounded-2xl bg-[#1C1917] border border-[#302B26] overflow-hidden">
                {items.map((item, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div key={index} className="flex flex-col">
                            <button
                                type="button"
                                onClick={() =>
                                    setOpenIndex(isOpen ? null : index)
                                }
                                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#221E1B] transition-colors cursor-pointer"
                            >
                                <span
                                    className={`text-sm sm:text-base font-medium transition-colors ${
                                        isOpen
                                            ? "text-[#F3EDE4]"
                                            : "text-[#D9D0C5]"
                                    }`}
                                >
                                    {item.question}
                                </span>
                                <span
                                    className={`shrink-0 p-1 rounded-md border transition-colors ${
                                        isOpen
                                            ? "border-[#E05A47]/60 text-[#E05A47] bg-[#E05A47]/10"
                                            : "border-[#302B26] text-[#786E64]"
                                    }`}
                                >
                                    {isOpen ? (
                                        <RemoveIcon sx={{ fontSize: 16 }} />
                                    ) : (
                                        <AddIcon sx={{ fontSize: 16 }} />
                                    )}
                                </span>
                            </button>

                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.22,
                                            ease: "easeInOut",
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#ABA093]">
                                            {item.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default FAQSection;
