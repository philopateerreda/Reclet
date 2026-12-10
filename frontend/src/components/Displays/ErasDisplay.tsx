import { EraStatsResponse } from "../../types/StatisticsTypes";

interface ErasDisplayProps {
    era_averages: EraStatsResponse;
}

const ErasDisplay = ({ era_averages }: ErasDisplayProps) => {
    const eras = [
        {
            index: "I",
            label: "Silent Era",
            years: "1880 – 1925",
            value: era_averages.silent,
        },
        {
            index: "II",
            label: "Sound Era",
            years: "1925 – 1965",
            value: era_averages.sound,
        },
        {
            index: "III",
            label: "Color Era",
            years: "1965 – 2000",
            value: era_averages.color,
        },
        {
            index: "IV",
            label: "Modern Era",
            years: "2000 – Present",
            value: era_averages.modern,
        },
    ];

    return (
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 border border-[#302B26] rounded-2xl bg-[#1C1917] divide-y lg:divide-y-0 lg:divide-x divide-[#2C2722] overflow-hidden">
            {eras.map((era) => (
                <div
                    key={era.label}
                    className="p-5 flex flex-col justify-between gap-3"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#E05A47]">
                            ERA {era.index}
                        </span>
                        <span className="text-[10px] font-mono-num text-[#786E64]">
                            {era.years}
                        </span>
                    </div>
                    <div>
                        <p className="font-mono-num text-3xl font-semibold text-[#E6B35A]">
                            {era.value}
                            <span className="text-base text-[#786E64] ml-0.5">
                                ★
                            </span>
                        </p>
                        <h3 className="text-xs font-medium text-[#ABA093] mt-0.5">
                            {era.label}
                        </h3>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ErasDisplay;
