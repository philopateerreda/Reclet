interface HorizontalDividerProps {
    color: "darkbrown" | "brown" | "lightbrown";
}

const HorizontalDivider = ({ color }: HorizontalDividerProps) => {
    return (
        <hr
            className={`h-px border-0 ${
                color === "darkbrown"
                    ? "bg-[#3A332D]"
                    : color === "brown"
                    ? "bg-[#302B26]"
                    : "bg-[#26221E]"
            }`}
        />
    );
};

export default HorizontalDivider;
