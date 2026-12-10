import { Link } from "react-router-dom";

import { SharedFavorite } from "../../types/CompatibilityTypes";

interface SharedFavoriteCardProps {
    favorite: SharedFavorite;
}

const SharedFavoriteCard = ({ favorite }: SharedFavoriteCardProps) => {
    const fallbackTitle = favorite.url
        .replace(/^\/film\/|\/$/g, "")
        .replace(/-/g, " ");

    return (
        <div className="group w-full flex flex-col rounded-lg overflow-hidden bg-[#1C1917] border border-[#302B26] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E6B35A]/70">
            <Link
                to={`https://letterboxd.com${favorite.url}`}
                target="_blank"
                rel="noreferrer"
                className="h-full flex flex-col"
            >
                {favorite.poster ? (
                    <div className="w-full aspect-[2/3] overflow-hidden bg-[#221E1B]">
                        <img
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                            src={favorite.poster}
                            alt={fallbackTitle}
                            loading="lazy"
                        />
                    </div>
                ) : (
                    <div className="w-full aspect-[2/3] p-2.5 bg-[#211D1A] flex items-center justify-center text-center">
                        <p className="font-editorial text-xs text-[#F3EDE4] capitalize break-words">
                            {fallbackTitle}
                        </p>
                    </div>
                )}
            </Link>
        </div>
    );
};

export default SharedFavoriteCard;
