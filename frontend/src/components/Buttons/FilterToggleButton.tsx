interface FilterToggleButtonProps {
    text: string;
    isActive: boolean;
    onClick: () => void;
}

const FilterToggleButton = ({
    text,
    isActive,
    onClick,
}: FilterToggleButtonProps) => {
    return (
        <button
            type="button"
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all duration-150 cursor-pointer flex items-center gap-2 ${
                isActive
                    ? "bg-[#E6B35A]/15 border-[#E6B35A]/60 text-[#E6B35A]"
                    : "bg-[#221E1B] border-[#302B26] text-[#ABA093] hover:border-[#463F38] hover:text-[#F3EDE4]"
            }`}
            onClick={onClick}
        >
            <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    isActive ? "bg-[#E6B35A]" : "bg-[#5C544C]"
                }`}
            />
            {text}
        </button>
    );
};

export default FilterToggleButton;
