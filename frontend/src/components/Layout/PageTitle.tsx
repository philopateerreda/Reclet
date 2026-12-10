interface PageTitleProps {
    title: string;
    kicker?: string;
    subtitle?: string;
}

const PageTitle = ({ title, kicker, subtitle }: PageTitleProps) => {
    return (
        <div className="w-full pt-8 pb-6 border-b border-[#2A2521] mb-8 flex flex-col gap-2">
            {kicker && (
                <span className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#E05A47]">
                    {kicker}
                </span>
            )}
            <h1 className="font-editorial text-4xl sm:text-5xl tracking-tight text-[#F3EDE4] leading-[1.08]">
                {title}
            </h1>
            {subtitle && (
                <p className="text-sm sm:text-base text-[#ABA093] max-w-2xl leading-relaxed mt-1">
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default PageTitle;
